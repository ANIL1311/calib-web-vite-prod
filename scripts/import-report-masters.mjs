import XLSX from 'xlsx';
import {book,database,transaction} from '../server/store.mjs';

const source=process.argv[2];
if(!source) throw Error('Usage: node scripts/import-report-masters.mjs workbook.xlsx');
const lists=[
  ['STANDARD INSTRUMENT USED','Report Standard Instruments',['Nomenclature','Make / Model','Serial No','Range','Traceable No.','Validity','Code ID','Dev-Cat']],
  ['DEVICE UNDER CALIBRATION (DUC)','Report Devices Under Calibration',['Nomenclature','Calibration WI no','Code','Method Used','Standard Temp','Standard Humidity']],
  ['RESOLUTION UNITS','Report Resolution Units',['UNIT','Decimal point']]
];
const workbook=XLSX.readFile(source,{cellDates:true});
const prepared=lists.map(([name,table,headers])=>{
  const sheet=workbook.Sheets[name]; if(!sheet) throw Error('Missing worksheet: '+name);
  const range=XLSX.utils.decode_range(sheet['!ref']);
  const rows=[];
  for(let r=range.s.r;r<=range.e.r;r++) {
    const row=headers.map((_,c)=>{
      const cell=sheet[XLSX.utils.encode_cell({r,c})];
      if(!cell) return '';
      if(cell.f && cell.v==null) throw Error(name+': formula has no cached value.');
      if(cell.t==='e') throw Error(name+': cell contains an Excel error.');
      if(cell.v instanceof Date) return cell.v.toISOString().slice(0,10);
      return XLSX.utils.format_cell(cell);
    });
    if(row.some(value=>String(value).trim())) rows.push(row);
  }
  if(JSON.stringify(rows.shift())!==JSON.stringify(headers)) throw Error('Unexpected headers in '+name);
  if(rows.some(row=>!String(row[0]).trim())) throw Error('A record is missing its first field in '+name);
  return {table,headers,rows};
});
try {
  await transaction('',()=>{
    for(const list of prepared) {
      const existing=book('main').getSheetByName(list.table);
      if(existing && existing.getLastRow()>1) throw Error(list.table+' already has records; import stopped without changes.');
    }
    for(const list of prepared) {
      const sheet=book('main').getSheetByName(list.table) || book('main').insertSheet(list.table);
      if(!sheet.getLastRow()) sheet.appendRow(list.headers);
      else if(JSON.stringify(sheet.getDataRange().getValues()[0].slice(0,list.headers.length))!==JSON.stringify(list.headers)) throw Error('Unexpected existing headers in '+list.table);
      list.rows.forEach(row=>sheet.appendRow(row));
    }
  });
  prepared.forEach(list=>console.log(list.table+': '+list.rows.length+' records imported.'));
} finally {await database().end();}
