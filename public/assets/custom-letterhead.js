/* Custom letterhead generation runs entirely in the browser. */
function showCustomLetterheadForm() {
  clearPendingLetterheadPdf();
  activeLetterheadType = 'CUSTOM';
  setContent(`
    <div class="panelHeader"><div><h2>Custom Letter Head</h2><p>Apply your own letterhead to calibration reports.</p></div><button class="secondaryButton compactButton" onclick="loadLetterheadSection()">Back to Letter Head</button></div>
    <section class="letterheadUploadPanel customLetterheadForm">
      <p>Choose one or more XLSX reports. The active worksheet is printed with its formatting and print area, then placed on your letterhead. Review the PDF before sharing.</p>
      <div class="customLetterheadGrid">
        <label>Calibration reports (.xlsx)<input id="customReports" type="file" accept=".xlsx" multiple></label>
        <label>Letterhead PDF (first page)<input id="customBackground" type="file" accept=".pdf,application/pdf"></label>
        <label><input id="customPlain" type="checkbox" onchange="document.getElementById('customBackground').disabled=this.checked"> No header / footer (plain PDF)</label>
        <label>Watermark image (optional)<input id="customWatermark" type="file" accept="image/png,image/jpeg"></label>
        <label>Calibrated by signature (optional)<input id="customCalibrated" type="file" accept="image/png,image/jpeg"></label>
        <label>Reviewed / authorized by signature (optional)<input id="customAuthorized" type="file" accept="image/png,image/jpeg"></label>
      </div>
      <details><summary>Margins and signature settings (PDF points)</summary><div class="customLetterheadGrid">
        <label>Header height<input id="customTop" type="number" min="0" max="300" value="138"></label>
        <label>Footer height<input id="customBottom" type="number" min="0" max="300" value="25"></label>
        <label>Side padding<input id="customSide" type="number" min="0" max="150" value="21"></label>
        <label>Signature height<input id="customSigHeight" type="number" min="15" max="80" value="32"></label>
        <label>Gap below label<input id="customSigGap" type="number" min="-20" max="60" value="4"></label>
        <label>Fallback bottom offset<input id="customFallback" type="number" min="20" max="250" value="75"></label>
        <label>Watermark opacity (%)<input id="customOpacity" type="number" min="5" max="35" value="12"></label>
      </div></details>
      <div class="formActions"><button id="customGenerate" class="primaryButton compactButton" onclick="generateCustomLetterhead()">Generate PDFs</button></div>
      <div id="letterheadProgress" class="letterheadProgress" role="status" aria-live="polite"></div><div id="customResults"></div>
    </section>`);
}

async function customImage(file, opacity, cleanWhite) {
  if (!file) return null;
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas'); canvas.width = bitmap.width; canvas.height = bitmap.height;
  const ctx = canvas.getContext('2d', {willReadFrequently:true}); ctx.drawImage(bitmap, 0, 0); bitmap.close();
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  for (let i=0; i<pixels.data.length; i+=4) {
    if (cleanWhite && pixels.data[i]>200 && pixels.data[i+1]>200 && pixels.data[i+2]>200) pixels.data[i+3]=0;
    else pixels.data[i+3] = Math.round(pixels.data[i+3] * opacity);
  }
  ctx.putImageData(pixels, 0, 0);
  return {data:canvas.toDataURL('image/png'), width:canvas.width, height:canvas.height};
}

