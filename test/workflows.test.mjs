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
  source.addWorksheet('Report Standard Instruments').addRows([['Nomenclature','Make / Model','Serial No','Range','Traceable No.','Validity','Code ID','Dev-Cat'],['Legacy Gauge','Old Maker','OLD-1','0-10','T1','2027-01-01','ID-OLD','MECH']]);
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
  for(const [kind,values] of [['standard',['Gauge','Maker','S1','0-10','T1','2027-09-03','ID1','MECH','','','','']],['duc',['Gauge','WI-1','C1','Method','25 °C','55%']],['resolution',['bar','0.001']]]) {
   const initial=(await ok('getReportMasterData',[kind],staffCookie)).records;
   assert.equal(initial.length,kind==='standard'?1:0);
   if(kind==='standard'){assert.deepEqual(initial[0].values.slice(0,8),['Legacy Gauge','Old Maker','OLD-1','0-10','T1','2027-01-01','ID-OLD','MECH']);assert.deepEqual(initial[0].values.slice(8),['','','','']);}
   const created=(await ok('saveReportMasterData',[kind,{values}],staffCookie)).records.find(row=>row.values[0]===values[0]);
   assert.deepEqual(created.values,values);
   const updatedValues=[...values];updatedValues[0]+=' updated';
   const updated=(await ok('saveReportMasterData',[kind,{...created,values:updatedValues}],staffCookie)).records.find(row=>row.id===created.id);
   assert.deepEqual(updated.values,updatedValues);
   assert.equal((await request('saveReportMasterData',[kind,{...created,values}],staffCookie)).body.success,false);
   assert.deepEqual((await ok('getReportMasterData',[kind],staffCookie)).records.find(row=>row.id===created.id).values,updatedValues);
  }
  const datedValues=['Dated gauge','Maker','D1','','','29/02/2028','','','','','',''];
  const dated=(await ok('saveReportMasterData',['standard',{values:datedValues}],staffCookie)).records.find(row=>row.values[0]==='Dated gauge');
  assert.equal(dated.values[5],'2028-02-29');
  assert.equal((await request('saveReportMasterData',['standard',{...dated,values:dated.values.map((value,index)=>index===5?'31/02/2028':value)}],staffCookie)).body.success,false);
  const stdMaster=(await ok('getReportMasterData',['standard'],staffCookie)).records.find(row=>row.values[0]==='Gauge updated');
  const masterValues=[...stdMaster.values];masterValues.splice(8,4,'0.005304','0.0204','0.04896','bar updated');
  assert.deepEqual((await ok('saveReportMasterData',['standard',{...stdMaster,values:masterValues}],staffCookie)).records.find(row=>row.id===stdMaster.id).values,masterValues);
  assert.equal((await request('saveReportMasterData',['standard',{values:[...masterValues.slice(0,8),'-1','0.02','0.04','bar']}],staffCookie)).body.success,false);
  assert.equal((await request('saveReportMasterData',['standard',{values:[...masterValues.slice(0,8),'0.01','0.02','0.04','']}],staffCookie)).body.success,false);
  assert.equal((await request('saveReportMasterData',['standard',{values:[...masterValues.slice(0,8),'0.01','0.02','0.04','PSI']}],staffCookie)).body.success,false);
  const uncertaintyMaster={device:'Pressure Gauge',unit:'bar updated',standardCode:'ID1',points:[{pi:'2',m1:'2.031',m2:'2.032',m3:'2.029',resolution:'0.25',standardUncertainty:'0.005304',standardCoverage:'2',standardAccuracy:'0.0204',scope:'0.04896',coverage:'2'}]};
  const savedMaster=(await ok('saveReportUncertaintyMaster',[uncertaintyMaster],staffCookie)).records[0];
  assert.equal(savedMaster.points[0].scope,'0.04896');
  assert.equal((await request('saveReportUncertaintyMaster',[uncertaintyMaster],staffCookie)).body.success,false);
  assert.equal((await request('saveReportUncertaintyMaster',[{...uncertaintyMaster,device:'Other',points:[{pi:'2'},{pi:'2.0'}]}],staffCookie)).body.success,false);
  const editedMaster=(await ok('saveReportUncertaintyMaster',[{...uncertaintyMaster,id:savedMaster.id,revision:savedMaster.revision,points:[{...uncertaintyMaster.points[0],scope:'0.05'}]}],staffCookie)).records[0];
  assert.equal(editedMaster.points[0].scope,'0.05');
  assert.equal((await request('saveReportUncertaintyMaster',[{...uncertaintyMaster,id:savedMaster.id,revision:savedMaster.revision}],staffCookie)).body.success,false);
  assert.equal((await ok('getReportUncertaintyMasters',[],staffCookie)).records.length,1);
  assert.equal((await request('saveReportMasterData',['resolution',{values:['','1']}],staffCookie)).body.success,false);
  assert.equal((await request('getReportMasterData',['unknown'],staffCookie)).body.success,false);
  assert.equal((await request('getReferenceData',['instrument'],staffCookie)).body.success,false);
  assert.equal((await request('saveReferenceData',['state',{code:'01',name:'No access'}],staffCookie)).body.success,false);
  const initialState=await ok('saveReferenceData',['state',{code:'7',name:'Test state'}]);
  let state=initialState.records.find(r=>r.code==='07');assert.ok(state);
  assert.equal((await ok('getInvoiceWorkspace')).stateCodes['07'],'Test state');
  assert.equal((await request('saveReferenceData',['state',{code:'07',name:'Duplicate'}],adminCookie)).body.success,false);
  state=(await ok('saveReferenceData',['state',{...state,name:'Updated state'}])).records.find(r=>r.code==='07');
  assert.equal((await ok('getInvoiceWorkspace')).stateCodes['07'],'Updated state');
  const staleState=state;
  state=(await ok('saveReferenceData',['state',{...state,active:false}])).records.find(r=>r.code==='07');
  assert.equal((await ok('getInvoiceWorkspace')).stateCodes['07'],undefined);
  assert.equal((await request('saveReferenceData',['state',{...staleState,name:'Stale edit'}],adminCookie)).body.success,false);
  await ok('saveReferenceData',['state',{...state,active:true}]);
  const addedInstrument=await ok('saveReferenceData',['instrument',{name:'Test gauge',quotationType:'Calibration',scope:'NABL',rangeModel:'0-10'}]);
  let instrument=addedInstrument.records.find(r=>r.name==='Test gauge');assert.ok(instrument);
  assert.ok((await ok('getQuotations')).instruments.some(r=>r.name==='Test gauge'));
  instrument=(await ok('saveReferenceData',['instrument',{...instrument,name:'Test gauge updated'}])).records.find(r=>r.name==='Test gauge updated');
  instrument=(await ok('saveReferenceData',['instrument',{...instrument,active:false}])).records.find(r=>r.name==='Test gauge updated');
  assert.ok(!(await ok('getQuotations')).instruments.some(r=>r.name==='Test gauge updated'));
  await ok('saveReferenceData',['instrument',{...instrument,active:true}]);
  const [q1,q2]=await Promise.all([ok('createQuotation',[quote]),ok('createQuotation',[quote])]);
  assert.notEqual(q1.record.quotationNo,q2.record.quotationNo);
  let historical=(await ok('getReferenceData',['instrument'])).records.find(r=>r.name==='GAUGE');
  historical=(await ok('saveReferenceData',['instrument',{...historical,active:false}])).records.find(r=>r.name==='GAUGE');
  assert.ok(!(await ok('getQuotations')).instruments.some(r=>r.name==='GAUGE'));
  await ok('createQuotation',[quote]);
  assert.ok(!(await ok('getQuotations')).instruments.some(r=>r.name==='GAUGE'));
  await ok('saveReferenceData',['instrument',{...(await ok('getReferenceData',['instrument'])).records.find(r=>r.name==='GAUGE'),active:true}]);
  historical=(await ok('getReferenceData',['instrument'])).records.find(r=>r.name==='GAUGE');
  await ok('saveReferenceData',['instrument',{...historical,name:'RENAMED GAUGE'}]);
  const afterRename=await ok('getQuotations');
  assert.ok(afterRename.instruments.some(r=>r.name==='RENAMED GAUGE'));
  assert.ok(!afterRename.instruments.some(r=>r.name==='GAUGE'));
  const no=q1.record.quotationNo;
  await ok('updateQuotation',[{...quote,quotationNo:no}]);
  assert.ok((await ok('getQuotationAuditLog',[no])).records.length>=2);
  const draft=(await ok('generateSRFFromQuotation',[no])).record;
  const srf=await ok('createSRF',[{...draft,customerName:customer.name,quotationNo:no,reviewedAcceptedByRole:'TM',accessories:'None',specificInstructions:'None',
   calibrationAdjustments:'No',calibrationDueFrequency:'Annual',conformityRequired:'No',capacityNablScope:'Yes',receiptCondition:'Good',probableCompletionDate:'2026-12-01'}]);
  await ok('getSRFByNo',[srf.record.srfNo]);
  const rawWorkspace=await ok('getReportRawWorkspace',[],staffCookie);
  const rawSrf=rawWorkspace.srfs.find(item=>item.srfNo===srf.record.srfNo);
  assert.ok(rawSrf?.devices[0].reportDeviceId);
  const rawBase={srfRow:rawSrf.row,deviceId:rawSrf.devices[0].reportDeviceId,unit:1,revision:0,data:{dateCalibration:'2024-02-29',condition:'Good',nomenclature:'Pressure Gauge',standard:['Standard'],readings:[{pi:'2',m1:'2.031',m2:'2.032',m3:'2.029'}]}};
  const firstRaw=(await ok('saveReportRawData',[rawBase],staffCookie)).record;
  assert.equal(firstRaw.data.dueDate,'2025-02-27');
  assert.equal((await request('saveReportRawData',[rawBase],staffCookie)).body.success,false);
  const nextRaw=(await ok('saveReportRawData',[{...rawBase,revision:firstRaw.revision,data:{...rawBase.data,dateCalibration:'2026-03-16'}}],staffCookie)).record;
  assert.equal(nextRaw.data.dueDate,'2027-03-15');
  const calcBase={srfRow:rawBase.srfRow,deviceId:rawBase.deviceId,unit:1,rawRevision:nextRaw.revision,revision:0,data:{ulr:'ULR-123',points:[{standardUncertainty:'0.005304',standardCoverage:'2',standardAccuracy:'0.0204',accuracyDivisor:'1.732',resolutionDivisor:'1.732',repeatDivisor:'1.732',hysteresisDivisor:'1.732',coverage:'2',scope:'0.04896'}]}};
  const calculation=(await ok('saveReportCalculations',[calcBase],staffCookie)).record;
  assert.equal(calculation.data.ulr,'ULR-123');assert.equal(calculation.data.rawRevision,nextRaw.revision);
  const withOverride=(await ok('saveReportCalculations',[{...calcBase,revision:calculation.revision,data:{...calcBase.data,points:[{...calcBase.data.points[0],m1Override:'-1.5',uncertaintyOverride:'0.3',manualFields:['standardAccuracy']}]}}],staffCookie)).record;
  assert.equal(withOverride.data.points[0].m1Override,'-1.5');assert.equal(withOverride.data.points[0].uncertaintyOverride,'0.3');
  assert.deepEqual(withOverride.data.points[0].manualFields,['standardAccuracy']);
  assert.equal((await request('saveReportCalculations',[calcBase],staffCookie)).body.success,false);
  assert.equal((await request('saveReportCalculations',[{...calcBase,revision:calculation.revision,rawRevision:1}],staffCookie)).body.success,false);
  assert.equal((await request('saveReportCalculations',[{...calcBase,revision:calculation.revision,data:{...calcBase.data,points:[{coverage:'0'}]}}],staffCookie)).body.success,false);
  assert.equal((await ok('getReportRawWorkspace',[],staffCookie)).calculations[0].data.ulr,'ULR-123');
  assert.equal(Number(rawSrf.devices[0].quantity),2);
  await ok('saveReportRawData',[{...rawBase,unit:2,data:{...rawBase.data,serialNo:'SECOND'}}],staffCookie);
  const cannotRemove=(await request('createSRF',[{...srf.record,devices:[{...rawSrf.devices[0],quantity:1}]}],staffCookie)).body;
  assert.equal(cannotRemove.success,false);assert.match(cannotRemove.message,/saved report raw data/);
  assert.equal((await request('saveReportRawData',[{...rawBase,revision:nextRaw.revision,data:{...rawBase.data,dateCalibration:'2026-02-30'}}],staffCookie)).body.success,false);
  assert.equal((await request('saveReportRawData',[{...rawBase,revision:nextRaw.revision,unit:999}],staffCookie)).body.success,false);
  assert.equal((await ok('getReportRawWorkspace',[],staffCookie)).records.find(item=>item.srfRow===rawSrf.row).data.dateCalibration,'2026-03-16');
  const standalone=(await ok('createSRF',[{...draft,customerName:customer.name,quotationNo:'',reviewedAcceptedByRole:'TM',accessories:'None',specificInstructions:'None',
   calibrationAdjustments:'No',calibrationDueFrequency:'Annual',conformityRequired:'No',capacityNablScope:'Yes',receiptCondition:'Good',probableCompletionDate:'2026-12-01'}])).record;
  const nonNabl=(await ok('createSRF',[{...draft,customerName:customer.name,quotationNo:'',devices:draft.devices.map(device=>({...device,scope:'Non-NABL'})),reviewedAcceptedByRole:'TM',accessories:'None',specificInstructions:'None',
   calibrationAdjustments:'No',calibrationDueFrequency:'Annual',conformityRequired:'No',capacityNablScope:'Yes',receiptCondition:'Good',probableCompletionDate:'2026-12-01'}])).record;
  const otherCustomer=(await ok('createSRF',[{...draft,customerName:'Different customer',customerId:'OTHER',quotationNo:'',reviewedAcceptedByRole:'TM',accessories:'None',specificInstructions:'None',
   calibrationAdjustments:'No',calibrationDueFrequency:'Annual',conformityRequired:'No',capacityNablScope:'Yes',receiptCondition:'Good',probableCompletionDate:'2026-12-01'}])).record;
  assert.equal((await request('createQuotation',[{...quote,srfNo:standalone.srfNo+', '+otherCustomer.srfNo}],adminCookie)).body.success,false);
  assert.equal((await ok('getSRFByNo',[standalone.srfNo])).record.quotationNo,'');
  assert.equal((await request('createQuotation',[{...quote,srfNo:'missing'}],adminCookie)).body.success,false);
  assert.equal((await request('createQuotation',[{...quote,customerId:'other',srfNo:standalone.srfNo}],adminCookie)).body.success,false);
  const reverse=await ok('createQuotation',[{...quote,srfNo:standalone.srfNo+', '+nonNabl.srfNo}]);
  assert.equal(reverse.record.srfNo,standalone.srfNo+', '+nonNabl.srfNo);
  assert.equal((await ok('getSRFByNo',[nonNabl.srfNo])).record.quotationNo,reverse.record.quotationNo);
  assert.equal((await ok('getSRFByNo',[standalone.srfNo])).record.quotationNo,reverse.record.quotationNo);
  assert.equal((await request('createQuotation',[{...quote,srfNo:standalone.srfNo}],adminCookie)).body.success,false);

  const selection=await ok('getInvoiceSources',[[srf.record.srfNo],null,{customerName:customer.name,customerId:customer.id}]);
  const invoice={requestId:'qa-1',mode:'manual',gstPercent:18,fields:{customerName:customer.name,customerBillingAddress:'Lab road',invoiceDate:'2026-11-19'},
    items:[{description:'Gauge',quantity:2,unitPrice:100}]};
  const selected=selection.sources.srfs[0], device=selected.billing.devices[0];
  const linked={...invoice,requestId:'qa-linked',mode:'linked',srfNos:[selected.srfNo],reviewed:true,sourceVersion:selection.sourceVersion,
    items:[{...invoice.items[0],quantity:1,deviceKey:device.deviceKey,srfNo:selected.srfNo}]};
  await ok('createInvoice',[linked]);
  const invoiceList=await ok('getInvoiceList');
  assert.ok(invoiceList.records.some(r=>r.requestId==='qa-linked'));
  assert.equal((await request('getInvoiceList',[],staffCookie)).body.success,false);
  const afterBilling=await ok('getInvoiceWorkspace');
  assert.equal(afterBilling.srfs.find(row=>row.srfNo===selected.srfNo).billing.remainingQuantity,1);
  assert.equal((await request('getSrfNumberRecords',[],staffCookie)).body.success,false);
  let numberRecord=(await ok('getSrfNumberRecords')).records.find(r=>r.srfNo===selected.srfNo);
  assert.ok(numberRecord.invoiceNos.length===1);
  assert.equal((await request('updateSrfNumber',[{id:numberRecord.id,revision:numberRecord.revision,oldNo:numberRecord.srfNo,newNo:standalone.srfNo}],adminCookie)).body.success,false);
  assert.equal((await request('updateSrfNumber',[{id:numberRecord.id,revision:numberRecord.revision,oldNo:numberRecord.srfNo,newNo:'O/9876'}],staffCookie)).body.success,false);
  const renumber=await ok('updateSrfNumber',[{id:numberRecord.id,revision:numberRecord.revision,oldNo:numberRecord.srfNo,newNo:'O/9876'}]);
  const renumberedRaw=await ok('getReportRawWorkspace',[],staffCookie);
  assert.equal(renumberedRaw.srfs.find(item=>item.row===rawSrf.row).srfNo,'O/9876');
  assert.equal(renumberedRaw.records.find(item=>item.srfRow===rawSrf.row).data.dateCalibration,'2026-03-16');
  assert.ok(renumber.records.some(r=>r.srfNo==='O/9876' && r.invoiceNos.length===1));
  assert.equal((await ok('getSRFByNo',['O/9876'])).record.srfNo,'O/9876');
  const changedWorkspace=await ok('getInvoiceWorkspace');
  const updatedSrf=changedWorkspace.srfs.find(r=>r.srfNo==='O/9876');
  assert.equal(updatedSrf.billing.remainingQuantity,1);
  const linkedInvoice=changedWorkspace.records.find(r=>r.requestId==='qa-linked');
  assert.deepEqual(linkedInvoice.srfNos,['O/9876']);
  assert.equal(linkedInvoice.items[0].srfNo,'O/9876');
  assert.ok(linkedInvoice.items[0].deviceKey.startsWith('O/9876:'));
  assert.ok((await ok('getQuotations')).records.find(r=>r.quotationNo===no).srfNo.includes('O/9876'));
  assert.equal((await request('updateSrfNumber',[{id:numberRecord.id,revision:numberRecord.revision,oldNo:numberRecord.srfNo,newNo:'O/9877'}],adminCookie)).body.success,false);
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
