import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {randomBytes} from 'node:crypto';
import {database,transaction,settingsDir,makePasswordHash_} from '../server/store.mjs';
import {ensureUserSheet_,USER_HEADERS} from '../server/domain.mjs';
const sql=await readFile(new URL('../server/schema.sql',import.meta.url),'utf8');
try {
  for(const statement of sql.split(';').map(s=>s.trim()).filter(Boolean)) await database().query(statement);
  if(process.argv.includes('--admin')) {
    const email=process.env.ADMIN_EMAIL || 'admin@calib.local';
    const password=randomBytes(21).toString('base64url');
    await transaction('',async()=>{
      const users=ensureUserSheet_();
      if(users.getLastRow()>1) throw Error('Users already exist. Bootstrap only works in an empty database.');
      const fields={email,name:'Local administrator',role:'Admin',status:'Active',pass_hash:makePasswordHash_(password),pass_set:new Date()};
      await mkdir(settingsDir,{recursive:true,mode:0o700});
      await writeFile(join(settingsDir,'local-login.txt'),email+'\n'+password+'\n',{mode:0o600,flag:'wx'});
      users.appendRow(USER_HEADERS.map(h=>fields[h] || ''));
    });
    console.log('Local login saved in '+join(settingsDir,'local-login.txt'));
  }
  console.log('MySQL schema ready.');
} finally {await database().end();}
