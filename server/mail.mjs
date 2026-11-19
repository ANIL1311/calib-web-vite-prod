import nodemailer from 'nodemailer';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
import {settingsDir} from './store.mjs';

export async function sendResetEmail({to,subject,body}) {
  if(process.env.SMTP_URL) {
    await nodemailer.createTransport(process.env.SMTP_URL).sendMail({from:process.env.SMTP_FROM,to,subject,text:body});
    return;
  }
  const dir=process.env.LOCAL_MAIL_DIR || join(settingsDir,'mail');
  await mkdir(dir,{recursive:true,mode:0o700});
  const {message}=await nodemailer.createTransport({streamTransport:true,buffer:true}).sendMail({to,subject,text:body});
  await writeFile(join(dir,randomUUID()+'.eml'),message,{mode:0o600});
}

export async function sendQuotation(settings,options) {
  const tokenResponse=await fetch('https://oauth2.googleapis.com/token',{method:'POST',signal:AbortSignal.timeout(15000),
    body:new URLSearchParams({client_id:settings.oauthClientId,client_secret:settings.oauthClientSecret,refresh_token:settings.oauthRefreshToken,grant_type:'refresh_token'})});
  if(!tokenResponse.ok) throw Error('Gmail authorization failed');
  const {access_token}=await tokenResponse.json();
  const {message}=await nodemailer.createTransport({streamTransport:true,buffer:true}).sendMail({
    from:{name:options.senderName,address:options.from},to:options.to,cc:options.cc,replyTo:options.replyTo,
    subject:options.subject,text:options.body,html:options.htmlBody,
    attachments:[{filename:options.attachmentName,content:Buffer.from(options.pdfBase64,'base64'),contentType:'application/pdf'}]});
  const response=await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',{method:'POST',signal:AbortSignal.timeout(30000),
    headers:{Authorization:'Bearer '+access_token,'Content-Type':'application/json'},body:JSON.stringify({raw:message.toString('base64url')})});
  if(!response.ok) throw Error('Gmail rejected the quotation');
  const {id,threadId}=await response.json();
  return {success:true,messageId:id,threadId};
}
