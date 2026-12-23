import {database,transaction,formatDate} from '../server/store.mjs';
import {invoiceRecords_} from '../server/domain.mjs';
import {collectReminders,buildReminderEmail,sendReminderEmail} from '../server/reminders.mjs';

const preview=process.argv.includes('--preview');
const verify=process.argv.includes('--verify');
const now=new Date();
const today=formatDate(now,'yyyy-MM-dd');
const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',hourCycle:'h23'}).format(now));
const slot=verify?'verification':hour<12?'morning':'afternoon';
let conn,locked=false,created=false;
try {
  if(!preview) {
    conn=await database().getConnection();
    const [[lock]]=await conn.query("SELECT GET_LOCK('calib_portal_reminders', 0) AS acquired");
    if(lock.acquired!==1)throw Error('Another reminder run is already active');
    locked=true;
    await conn.query(`CREATE TABLE IF NOT EXISTS reminder_runs (
      run_date DATE NOT NULL, slot VARCHAR(16) NOT NULL, status VARCHAR(20) NOT NULL,
      started_at DATETIME NOT NULL, finished_at DATETIME NULL, message_id VARCHAR(255) NULL,
      due_count INT NOT NULL DEFAULT 0, review_count INT NOT NULL DEFAULT 0, error_text VARCHAR(500) NULL,
      PRIMARY KEY (run_date,slot)
    ) ENGINE=InnoDB`);
    const [prior]=await conn.execute('SELECT status FROM reminder_runs WHERE run_date=? AND slot=?',[today,slot]);
    if(prior.length)throw Error(`A ${slot} run already exists with status ${prior[0].status}; inspect before retrying`);
    await conn.execute("INSERT INTO reminder_runs(run_date,slot,status,started_at) VALUES(?,?,'preparing',UTC_TIMESTAMP())",[today,slot]);
    created=true;
  }
  const records=await transaction(null,()=>invoiceRecords_());
  const result=collectReminders(records,today);
  const message=buildReminderEmail(result,today);
  if(verify) message.subject='Verification: '+message.subject;
  if(preview) {
    console.log(JSON.stringify({date:today,slot,dueCount:result.due.length,next:result.next,reviewCount:result.review.length,due:result.due,review:result.review,email:{to:message.to,subject:message.subject,text:message.text}},null,2));
  } else {
    await conn.execute("UPDATE reminder_runs SET status='sending',due_count=?,review_count=? WHERE run_date=? AND slot=?",[result.due.length,result.review.length,today,slot]);
    const id=await sendReminderEmail(message);
    await conn.execute("UPDATE reminder_runs SET status='sent',finished_at=UTC_TIMESTAMP(),message_id=? WHERE run_date=? AND slot=?",[id,today,slot]);
    console.log(JSON.stringify({date:today,slot,status:'sent',dueCount:result.due.length,reviewCount:result.review.length,messageId:id}));
  }
} catch(error) {
  if(conn&&locked&&created) {
    try {await conn.execute("UPDATE reminder_runs SET status=IF(status='sending','uncertain','failed'),finished_at=UTC_TIMESTAMP(),error_text=? WHERE run_date=? AND slot=? AND status IN ('preparing','sending')",[String(error.message).slice(0,500),today,slot]);} catch {}
  }
  console.error('Reminder run failed:',error.message);
  process.exitCode=1;
} finally {
  if(conn) {if(locked)await conn.query("SELECT RELEASE_LOCK('calib_portal_reminders')").catch(()=>{});conn.release();}
  await database().end().catch(()=>{});
}
