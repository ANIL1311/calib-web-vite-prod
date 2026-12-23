import test from 'node:test';
import assert from 'node:assert/strict';
import {collectReminders,dueDate,buildReminderEmail,sendReminderEmail} from '../server/reminders.mjs';

const item=(type='Calibration',serial='S-1')=>({description:'Gauge',quotationType:type,quantity:1,details:`Serial No: ${serial}`});
const invoice=(date,items=[item()],extra={})=>({invoiceNo:'INV-'+date,invoiceDate:date,customerName:'Customer A',items,...extra});

test('calendar dates, 30-day inclusive window and overdue exclusion',()=>{
  assert.equal(dueDate('2026-12-23'),'2027-12-23');
  assert.equal(dueDate('2024-02-29'),'2025-02-28');
  const result=collectReminders([invoice('2026-12-23'),invoice('2026-11-22',[item('Mapping','S-2')]),invoice('2026-12-24',[item('Mapping','S-3')])],'2027-11-23');
  assert.deepEqual(result.due.map(x=>x.serial),['S-1']);
  assert.equal(result.next.serial,'S-3');
});

test('later services supersede the same device and type, but not another service or customer',()=>{
  const result=collectReminders([
    invoice('2026-12-23',[item('Calibration'),item('Mapping')]),
    invoice('2027-03-01',[item('Service & Calibration')]),
    invoice('2026-12-23',[item('Sales & Calibration','S-2')],{customerName:'Customer B'}),
    invoice('2026-12-23',[item('Service','S-3'),item('Sales','S-4')]),
    invoice('2026-12-23',[item('Calibration','S-5')],{archivedAt:'2027-01-01'})
  ],'2027-11-23');
  assert.deepEqual(result.due.map(x=>[x.customer,x.type]),[['Customer A','Mapping'],['Customer B','Calibration']]);
  assert.equal(result.next.type,'Calibration');
});

test('billed snapshot lines, missing IDs, and older invoices are handled',()=>{
  const srf={srfNo:'S1',devices:[{nomenclature:'Meter',serialNo:'ABC',quantity:1}]};
  const key=JSON.stringify(['meter','','','abc','','']);
  const record=invoice('2026-12-23',[{description:'Meter',quotationType:'Mapping',quantity:1,billingLines:[{description:'Meter',deviceKey:`S1:${key}:1`,srfNo:'S1',quantity:1}]}],{sources:{srfs:[srf]}});
  const result=collectReminders([record,invoice('2026-12-23',[item('Calibration','')]),{invoiceNo:'OLD',invoiceDate:'2026-12-23',customerName:'Customer B',legacy:true}],'2027-11-23');
  assert.equal(result.due[0].serial,'ABC');
  assert.equal(result.review.length,2);
});

test('heartbeat and due emails have correct recipients, CSV and safe spreadsheet cells',()=>{
  const empty=buildReminderEmail({due:[],next:{customer:'Acme',device:'Gauge',type:'Mapping',dueDate:'2027-10-20',serial:'X'},review:[]},'2026-12-23');
  assert.deepEqual(empty.to,['anilsm1311@gmail.com']);
  assert.match(empty.text,/20 Oct 2027/);
  const result=collectReminders([invoice('2026-12-23',[item('Calibration','=HYPERLINK("x")')])],'2027-11-23');
  const due=buildReminderEmail(result,'2027-11-23');
  assert.deepEqual(due.to,['anilsm1311@gmail.com','technicalblrts@gmail.com','chitra.pswamy@gmail.com']);assert.equal(due.attachments.length,1);
  assert.match(due.attachments[0].content,/'=HYPERLINK/);
  assert.match(due.html,/Customer A/);
});

test('a missing mail configuration fails rather than silently writing a local file',async()=>{
  await assert.rejects(sendReminderEmail({to:['a@example.com']},{}),/Configure SMTP or Gmail OAuth/);
});
