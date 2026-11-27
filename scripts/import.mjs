import ExcelJS from 'exceljs';
import {workbookRows} from './workbook-rows.mjs';
import {book,database,transaction} from '../server/store.mjs';
import {ensureUserSheet_} from '../server/domain.mjs';
const [scope,path]=process.argv.slice(2);
if(!['main','salary'].includes(scope)||!path) throw Error('Usage: npm run db:import -- main|salary workbook.xlsx');
const source=new ExcelJS.Workbook(); await source.xlsx.readFile(path);
try {
  await transaction('',()=>{
    for(const sheet of source.worksheets){
      if(!sheet.actualRowCount) continue;
      let target=book(scope).getSheetByName(sheet.name);
      if(target?.getLastRow()) throw Error('Import requires empty destination table: '+sheet.name);
      target ||= book(scope).insertSheet(sheet.name);
      for(const row of workbookRows(sheet)) target.appendRow(row);
    }
    if(scope==='main') ensureUserSheet_();
  },{salary:scope==='salary'});
  console.log('Imported '+scope+' workbook in one transaction.');
} finally {await database().end();}
