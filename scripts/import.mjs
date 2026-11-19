import ExcelJS from 'exceljs';
import {book,database,transaction} from '../server/store.mjs';
import {ensureUserSheet_} from '../server/domain.mjs';
const [scope,path]=process.argv.slice(2);
if(!['main','salary'].includes(scope)||!path) throw Error('Usage: npm run db:import -- main|salary workbook.xlsx');
const source=new ExcelJS.Workbook(); await source.xlsx.readFile(path);
function value(cell){
  let v=cell.value;
  if(v && typeof v==='object' && ('formula' in v || 'sharedFormula' in v)) {
    if(v.result===undefined) throw Error('Formula has no cached value at '+cell.address);
    v=v.result;
  }
  if(v instanceof Date) return v.toISOString();
  if(v?.richText) return v.richText.map(x=>x.text).join('');
  if(v?.hyperlink) return v.text;
  if(typeof v==='number' && /^0+$/.test(cell.numFmt||'')) return String(v).padStart(cell.numFmt.length,'0');
  if(v && typeof v==='object') throw Error('Unsupported cell value at '+cell.address);
  return v??'';
}
try {
  await transaction('',()=>{
    for(const sheet of source.worksheets){
      if(!sheet.actualRowCount) continue;
      let target=book(scope).getSheetByName(sheet.name);
      if(target?.getLastRow()) throw Error('Import requires empty destination table: '+sheet.name);
      target ||= book(scope).insertSheet(sheet.name);
      for(let i=1;i<=sheet.rowCount;i++){
        const row=sheet.getRow(i);
        target.appendRow(Array.from({length:Math.max(1,row.cellCount)},(_,j)=>value(row.getCell(j+1))));
      }
    }
    if(scope==='main') ensureUserSheet_();
  },{salary:scope==='salary'});
  console.log('Imported '+scope+' workbook in one transaction.');
} finally {await database().end();}
