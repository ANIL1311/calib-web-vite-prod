import {copyFile,mkdir} from 'node:fs/promises';
const dir='public/vendor';await mkdir(dir,{recursive:true});
for(const file of ['exceljs/dist/exceljs.min.js','jszip/dist/jszip.min.js','xlsx/dist/xlsx.full.min.js','jspdf/dist/jspdf.umd.min.js','jspdf-autotable/dist/jspdf.plugin.autotable.min.js','html2canvas/dist/html2canvas.min.js','pdfjs-dist/build/pdf.min.mjs','pdfjs-dist/build/pdf.worker.min.mjs']){
  await copyFile('node_modules/'+file,dir+'/'+file.split('/').pop());
}
