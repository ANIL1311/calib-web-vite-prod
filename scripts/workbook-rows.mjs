import XLSX from 'xlsx';

// The Apps Script source stores wall-clock timestamps in Asia/Kolkata.
// Business dates and date-formatted identifiers must retain their display semantics.
function cellValue(cell, header, date1904) {
  let value = cell.value;
  if (value && typeof value === 'object' && ('formula' in value || 'sharedFormula' in value)) {
    if (value.result === undefined) throw Error('Formula has no cached value at '+cell.address);
    value = value.result;
  }
  if (value instanceof Date) {
    if (/\bat$|createdtime|pass_set|inactive_at/i.test(header)) {
      return new Date(value.getTime() - 330 * 60000).toISOString();
    }
    if (/^(range|serial no|payroll month|payroll month label)$/i.test(header)) {
      const serial = value.getTime()/86400000 + (date1904 ? 24107 : 25569);
      return XLSX.SSF.format(cell.numFmt, serial, {date1904});
    }
    return value.toISOString().slice(0,10);
  }
  if (value?.error) return value.error;
  if (value?.richText) return value.richText.map(part=>part.text).join('');
  if (value?.hyperlink) return value.text;
  if (typeof value==='number' && /^0+$/.test(cell.numFmt||'')) return String(value).padStart(cell.numFmt.length,'0');
  if (value && typeof value==='object') throw Error('Unsupported cell value at '+cell.address);
  return value ?? '';
}

export function workbookRows(sheet) {
  const header = sheet.getRow(1);
  const rows = [];
  for (let index=1;index<=sheet.rowCount;index++) {
    const row=sheet.getRow(index);
    rows.push(Array.from({length:Math.max(1,row.cellCount)},(_,j)=>
      cellValue(row.getCell(j+1),header.getCell(j+1).text,sheet.workbook.properties.date1904)));
  }
  return rows;
}
