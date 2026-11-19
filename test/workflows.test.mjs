import test from 'node:test';
import assert from 'node:assert/strict';
import mysql from 'mysql2/promise';
import ExcelJS from 'exceljs';
import {randomBytes} from 'node:crypto';
import {readFile,mkdtemp,readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import {database,settingsDir,digestHex_} from '../server/store.mjs';
import {handle} from '../server/http.mjs';

test('imported workbooks and portal workflows on an isolated MySQL database',async()=>{
 const socketPath=join(settingsDir,'mysql.sock');
 const dbName='calib_test_'+randomBytes(8).toString('hex');
 const root=await mysql.createConnection({socketPath,user:'root'});
 const dir=await mkdtemp(join(tmpdir(),'calib-qa-'));
 const admin='manager@example.test', password=randomBytes(16).toString('hex');
 const staff='staff@example.test';
 await root.query('CREATE DATABASE ??',[dbName]);
 try{
  process.env.DATABASE_URL='mysql://root@localhost/'+dbName+'?socketPath='+encodeURIComponent(socketPath);
  process.env.SALARY_ACCESS_EMAILS=admin;
  process.env.LOCAL_MAIL_DIR=dir;
  delete process.env.SMTP_URL;
  for(const key of ['GMAIL_OAUTH_CLIENT_ID','GMAIL_OAUTH_CLIENT_SECRET','GMAIL_OAUTH_REFRESH_TOKEN'])delete process.env[key];
  execFileSync(process.execPath,['scripts/init.mjs']);
  const source=new ExcelJS.Workbook();
  source.addWorksheet('Users').addRows([['email','name','role','status','pass_hash'],
   ...[[admin,'Manager','Admin'],[staff,'Staff','User']].map(row=>[...row,'Active','sha256$salt$'+digestHex_('salt:'+password)])]);
  const path=join(dir,'fixture.xlsx');await source.xlsx.writeFile(path);
  execFileSync(process.execPath,['scripts/import.mjs','main',path]);
  const salaries=new ExcelJS.Workbook();salaries.addWorksheet('Payroll').addRows([['Employee ID','Employee Name','Email','Annual CTC'],['001','Employee',staff,600000]]);
  await salaries.xlsx.writeFile(path);execFileSync(process.execPath,['scripts/import.mjs','salary',path]);
  async function request(method,args=[],cookie=''){
    const res=await handle(new Request('http://127.0.0.1/api/portal',{method:'POST',headers:{'content-type':'application/json',cookie},body:JSON.stringify({method,args})}));
    assert.equal(res.status,200);return {body:await res.json(),cookie:res.headers.get('set-cookie')?.split(';')[0]};
  }
  async function ok(method,args=[],cookie=adminCookie){
    const {body}=await request(method,args,cookie);assert.equal(body.success,true,method+': '+body.message);return body;
  }
  assert.equal((await request('login',[admin,'wrong'])).body.success,false);
  const {cookie:adminCookie}=await request('login',[admin,password]);
  const {cookie:staffCookie}=await request('login',[staff,password]);
  assert.ok(adminCookie);assert.ok(staffCookie);
  assert.equal((await request('getSalaryEmployees',[],staffCookie)).body.success,false);
  assert.deepEqual((await request('getEmployees',[],staffCookie)).body,[]);
  assert.equal((await request('getEmployees',[],adminCookie)).body.length,3);
  const employee={name:'Technician',email:'tech@example.test',role:'User',designation:'Technician',employeePhone:'1000000001',aadhaarNumber:'000000000000',dateOfJoin:'2026-01-01',dateOfBirth:'1999-01-01'};
  await ok('addEmployee',[employee]);await ok('updateEmployee',[{...employee,name:'Technician Two'}]);
  await ok('setEmployeeActiveStatus',[employee.email,false]);
  const customer={id:'QA01',name:'QA customer',address:'Lab road',spocName:'QA contact',spocPhone:'1000000000'};
  await ok('createCustomer',[customer]);
  const saved=(await ok('getCustomers')).customers[0];
  await ok('updateCustomer',[{...customer,recordId:saved.recordId,address:'New road'}]);
  assert.ok((await ok('getCustomerAuditLog',[saved.recordId])).records.length>=2);
  const quote={customerName:customer.name,customerId:customer.id,type:'Calibration',paymentTerms:'15 days from invoice date',validity:'7 Days',
   items:[{quotationType:'Calibration',description:'Gauge',scope:'NABL',serviceAt:'Onsite',quantity:2,unitType:'Nos',unitPrice:100}]};
  const [q1,q2]=await Promise.all([ok('createQuotation',[quote]),ok('createQuotation',[quote])]);
  assert.notEqual(q1.record.quotationNo,q2.record.quotationNo);
  const no=q1.record.quotationNo;
  await ok('updateQuotation',[{...quote,quotationNo:no}]);
  assert.ok((await ok('getQuotationAuditLog',[no])).records.length>=2);
  const draft=(await ok('generateSRFFromQuotation',[no])).record;
  const srf=await ok('createSRF',[{...draft,customerName:customer.name,quotationNo:no,reviewedAcceptedByRole:'TM',accessories:'None',specificInstructions:'None',
   calibrationAdjustments:'No',calibrationDueFrequency:'Annual',conformityRequired:'No',capacityNablScope:'Yes',receiptCondition:'Good',probableCompletionDate:'2026-12-01'}]);
  await ok('getSRFByNo',[srf.record.srfNo]);
  const selection=await ok('getInvoiceSources',[[srf.record.srfNo],null,{customerName:customer.name,customerId:customer.id}]);
  const invoice={requestId:'qa-1',mode:'manual',gstPercent:18,fields:{customerName:customer.name,customerBillingAddress:'Lab road',invoiceDate:'2026-11-19'},
    items:[{description:'Gauge',quantity:2,unitPrice:100}]};
  const selected=selection.sources.srfs[0], device=selected.billing.devices[0];
  const linked={...invoice,requestId:'qa-linked',mode:'linked',srfNos:[selected.srfNo],reviewed:true,sourceVersion:selection.sourceVersion,
    items:[{...invoice.items[0],quantity:1,deviceKey:device.deviceKey,srfNo:selected.srfNo}]};
  await ok('createInvoice',[linked]);
  const afterBilling=await ok('getInvoiceWorkspace');
  assert.equal(afterBilling.srfs.find(row=>row.srfNo===selected.srfNo).billing.remainingQuantity,1);
  const inv=(await ok('createInvoice',[invoice])).record;
  assert.equal(inv.grandTotal,236);
  assert.equal((await ok('createInvoice',[invoice])).record.invoiceNo,inv.invoiceNo);
  const edit=(await ok('createInvoice',[{...invoice,requestId:'qa-edit',invoiceNo:inv.invoiceNo,revision:inv.revision}])).record;
  await ok('archiveInvoice',[inv.invoiceNo,edit.revision,'QA']);
  await ok('getInvoiceWorkspace');await ok('getDashboardMetrics');
  await ok('saveLetterheadReports',[{reports:[{certificateNo:'CERT-QA',sourceFile:'report.xlsx',generatedPdf:'report.pdf'}]}]);
  assert.equal((await ok('getLetterheadHistory')).records.length,1);
  assert.equal((await ok('getSalaryEmployees')).records.length,1);
  await ok('savePayslipHistory',[{monthValue:'2026-11',employeeId:'001',employeeEmail:staff,employeeName:'Employee',netPay:40000}]);
  const audit=await ok('generateSalaryAuditWorkbook',['2026-11']);
  const output=new ExcelJS.Workbook();await output.xlsx.load(Buffer.from(audit.data,'base64'));
  assert.equal(output.worksheets.length,2);assert.ok(output.getWorksheet('Payout Summary').getCell('Q3').formula);
  await ok('getQuotationEmailConfiguration');await ok('getQuotationEmailHistory',[no]);
  assert.equal((await request('approveAndEmailQuotation',[{}],staffCookie)).body.success,false);
  const originalFetch=globalThis.fetch;
  Object.assign(process.env,{GMAIL_OAUTH_CLIENT_ID:'fixture',GMAIL_OAUTH_CLIENT_SECRET:'fixture',GMAIL_OAUTH_REFRESH_TOKEN:'fixture',QUOTATION_EMAIL_FROM:'sender@example.test'});
  const sent=[];
  globalThis.fetch=async(url,options)=>{
    sent.push(url);
    if(url.includes('oauth2'))return Response.json({access_token:'fixture'});
    assert.match(Buffer.from(JSON.parse(options.body).raw,'base64url').toString(),/application\/pdf/);
    return Response.json({id:'test-message',threadId:'test-thread'});
  };
  try{
    await ok('approveAndEmailQuotation',[{quotationNo:no,to:'customer@example.test',confirmedSenderEmail:'sender@example.test',subject:'Quotation',message:'Please review',pdfBase64:Buffer.from('%PDF-test').toString('base64')}]);
    assert.equal(sent.length,2);
    assert.equal((await ok('getQuotationEmailHistory',[no])).count,1);
  }finally{globalThis.fetch=originalFetch;}
  await ok('requestPasswordReset',[staff],'');
  const message=(await readdir(dir)).find(f=>f.endsWith('.eml'));
  const mail=await readFile(join(dir,message),'utf8');
  const resetToken=mail.replace(/=\r?\n/g,'').replaceAll('=3D','=').match(/resetToken=([a-f\d-]+)/)[1];
  await ok('setPasswordFromReset',[resetToken,password+'2',password+'2'],'');
  assert.equal((await request('setPasswordFromReset',[resetToken,password,password])).body.success,false);
  await ok('login',[staff,password+'2'],'');
  await ok('logout',[],adminCookie);
  assert.deepEqual((await request('getEmployees',[],adminCookie)).body,[]);
 }finally{
   await database().end();
   await root.query('DROP DATABASE ??',[dbName]);await root.end();
 }
});
