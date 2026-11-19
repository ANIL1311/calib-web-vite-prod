import ExcelJS from 'exceljs';

class AuditRange {
  constructor(sheet,top,left,bottom,right) {Object.assign(this,{sheet,top,left,bottom,right});}
  each(fn) {
    for(let r=this.top;r<=this.bottom;r++) for(let c=this.left;c<=this.right;c++) fn(this.sheet.getCell(r,c));
    return this;
  }
  merge(){this.sheet.mergeCells(this.top,this.left,this.bottom,this.right);return this;}
  setValue(v){this.sheet.getCell(this.top,this.left).value=v;return this;}
  setValues(values){values.forEach((row,i)=>row.forEach((v,j)=>{this.sheet.getCell(this.top+i,this.left+j).value=v;}));return this;}
  setFormula(formula){return this.setValue({formula:formula.replace(/^=/,'')});}
  setBackground(color){return this.each(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+color.slice(1)}};});}
  font(patch){return this.each(c=>{c.font={...c.font,...patch};});}
  setFontColor(color){return this.font({color:{argb:'FF'+color.slice(1)}});}
  setFontWeight(weight){return this.font({bold:weight==='bold'});}
  setFontSize(size){return this.font({size});}
  align(patch){return this.each(c=>{c.alignment={...c.alignment,...patch};});}
  setHorizontalAlignment(horizontal){return this.align({horizontal});}
  setVerticalAlignment(vertical){return this.align({vertical});}
  setWrap(wrapText){return this.align({wrapText});}
  setNumberFormat(format){return this.each(c=>{c.numFmt=format;});}
  setBorder(top,left,bottom,right,vertical,horizontal,color,style){
    const line={style,color:{argb:'FF'+color.slice(1)}};
    return this.each(c=>{c.border={top:line,bottom:line,left:line,right:line};});
  }
  createFilter(){this.sheet.autoFilter={from:{row:this.top,column:this.left},to:{row:this.bottom,column:this.right}};return this;}
}
class AuditSheet {
  constructor(sheet){this.sheet=sheet;}
  getRange(row,col,rows=1,cols=1){
    if(typeof row==='string'){
      const [start,end=start]=row.split(':');
      const a=this.sheet.getCell(start),b=this.sheet.getCell(end);
      return new AuditRange(this.sheet,a.row,a.col,b.row,b.col);
    }
    return new AuditRange(this.sheet,row,col,row+rows-1,col+cols-1);
  }
  getRangeList(addresses){return {setNumberFormat:fmt=>addresses.forEach(a=>this.getRange(a).setNumberFormat(fmt))};}
  setName(name){this.sheet.name=name;}
  setFrozenRows(n){this.sheet.views=[{...this.sheet.views[0],state:'frozen',ySplit:n}];}
  setHiddenGridlines(hidden){this.sheet.views=[{...this.sheet.views[0],showGridLines:!hidden}];}
  setColumnWidth(col,pixels){this.sheet.getColumn(col).width=pixels/7;}
  setRowHeight(row,pixels){this.sheet.getRow(row).height=pixels*0.75;}
}
export class AuditWorkbook {
  constructor(){this.file=new ExcelJS.Workbook();this.insertSheet('Summary');}
  insertSheet(name){return new AuditSheet(this.file.addWorksheet(name));}
  getSheets(){return this.file.worksheets.map(s=>new AuditSheet(s));}
}