async function customBackground(file) {
  const pdfjs = await import('/vendor/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = '/vendor/pdf.worker.min.mjs';
  const pdf = await pdfjs.getDocument({data:await file.arrayBuffer()}).promise;
  try {
    const page = await pdf.getPage(1), viewport = page.getViewport({scale:2});
    const canvas = document.createElement('canvas'); canvas.width=viewport.width; canvas.height=viewport.height;
    await page.render({canvasContext:canvas.getContext('2d'), viewport, canvas}).promise;
    const original = page.getViewport({scale:1});
    return {data:canvas.toDataURL('image/png'), width:original.width, height:original.height};
  } finally { await pdf.destroy(); }
}

async function prepareCustomWorkbook(file) {
  if (!/\.xlsx$/i.test(file.name)) throw Error('Only XLSX workbooks are supported for formatted printing.');
  const zip=await JSZip.loadAsync(await file.arrayBuffer());
  const parse=async path=>{const entry=zip.file(path); if(!entry) throw Error('Invalid workbook: missing '+path); const xml=new DOMParser().parseFromString(await entry.async('string'),'application/xml'); if(xml.querySelector('parsererror')) throw Error('Invalid workbook XML.'); return xml;};
  const save=(path,xml)=>zip.file(path,new XMLSerializer().serializeToString(xml));
  const workbook=await parse('xl/workbook.xml');
  const sheets=Array.from(workbook.getElementsByTagNameNS('*','sheet'));
  if(!sheets.length) throw Error('The workbook has no worksheets.');
  const view=workbook.getElementsByTagNameNS('*','workbookView')[0];
  let index=Number(view?.getAttribute('activeTab') || 0);
  if(!Number.isInteger(index) || index<0 || index>=sheets.length) index=0;
  const selected=sheets[index], id=selected.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id') || selected.getAttribute('r:id');
  const relationships=await parse('xl/_rels/workbook.xml.rels');
  const relation=Array.from(relationships.getElementsByTagNameNS('*','Relationship')).find(r=>r.getAttribute('Id')===id);
  if(!relation) throw Error('Unable to locate the active worksheet.');
  let sheetPath=relation.getAttribute('Target').replace(/^\//,'');
  if(!sheetPath.startsWith('xl/')) sheetPath='xl/'+sheetPath;
  sheets.forEach((sheet,i)=>{if(i!==index) sheet.setAttribute('state','hidden'); else sheet.removeAttribute('state');});
  for(const name of Array.from(workbook.getElementsByTagNameNS('*','definedName'))) {
    if(name.getAttribute('name')==='_xlnm.Print_Area' && Number(name.getAttribute('localSheetId'))!==index) name.remove();
  }
  save('xl/workbook.xml',workbook);
  // Excel's built-in short date follows the workstation locale. Keep the
  // day-first presentation used by the portal when LibreOffice prints it.
  if(zip.file('xl/styles.xml')) {
    const styles=await parse('xl/styles.xml'), styleRoot=styles.documentElement, styleNs=styleRoot.namespaceURI;
    const formats=styles.getElementsByTagNameNS(styleNs,'numFmts')[0];
    const xfs=styles.getElementsByTagNameNS(styleNs,'cellXfs')[0];
    const targets=xfs?Array.from(xfs.children).filter(x=>x.getAttribute('numFmtId')==='14'):[];
    if(targets.length) {
      let group=formats;
      if(!group){group=styles.createElementNS(styleNs,'numFmts');styleRoot.insertBefore(group,styleRoot.firstChild);}
      const ids=Array.from(group.children).map(x=>Number(x.getAttribute('numFmtId'))||0);
      const id=Math.max(163,...ids)+1, format=styles.createElementNS(styleNs,'numFmt');
      format.setAttribute('numFmtId',String(id));format.setAttribute('formatCode','dd-mm-yyyy');group.appendChild(format);group.setAttribute('count',String(group.children.length));
      targets.forEach(x=>x.setAttribute('numFmtId',String(id)));save('xl/styles.xml',styles);
    }
  }
  const sheet=await parse(sheetPath), root=sheet.documentElement, ns=root.namespaceURI;
  let properties=root.getElementsByTagNameNS(ns,'sheetPr')[0];
  if(!properties){properties=sheet.createElementNS(ns,'sheetPr');root.insertBefore(properties,root.firstChild);}
  let setupProperties=properties.getElementsByTagNameNS(ns,'pageSetUpPr')[0];
  if(!setupProperties){setupProperties=sheet.createElementNS(ns,'pageSetUpPr');properties.appendChild(setupProperties);}
  setupProperties.setAttribute('fitToPage','1');
  let margins=root.getElementsByTagNameNS(ns,'pageMargins')[0];
  if(!margins){margins=sheet.createElementNS(ns,'pageMargins');root.appendChild(margins);}
  ['left','right','top','bottom','header','footer'].forEach(key=>margins.setAttribute(key,'0'));
  let setup=root.getElementsByTagNameNS(ns,'pageSetup')[0];
  if(!setup){setup=sheet.createElementNS(ns,'pageSetup');margins.after(setup);}
  setup.removeAttribute('scale');setup.setAttribute('fitToWidth','1');setup.setAttribute('fitToHeight','0');
  save(sheetPath,sheet);
  return zip.generateAsync({type:'blob'});
}

async function customReportPages(file) {
  const prepared=await prepareCustomWorkbook(file);
  const response=await fetch('/api/custom-letterhead',{method:'POST',headers:{'Content-Type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'},body:prepared});
  if(!response.ok){const result=await response.json().catch(()=>({}));throw Error(result.error || 'Workbook conversion failed.');}
  const pdfjs=await import('/vendor/pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc='/vendor/pdf.worker.min.mjs';
  const pdf=await pdfjs.getDocument({data:await response.arrayBuffer()}).promise, pages=[];
  try {
    for(let n=1;n<=pdf.numPages;n++) {
      const page=await pdf.getPage(n), viewport=page.getViewport({scale:2});
      const canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
      const ctx=canvas.getContext('2d',{willReadFrequently:true});await page.render({canvasContext:ctx,viewport,canvas}).promise;
      const image=ctx.getImageData(0,0,canvas.width,canvas.height), pixels=image.data;
      let minX=canvas.width,minY=canvas.height,maxX=-1,maxY=-1;
      for(let y=0;y<canvas.height;y++) for(let x=0;x<canvas.width;x++) {const i=(y*canvas.width+x)*4; if(pixels[i]<245 || pixels[i+1]<245 || pixels[i+2]<245){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);} else pixels[i+3]=0;}
      if(maxX<0) throw Error('A printed page is empty. Check the workbook print area.');
      ctx.putImageData(image,0,0);
      const crop=document.createElement('canvas'); crop.width=maxX-minX+1;crop.height=maxY-minY+1;
      crop.getContext('2d').drawImage(canvas,minX,minY,crop.width,crop.height,0,0,crop.width,crop.height);
      const labels={};const text=await page.getTextContent();
      for(const item of text.items) {const label=(item.str||'').toLowerCase();let key=label.includes('calibrated by')?'calibrated':(label.includes('authorized by') || label.includes('reviewed'))?'authorized':null;if(key){const pt=viewport.convertToViewportPoint(item.transform[4],item.transform[5]);labels[key]={x:(pt[0]+item.width*viewport.scale/2-minX)/crop.width,y:(pt[1]-minY)/crop.height};}}
      pages.push({data:crop.toDataURL('image/png'),width:crop.width,height:crop.height,labels});
    }
  } finally {await pdf.destroy();}
  return pages;
}

function customPdf(reports, settings, signed) {
  const w=settings.background?.width || 595.28, h=settings.background?.height || 841.89;
  const top=settings.plain ? 25 : settings.top, bottom=settings.plain ? 25 : settings.bottom;
  if(top+bottom>=h-30 || settings.side*2>=w-30) throw Error('Margins leave too little space for the report.');
  const doc=new window.jspdf.jsPDF({unit:'pt',format:[w,h],orientation:w>h?'landscape':'portrait',compress:true});let first=true;
  for(const report of reports) for(let i=0;i<report.pages.length;i++) {
    if(!first) doc.addPage([w,h],w>h?'landscape':'portrait');first=false;
    if(settings.background) doc.addImage(settings.background.data,'PNG',0,0,w,h);
    if(settings.watermark){const mw=w*.45,mh=mw*settings.watermark.height/settings.watermark.width;doc.addImage(settings.watermark.data,'PNG',(w-mw)/2,top+(h-top-bottom-mh)/2,mw,mh);}
    const page=report.pages[i], availableW=w-2*settings.side,availableH=h-top-bottom;
    const height=page.height*Math.min(availableW/page.width,availableH/page.height);
    doc.addImage(page.data,'PNG',settings.side,top,availableW,height);
    if(signed && i===report.pages.length-1) for(const [key,img] of [['calibrated',settings.calibrated],['authorized',settings.authorized]]) {
      if(!img) continue;const width=Math.min(settings.sigHeight*img.width/img.height,w-2*settings.side),pos=page.labels[key];
      const x=pos ? settings.side+pos.x*availableW-width/2 : key==='calibrated'?settings.side+60:w-settings.side-60-width;
      const y=pos ? top+pos.y*height+settings.sigGap : h-settings.fallback-settings.sigHeight;
      doc.addImage(img.data,'PNG',Math.max(0,Math.min(x,w-width)),Math.max(0,Math.min(y,h-settings.sigHeight)),width,settings.sigHeight);
    }
  }
  return doc.output('blob');
}

async function generateCustomLetterhead() {
  const get=id=>document.getElementById(id), files=Array.from(get('customReports').files), plain=get('customPlain').checked;
  if (!files.length || (!plain && !get('customBackground').files.length)) { setLetterheadProgress('Select reports and a letterhead PDF, or choose plain PDF.',true); return; }
  if (files.length>50) { setLetterheadProgress('Upload up to 50 reports at a time.',true); return; }
  const number=(id,min,max)=>{const value=Number(get(id).value); if(get(id).value==='' || !Number.isFinite(value)||value<min||value>max) throw Error('Check the value for '+get(id).parentElement.textContent.trim()+'.'); return value;};
  get('customGenerate').disabled=true; get('customResults').replaceChildren();
  try {
    setLetterheadProgress('Preparing letterhead and reports…');
    const settings={plain,top:number('customTop',0,300),bottom:number('customBottom',0,300),side:number('customSide',0,150),sigHeight:number('customSigHeight',15,80),sigGap:number('customSigGap',-20,60),fallback:number('customFallback',20,250)};
    const opacity=number('customOpacity',5,35)/100;
    settings.background=plain?null:await customBackground(get('customBackground').files[0]);
    settings.watermark=await customImage(get('customWatermark').files[0],opacity,true);
    settings.calibrated=await customImage(get('customCalibrated').files[0],1,true);
    settings.authorized=await customImage(get('customAuthorized').files[0],1,true);
    const reports=[];
    for (const file of files) { setLetterheadProgress('Reading '+file.name+'…'); try { reports.push({name:file.name,pages:await customReportPages(file)}); } catch(e) {throw Error(file.name+': '+e.message);} }
    const results=get('customResults'), urls=[];
    function link(label,blob,name) {const a=document.createElement('a'); a.className='secondaryButton compactButton'; a.textContent=label; a.href=URL.createObjectURL(blob); a.download=name; results.appendChild(a); urls.push(a.href);}
    const hasSig=!!(settings.calibrated||settings.authorized), tag=plain?'Plain':'Letterhead';
    for (const signed of hasSig?[false,true]:[false]) {
      const suffix=signed?'Signed':'Unsigned';
      if (reports.length===1) link('Download '+suffix+' PDF',customPdf(reports,settings,signed),reports[0].name.replace(/\.[^.]+$/,'')+'_'+tag+'_'+suffix+'.pdf');
      else {
        const zip=new JSZip();
        for(let i=0;i<reports.length;i++){ const report=reports[i]; setLetterheadProgress('Generating '+suffix.toLowerCase()+' report '+(i+1)+' of '+reports.length+'…'); zip.file(String(i+1)+'_'+report.name.replace(/\.[^.]+$/,'')+'_'+tag+'_'+suffix+'.pdf',customPdf([report],settings,signed)); await new Promise(resolve=>setTimeout(resolve,0)); }
        link('Download '+suffix+' ZIP',await zip.generateAsync({type:'blob'}),'Batch_'+suffix+'.zip');
        link('Download '+suffix+' combined PDF',customPdf(reports,settings,signed),'Batch_'+suffix+'_All.pdf');
      }
    }
    setLetterheadProgress('PDFs ready. Review the output before sharing.');
  } catch(error) { setLetterheadProgress(error.message || 'Unable to generate PDFs.',true); }
  finally { get('customGenerate').disabled=false; }
}
