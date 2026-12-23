import nodemailer from 'nodemailer';
import {invoiceDeviceRows_} from './domain.mjs';

const dayMs=86400000;
const clean=v=>String(v??'').trim();
const norm=v=>clean(v).replace(/\s+/g,' ').toLowerCase();
const dateOnly=v=>{const s=clean(v).slice(0,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return '';const d=new Date(s+'T00:00:00Z');return !Number.isNaN(d.valueOf())&&d.toISOString().slice(0,10)===s?s:'';};
const plusDays=(date,days)=>new Date(Date.parse(date+'T00:00:00Z')+days*dayMs).toISOString().slice(0,10);
export function dueDate(date) {
  date=dateOnly(date); if(!date)return '';
  const [year,month,day]=date.split('-').map(Number);
  const last=new Date(Date.UTC(year+1,month,0)).getUTCDate();
  return `${year+1}-${String(month).padStart(2,'0')}-${String(Math.min(day,last)).padStart(2,'0')}`;
}
const services=type=>[...new Set(clean(type).split(',').flatMap(t=>{
  t=norm(t);return t==='mapping'?['Mapping']:['calibration','service & calibration','sales & calibration'].includes(t)?['Calibration']:[];
}))];
const detail=(text,label)=>clean((String(text||'').match(new RegExp('^\\s*'+label+':\\s*(.+)$','im'))||[])[1]);

// Only billed lines count. Device keys are specific to an SRF, so cross-invoice
// matching uses the customer's name and a real device serial or ID instead.
export function collectReminders(records,today) {
  today=dateOnly(today);if(!today)throw Error('Invalid reminder date');
  const latest=new Map(), review=[];
  for(const invoice of records) {
    if(invoice.archivedAt)continue;
    const invoiced=dateOnly(invoice.invoiceDate), customer=clean(invoice.customerName), due=dueDate(invoiced);
    if(!invoiced||!customer||!Array.isArray(invoice.items)) {
      if(!due || (due>=today && due<=plusDays(today,30))) review.push({invoice:clean(invoice.invoiceNo),customer,reason:'Missing invoice date, customer, or item details'});continue;
    }
    if(invoiced>today)continue;
    const devices=(invoice.sources?.srfs||[]).flatMap(s=>invoiceDeviceRows_(s));
    for(const item of invoice.items) {
      if(/charge/i.test(clean(item.source)))continue;
      const types=services(item.quotationType);
      if(!types.length) {
        if(!clean(item.quotationType) && due>=today && due<=plusDays(today,30))review.push({invoice:clean(invoice.invoiceNo),customer,device:clean(item.description),dueDate:due,reason:'Missing service type'});
        continue;
      }
      let remaining=Number(item.quantity)||0;
      const lines=Array.isArray(item.billingLines)&&item.billingLines.length?item.billingLines.map((line,i)=>{
        const qty=i===item.billingLines.length-1?remaining:Math.min(remaining,Math.max(0,Number(line.quantity)||0));remaining-=qty;
        return {...item,...line,quantity:qty};
      }).filter(line=>line.quantity>0):[item];
      for(const line of lines) {
        if(/charge/i.test(clean(line.source)))continue;
        const matches=devices.filter(d=>d.deviceKey && d.deviceKey===line.deviceKey);
        const device=matches.length===1?matches[0]:{};
        const serial=clean(device.serialNo)||detail(line.details,'Serial No');
        const id=clean(device.idNo)||detail(line.details,'Id No')||clean(line.instrumentId);
        const name=clean(device.nomenclature)||clean(line.description);
        for(const type of types) {
          const entry={customer,device:name,serial,id,type,invoice:clean(invoice.invoiceNo),invoiceDate:invoiced,dueDate:due,quantity:Number(line.quantity)||1,srf:clean(line.srfNo)};
          if(!serial&&!id) {if(due>=today&&due<=plusDays(today,30))review.push({...entry,reason:'Device serial number or ID is missing; later service cannot be matched'});continue;}
          const key=JSON.stringify([norm(customer),serial?'serial':'id',norm(serial||id),type]);
          const old=latest.get(key);
          if(!old||entry.invoiceDate>old.invoiceDate)latest.set(key,entry);
          else if(entry.invoiceDate===old.invoiceDate && entry.invoice!==old.invoice && due>=today&&due<=plusDays(today,30))review.push({...entry,reason:'Multiple invoices for the same device and date'});
        }
      }
    }
  }
  const all=[...latest.values()].sort((a,b)=>a.dueDate.localeCompare(b.dueDate)||a.customer.localeCompare(b.customer));
  return {due:all.filter(x=>x.dueDate>=today&&x.dueDate<=plusDays(today,30)),next:all.find(x=>x.dueDate>plusDays(today,30))||null,review};
}
const displayDate=s=>{if(!s)return '—';const [y,m,d]=s.split('-');return `${d} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(m)-1]} ${y}`;};
const esc=s=>clean(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const csvCell=value=>{let s=clean(value);if(/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
export function buildReminderEmail(result,today) {
  const {due,next,review}=result, hasDue=due.length>0;
  const to=hasDue?['anillsm1311@gmail.com','technicalblrts@gmail.com','chitra.pswamy@gmail.com']:['anillsm1311@gmail.com'];
  const title=hasDue?`${due.length} device${due.length===1?'':'s'} due for calibration or mapping`:'No devices due for action';
  const nextText=next?`${next.customer} — ${next.device} (${next.type}), due ${displayDate(next.dueDate)}${next.serial?' · Serial: '+next.serial:next.id?' · ID: '+next.id:''}`:'No future device with a reliable identifier was found in the available invoices.';
  const rows=due.map(x=>`${x.customer} | ${x.device} | ${x.serial||x.id} | ${x.type} | ${displayDate(x.dueDate)} | ${x.invoice}`).join('\n');
  const reviewText=review.length?`${review.length} invoice item(s) need data review and are not included in the confirmed device list.`:'';
  const body=`Hello,\n\n${title} in the next 30 days, as of ${displayDate(today)}.\n\n${hasDue?'Please contact the customers and plan the required work.\n\n'+rows+'\n\nThe attached CSV contains the full device list.':'This scheduled check completed successfully.\n\nNext known device: '+nextText}\n\n${reviewText}\n\nDates are calculated as one year from the invoice date. Devices already overdue are excluded.\n\nBLR Calibration Service Hub`;
  const dueTable=hasDue?`<table style="border-collapse:collapse;width:100%"><tr style="background:#eef2ff"><th>Customer</th><th>Device / ID</th><th>Service</th><th>Due</th></tr>${due.map(x=>`<tr><td>${esc(x.customer)}</td><td>${esc(x.device)}<br><small>${esc(x.serial||x.id)}</small></td><td>${esc(x.type)}</td><td>${esc(displayDate(x.dueDate))}</td></tr>`).join('')}</table><p>The attached CSV contains the complete list.</p>`:`<p>This scheduled check completed successfully.</p><p><strong>Next known device</strong><br>${esc(nextText)}</p>`;
  const html=`<div style="font-family:Arial,sans-serif;color:#202b3c;line-height:1.55;max-width:760px"><p style="color:#4162ba;font-weight:bold">BLR CALIBRATION SERVICE HUB</p><h2>${esc(title)}</h2><p>30-day check · ${esc(displayDate(today))}</p>${hasDue?'<p>Please contact the customers and plan the required work.</p>':''}${dueTable}${reviewText?`<p><strong>Data review:</strong> ${esc(reviewText)}</p>`:''}<hr><p style="color:#5d6878;font-size:12px">Due dates are calculated from the invoice date. Already overdue devices are excluded.</p></div>`;
  const columns=[['Customer','customer'],['Device','device'],['Serial number','serial'],['Device ID','id'],['Service','type'],['Due date','dueDate'],['Invoice number','invoice'],['Invoice date','invoiceDate'],['SRF number','srf'],['Quantity','quantity']];
  const csv='\ufeff'+[columns.map(x=>csvCell(x[0])).join(','),...due.map(row=>columns.map(x=>csvCell(row[x[1]])).join(','))].join('\r\n')+'\r\n';
  const attachments=hasDue?[{filename:`devices-due-${today}.csv`,content:csv,contentType:'text/csv; charset=utf-8'}]:[];
  if(review.length) {
    const reviewColumns=[...columns,['Review reason','reason']];
    const reviewCsv='\ufeff'+[reviewColumns.map(x=>csvCell(x[0])).join(','),...review.map(row=>reviewColumns.map(x=>csvCell(row[x[1]])).join(','))].join('\r\n')+'\r\n';
    attachments.push({filename:`items-for-review-${today}.csv`,content:reviewCsv,contentType:'text/csv; charset=utf-8'});
  }
  return {to,subject:`${hasDue?'Action needed':'Daily check'}: ${title} — ${displayDate(today)}`,text:body,html,attachments};
}
export async function sendReminderEmail(message,env=process.env) {
  if(env.SMTP_URL) {
    if(!env.SMTP_FROM)throw Error('SMTP_FROM is required for reminder emails');
    const result=await nodemailer.createTransport(env.SMTP_URL).sendMail({...message,from:env.SMTP_FROM});
    if(result.rejected?.length || result.accepted?.length!==message.to.length)throw Error('SMTP did not accept all reminder recipients; delivery requires review');
    return result.messageId||'';
  }
  const {GMAIL_OAUTH_CLIENT_ID:id,GMAIL_OAUTH_CLIENT_SECRET:secret,GMAIL_OAUTH_REFRESH_TOKEN:refresh}=env;
  if(!id||!secret||!refresh)throw Error('Configure SMTP or Gmail OAuth before sending reminders');
  const from=env.QUOTATION_EMAIL_FROM||'blrcalibration@gmail.com';
  const token=await fetch('https://oauth2.googleapis.com/token',{method:'POST',signal:AbortSignal.timeout(15000),body:new URLSearchParams({client_id:id,client_secret:secret,refresh_token:refresh,grant_type:'refresh_token'})});
  if(!token.ok)throw Error('Gmail authorization failed');
  const {access_token}=await token.json();
  const {message:raw}=await nodemailer.createTransport({streamTransport:true,buffer:true}).sendMail({...message,from});
  const response=await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',{method:'POST',signal:AbortSignal.timeout(30000),headers:{Authorization:'Bearer '+access_token,'Content-Type':'application/json'},body:JSON.stringify({raw:raw.toString('base64url')})});
  if(!response.ok)throw Error('Gmail rejected the reminder');
  return (await response.json()).id||'';
}
