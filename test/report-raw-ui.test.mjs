import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {jsPDF} from 'jspdf';
import {applyPlugin} from 'jspdf-autotable';
applyPlugin(jsPDF);

test('raw data form maps master records and calculates dates and readings',()=>{
 const source=readFileSync(new URL('../public/assets/dashboard.js',import.meta.url),'utf8');
 const start=source.indexOf('    const reportMasterLists =');
 const end=source.indexOf('    function openModule(name, code)',start);
 assert.ok(start>=0 && end>start);
 let html='', rows=[];const elements={};
 const context=vm.createContext({
  PAGE_SIZE:10, setContent:value=>{html=value;},window:{jspdf:{jsPDF}},
  escapeHtml:value=>String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),
  document:{querySelectorAll:selector=>selector==='#raw_readings tr'?rows:[],getElementById:id=>elements[id]}, formValue:id=>String(elements[id]?.value || '').trim(), console
 });
 vm.runInContext(source.slice(start,end),context);
 vm.runInContext(`reportRawWorkspace={srfs:[{row:2,srfNo:'O/55',customerName:'Client',customerAddress:'Address',devices:[{reportDeviceId:'d1',nomenclature:'Pressure Gauge',serviceAt:'Onsite',quantity:2}]}],records:[],masters:{duc:[{values:['Pressure Gauge','WI-17','CODE','METHOD','25±3 °C','55±20 % RH']}],standard:[{id:2,values:['Calibrator','Maker','Serial','Range','Trace','2027-01-01','ID','MECH']}],resolution:[{values:['bar','0.001']}]}};openReportRaw(0);`,context);
 assert.match(html,/BLR \/ O \//);assert.match(html,/WI-17/);assert.match(html,/METHOD/);assert.match(html,/25±3 °C/);assert.match(html,/55±20 % RH/);
 assert.match(html,/Raw data PDF Preview/);assert.match(html,/value="Good"/);assert.match(html,/value="bar"/);assert.match(html,/Calibrator · Maker · Serial · #2/);
 assert.doesNotMatch(html,/<th>Code ID<\/th>|<th>Dev-Cat<\/th>/);
 assert.equal(vm.runInContext("reportValidityDisplay('2027-09-03')",context),'03/09/2027');
 assert.equal(vm.runInContext("reportValidityDisplay('--')",context),'--');
 assert.equal(vm.runInContext("reportValidityIso('29/02/2024')",context),'2024-02-29');
 assert.equal(vm.runInContext("reportValidityIso('31/02/2027')",context),'');
 assert.equal(vm.runInContext("reportDueDate('2026-03-16')",context),'2027-03-15');
 assert.equal(vm.runInContext("reportDisplayDate(reportDueDate('2026-03-16'))",context),'15/03/2027');
 assert.equal(vm.runInContext("reportDueDate('2024-02-29')",context),'2025-02-27');
 assert.equal(vm.runInContext('reportRawEntries().length',context),2);
 elements.raw_dateCalibration={value:'2026-03-16'};elements.raw_dueDate={value:''};
 elements.raw_unitName={value:'bar'};elements.raw_readingUnit={textContent:''};
 elements.raw_standardSearch={value:'Calibrator · Maker · Serial · #2'};
 for(let i=0;i<8;i++)elements['raw_standard_'+i]={value:'',dataset:{},style:{},scrollHeight:64};
 vm.runInContext('updateReportDueDate();updateReportReadingUnit();selectReportStandard()',context);
 assert.equal(elements.raw_dueDate.value,'15/03/2027');assert.equal(elements.raw_readingUnit.textContent,'bar');
 assert.equal(elements.raw_standard_0.value,'Calibrator');assert.equal(elements.raw_standard_2.value,'Serial');assert.equal(elements.raw_standard_5.value,'01/01/2027');
 elements.raw_unitName.value='PSI';vm.runInContext('updateReportReadingUnit()',context);assert.equal(elements.raw_readingUnit.textContent,'PSI');
 const cells={mean:{textContent:''},error:{textContent:''}};
 rows=[{querySelectorAll:()=>['2','2.031','2.032','2.029'].map(value=>({value})),querySelector:selector=>selector==='[data-mean]'?cells.mean:cells.error}];
 vm.runInContext('updateReportReadings()',context);
 assert.equal(cells.mean.textContent,'2.030667');assert.equal(cells.error.textContent,'-0.030667');
 elements.raw_unitName.value='bar';vm.runInContext('updateReportReadingUnit()',context);
 assert.equal(cells.mean.textContent,'2.031');assert.equal(cells.error.textContent,'-0.031');
 vm.runInContext("reportRawWorkspace.masters.resolution.push({values:['whole','1']})",context);
 elements.raw_unitName.value='whole';vm.runInContext('updateReportReadingUnit()',context);
 assert.equal(cells.mean.textContent,'2');assert.equal(cells.error.textContent,'0');
 assert.match(html,/Deviation \(Pi − Ps\)/);assert.match(html,/reportStandardGrid/);
 const result=vm.runInContext(`reportMeasurement({pi:'2',m1:'2.031',m2:'2.032',m3:'2.029'}, {...reportCalcDefaults,standardUncertainty:'0.005304',standardAccuracy:'0.0204',scope:'0.04896'},'0.25')`,context);
 assert.ok(Math.abs(result.repeat-.003)<1e-12);assert.ok(Math.abs(result.hysteresis-.003)<1e-12);
 assert.ok(Math.abs(result.expanded-0.14638)<0.00001);assert.equal(result.reported,result.expanded);
 const scopeLimited=vm.runInContext(`reportMeasurement({pi:'2',m1:'2.031',m2:'2.032',m3:'2.029'}, {...reportCalcDefaults,standardUncertainty:'0.005304',standardAccuracy:'0.0204',scope:'0.2'},'0.25')`,context);
 assert.equal(scopeLimited.reported,.2);
 const missing=vm.runInContext(`reportMeasurement({pi:'2',m1:'2.031',m2:'2.032',m3:'2.029'}, reportCalcDefaults,'0.25')`,context);
 assert.equal(missing.expanded,null);assert.equal(missing.reported,null);
 const noScope=vm.runInContext(`reportMeasurement({pi:'2',m1:'2.031',m2:'2.032',m3:'2.029'}, {...reportCalcDefaults,standardUncertainty:'0.005304',standardAccuracy:'0.0204'},'0.25')`,context);
 assert.ok(noScope.expanded>0);assert.equal(noScope.reported,null);
 assert.equal(vm.runInContext(`reportHasReadings({data:{readings:[{pi:'',m1:'',m2:'',m3:''}]}})`,context),false);
 assert.equal(vm.runInContext(`reportHasReadings({data:{readings:[{pi:'0',m1:'0',m2:'0',m3:'0'}]}})`,context),true);
 vm.runInContext('renderReportRawList()',context);
 assert.match(html,/disabled title="Available for pressure gauges with at least one complete saved raw reading"[^>]*>Certificate/);
 vm.runInContext(`reportRawWorkspace.records=[{srfRow:2,deviceId:'d1',unit:1,revision:1,data:{resolution:'0.25',unitName:'bar',methodCode:'LAB/7.8/FF/MP-01',standard:['Calibrator','Maker','Serial','Range','Trace','2027-09-03'],readings:[{pi:'2',m1:'2.031',m2:'2.032',m3:'2.029'}]}}];reportRawWorkspace.calculations=[];renderReportRawList();`,context);
 assert.match(html,/onclick="openReportCalculation\(0,'certificate'\)"/);
 vm.runInContext(`openReportCalculation(0,'certificate')`,context);
 assert.match(html,/Repeatability \(max\)/);assert.match(html,/Hysteresis \(max\)/);assert.match(html,/Expanded uncertainty \(±\)/);assert.match(html,/Edit expanded uncertainty for reading 1/);
 assert.match(html,/PDF Preview/);
 assert.match(html,/id="reportCertificateDownload"[^>]*disabled/);
 const tableCalls=[],textCalls=[],originalAutoTable=jsPDF.API.autoTable;let pdf;
 function RecordingPDF(options){const instance=new jsPDF(options),originalText=instance.text;instance.text=function(...args){textCalls.push(args[0]);return originalText.apply(this,args);};return instance;}
 try{context.window.jspdf.jsPDF=RecordingPDF;jsPDF.API.autoTable=function(options){tableCalls.push(options);return originalAutoTable.call(this,options);};pdf=vm.runInContext(`createReportCertificatePdf(reportCalculationSelection,{ulr:'ULR-1',issueDate:'2026-03-18'})`,context);}finally{jsPDF.API.autoTable=originalAutoTable;context.window.jspdf.jsPDF=jsPDF;}
 assert.ok(pdf.output('arraybuffer').byteLength>1000);assert.ok(pdf.internal.getNumberOfPages()>=1);
 assert.ok(textCalls.includes('CERTIFICATE OF CALIBRATION'));
 const wiTable=tableCalls.find(call=>call.body?.[0]?.[0]==='Calibration WI no:');assert.equal(wiTable.body[0].length,5);assert.equal(wiTable.body[0][2],'LAB/7.8/FF/MP-01');assert.equal(wiTable.columnStyles[2].halign,'center');
 const standardTable=tableCalls.find(call=>call.head?.[0]?.[0]==='Nomenclature');assert.equal(standardTable.body[0][5],'03/09/2027');assert.equal(standardTable.styles.halign,'center');assert.ok(standardTable.styles.lineWidth>0);
 const environmentTable=tableCalls.find(call=>call.body?.[0]?.[0]==='Environmental Condition:');assert.equal(environmentTable.styles.halign,'center');assert.ok(environmentTable.styles.lineWidth>0);assert.equal(environmentTable.body[0][1],'Temperature:');assert.equal(environmentTable.columnStyles[1].fontStyle,'bold');assert.equal(environmentTable.columnStyles[3].fontStyle,'bold');assert.equal(environmentTable.columnStyles[1].cellWidth,environmentTable.columnStyles[3].cellWidth);assert.equal(environmentTable.columnStyles[2].cellWidth,environmentTable.columnStyles[4].cellWidth);
 const resultTable=tableCalls.find(call=>call.head?.[0]?.[0]?.content==='Sl.No');assert.equal(resultTable.theme,'grid');assert.ok(resultTable.styles.lineWidth>0);assert.ok(resultTable.headStyles.lineWidth>0);
 const resultInfo=tableCalls.find(call=>call.body?.[0]?.[0]==='Calibration Results:');assert.equal(resultInfo.styles.lineWidth,0);
 const parameterTable=tableCalls.find(call=>call.body?.[0]?.[0]==='Parameter:');assert.equal(parameterTable.theme,'grid');assert.ok(parameterTable.styles.lineWidth>0);
 vm.runInContext(`openReportCalculation(0,'uncertainty')`,context);
 assert.match(html,/Uncertainty of STD/);assert.match(html,/Scope of accreditation/);assert.match(html,/Effective degrees of freedom/);assert.match(html,/Edit uncertainty reading 1/);
 assert.match(html,/Use master values/);assert.match(html,/Edit Uncertainty of standard for all readings/);assert.match(html,/Uncertainty PDF Preview/);
 const rawPdf=vm.runInContext(`createReportRawPdf(reportCalculationSelection.entry,{...reportCalculationSelection.raw.data,dateCalibration:'2026-03-16',dueDate:'2027-03-15',temperatureStart:'25.3',temperatureEnd:'25.1',readings:[{pi:'2',m1:'2.031',m2:'2.032',m3:'2.029'}]})`,context);assert.ok(rawPdf.output('arraybuffer').byteLength>1000);
 const uncertaintyPdf=vm.runInContext('createReportUncertaintyPdf(reportCalculationSelection)',context);assert.ok(uncertaintyPdf.output('arraybuffer').byteLength>1000);assert.equal(uncertaintyPdf.internal.getNumberOfPages(),4);
 if(process.env.REPORT_PDF_TEST_OUTPUT){writeFileSync('/private/tmp/raw-layout.pdf',Buffer.from(rawPdf.output('arraybuffer')));writeFileSync('/private/tmp/uncertainty-layout.pdf',Buffer.from(uncertaintyPdf.output('arraybuffer')));}
 assert.equal((html.match(/id="reportCalc_0_piOverride"/g) || []).length,1);
 elements.reportCommon_standardUncertainty={value:'0.005304'};elements.reportCommon_standardAccuracy={value:'0.0204'};elements.reportCommon_scope={value:'0.04896'};elements.reportCommonMessage={textContent:''};
 vm.runInContext('applyReportCommonValues()',context);
 assert.match(elements.reportCommonMessage.textContent,/Applied to all readings/);
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].standardUncertainty',context),'0.005304');
 assert.ok(vm.runInContext('reportMeasurement(reportCalculationSelection.raw.data.readings[0],reportCalculationSelection.points[0],reportCalculationSelection.raw.data.resolution).reported',context)>0);
 vm.runInContext(`reportRawWorkspace.calculations=[{srfRow:2,deviceId:'d1',unit:1,revision:1,data:{rawRevision:1,points:reportCalculationSelection.points}}]`,context);
 elements.rc_0_certificateUncertainty={textContent:''};vm.runInContext(`openReportCalculation(0,'certificate')`,context);
 assert.equal(elements.rc_0_certificateUncertainty.textContent,'0.146');
 const overridden=vm.runInContext(`reportMeasurement({pi:'2',m1:'2.031',m2:'2.032',m3:'2.029'}, {...reportCalcDefaults,piOverride:'3',m1Override:'4',standardUncertainty:'0.005304',standardAccuracy:'0.0204',scope:'0.2',uncertaintyOverride:'0.3'},'0.25')`,context);
 assert.equal(overridden.pi,3);assert.equal(overridden.m1,4);assert.equal(overridden.certificateUncertainty,0.3);
 vm.runInContext(`reportRawWorkspace.calculations=[];reportRawWorkspace.masters.standard[0].values=['Calibrator','Maker','Serial','Range','Trace','2027-01-01','ID','MECH','0.005304','0.0204','0.04896','bar'];reportRawWorkspace.records[0].data.standard=reportRawWorkspace.masters.standard[0].values.slice(0,8);openReportCalculation(0,'uncertainty')`,context);
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].standardUncertainty',context),'0.005304');
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].standardAccuracy',context),'0.0204');
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].scope',context),'0.04896');
 assert.ok(vm.runInContext('reportMeasurement(reportCalculationSelection.raw.data.readings[0],reportCalculationSelection.points[0],reportCalculationSelection.raw.data.resolution).reported',context)>0);
 assert.match(html,/Source: Standard Instrument Used/);assert.match(html,/Serial: Serial/);assert.match(html,/Traceable: Trace/);assert.match(html,/From standard instrument master/);
 vm.runInContext(`reportRawWorkspace.calculations=[{srfRow:2,deviceId:'d1',unit:1,revision:1,data:{rawRevision:1,points:[{standardUncertainty:'0.9',standardAccuracy:'0.8',scope:'0.7',manualFields:['standardUncertainty']}]}}];openReportCalculation(0,'uncertainty')`,context);
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].standardUncertainty',context),'0.9');
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].standardAccuracy',context),'0.0204');
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].scope',context),'0.04896');
 vm.runInContext(`markReportRowManual(0,'standardAccuracy','0.123');reportCalculationSelection.points[0].standardAccuracy='0.123'`,context);
 assert.equal(vm.runInContext("reportCalculationSelection.points[0].manualFields.includes('standardAccuracy')",context),true);
 vm.runInContext(`reportRawWorkspace.calculations[0].data.points=reportCalculationSelection.points;openReportCalculation(0,'uncertainty')`,context);
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].standardAccuracy',context),'0.123');
 vm.runInContext(`markReportRowManual(0,'standardAccuracy','0.0204')`,context);
 assert.equal(vm.runInContext("reportCalculationSelection.points[0].manualFields.includes('standardAccuracy')",context),false);
 vm.runInContext(`reportRawWorkspace.masters.standard[0].values[8]='';reportRawWorkspace.calculations[0].data.points=[{standardUncertainty:'0.9',standardAccuracy:'0.8',scope:'0.7'}];openReportCalculation(0,'uncertainty')`,context);
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].standardUncertainty',context),'0.9');assert.equal(vm.runInContext('reportCalculationSelection.points[0].scope',context),'0.04896');assert.match(html,/Missing from master: standard uncertainty/);
 vm.runInContext(`reportRawWorkspace.calculations=[];reportRawWorkspace.records[0].data.unitName='PSI';openReportCalculation(0,'uncertainty')`,context);
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].scope',context),'');assert.match(html,/unit must match/);
 vm.runInContext(`reportRawWorkspace.records[0].data.unitName='bar';reportRawWorkspace.masters.standard.push({...reportRawWorkspace.masters.standard[0],id:99});openReportCalculation(0,'uncertainty')`,context);
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].scope',context),'');assert.match(html,/does not uniquely match/);
 elements.reportMasterField_0={focus(){}};
 vm.runInContext(`reportMasterKind='standard';reportMasterUnits=['bar'];reportMasterRecords=[{id:2,values:['Calibrator','Maker','Serial','Range','Trace','2027-01-01','ID','MECH','0.005304','0.0204','0.04896','bar']}];renderReportMasterData()`,context);
 assert.match(html,/01\/01\/2027/);assert.match(html,/Uncertainty of Std \(expanded, k=2\)/);assert.match(html,/Accuracy of Standard \(absolute\)/);assert.match(html,/Scope of Accreditation \(absolute\)/);
 assert.ok(html.indexOf('Uncertainty of Std')<html.indexOf('<th>Range</th>'));
 vm.runInContext('editReportMasterData(2)',context);
 assert.match(html,/value="01\/01\/2027"/);assert.match(html,/Uncertainty calculation values/);assert.match(html,/id="reportMasterField_8"/);assert.match(html,/id="reportMasterField_9"/);assert.match(html,/id="reportMasterField_10"/);assert.match(html,/id="reportMasterField_11"/);
 vm.runInContext(`reportRawWorkspace.masters.standard=[{id:2,values:['Calibrator','Maker','Serial','Range','Trace','2027-01-01','ID','MECH','0.005304','0.0204','0.04896','bar']}];reportRawWorkspace.masters.uncertainty=[{id:1,device:'Pressure Gauge',unit:'bar',standardCode:'',points:[{pi:'2',standardUncertainty:'0.01',standardCoverage:'2',scope:'0.1',m1:'999'}]},{id:2,device:'Pressure Gauge',unit:'bar',standardCode:'ID',points:[{pi:'2.00',standardUncertainty:'0.02',standardCoverage:'2',scope:'0.2',m1:'999'}]}];reportRawWorkspace.records[0].data.standard=reportRawWorkspace.masters.standard[0].values.slice(0,8);reportRawWorkspace.records[0].data.nomenclature='Pressure Gauge';reportRawWorkspace.calculations=[];openReportCalculation(0,'uncertainty')`,context);
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].standardUncertainty',context),'0.02');assert.equal(vm.runInContext('reportCalculationSelection.points[0].scope',context),'0.2');
 assert.equal(vm.runInContext('reportMeasurement(reportCalculationSelection.raw.data.readings[0],reportCalculationSelection.points[0],reportCalculationSelection.raw.data.resolution).m1',context),2.031);
 assert.match(html,/Device uncertainty master/);assert.match(html,/1 reading\(s\) matched/);
 vm.runInContext('captureUncertaintyMaster()',context);
 assert.equal(vm.runInContext('uncertaintyMasterDraft.points[0].pi',context),'2');
 assert.equal(vm.runInContext('uncertaintyMasterDraft.points[0].standardUncertainty',context),'0.02');
 assert.equal(vm.runInContext('uncertaintyMasterDraft.standardCode',context),'ID');
 vm.runInContext(`reportRawWorkspace.records[0].data.readings[0].pi='3';openReportCalculation(0,'uncertainty')`,context);
 assert.equal(vm.runInContext('reportCalculationSelection.points[0].scope',context),'0.04896');
 vm.runInContext(`uncertaintyMasters=[];uncertaintyMasterUnits=['bar'];uncertaintyMasterDevices=['Pressure Gauge'];editUncertaintyMaster(0)`,context);
 assert.match(html,/Add uncertainty master/);assert.match(html,/DUC reading Pi/);assert.match(html,/Uncertainty of standard/);assert.match(html,/Accreditation scope/);
});

test('certificate download saves the exact rendered preview with a safe SRF and ULR filename',async()=>{
 const source=readFileSync(new URL('../public/assets/dashboard.js',import.meta.url),'utf8');
 const start=source.indexOf('    const reportMasterLists ='),end=source.indexOf('    function openModule(name, code)',start);
 const saves=[],canvases=[],fields={raw_ulr:'CC/3824 26',raw_issueDate:'2026-03-18'};
 const preview={hidden:true,scrollIntoView(){}},host={isConnected:true,textContent:'',innerHTML:'',appendChild(canvas){canvases.push(canvas);}},button={disabled:false},nameLabel={textContent:''};
 const elements={reportCertificatePreview:preview,reportCertificatePages:host,reportCertificateDownload:button,reportCertificateDownloadName:nameLabel};
 const doc={output:()=>new Uint8Array([37,80,68,70]).buffer,save:name=>saves.push(name)};
 const pdf={numPages:1,async getPage(){return {getViewport:()=>({width:200,height:300}),render:()=>({promise:Promise.resolve()}),cleanup(){}};},async destroy(){}};
 const context=vm.createContext({document:{getElementById:id=>elements[id],createElement:()=>({setAttribute(){},getContext(){return {};}})},formValue:id=>fields[id] || '',loadInvoicePdfRenderer:async()=>({getDocument:()=>({promise:Promise.resolve(pdf)})}),mockDoc:doc});
 vm.runInContext(source.slice(start,end),context);
 vm.runInContext(`reportCalculationSelection={mode:'certificate',entry:{srf:{srfNo:'O/55'}}};updateReportCalculations=()=>{};createReportCertificatePdf=()=>mockDoc;`,context);
 assert.equal(vm.runInContext("reportCertificatePdfFileName('O/55','')",context),'O-55_NO-ULR.pdf');
 await vm.runInContext('showReportCertificatePdfPreview()',context);
 assert.equal(preview.hidden,false);assert.equal(button.disabled,false);assert.equal(canvases.length,1);
 assert.equal(nameLabel.textContent,'File name: O-55_CC-3824-26.pdf');
 fields.raw_ulr='CHANGED';vm.runInContext('downloadReportCertificatePdf()',context);
 assert.deepEqual(saves,['O-55_CC-3824-26.pdf']);
 vm.runInContext('closeReportCertificatePreview();downloadReportCertificatePdf()',context);
 assert.equal(preview.hidden,true);assert.equal(saves.length,1);
});


test('raw and uncertainty PDF preview download the displayed snapshot',async()=>{
 const source=readFileSync(new URL('../public/assets/dashboard.js',import.meta.url),'utf8');
 const start=source.indexOf('    const reportMasterLists ='),end=source.indexOf('    function openModule(name, code)',start);
 const saves=[],created=[],canvases=[],preview={hidden:true,scrollIntoView(){}},host={isConnected:true,textContent:'',innerHTML:'',appendChild(canvas){canvases.push(canvas);}},button={disabled:false},name={textContent:''};
 const elements={reportWorkingPreview:preview,reportWorkingPages:host,reportWorkingDownload:button,reportWorkingDownloadName:name};
 const doc={output:()=>new Uint8Array([37,80,68,70]).buffer,save:fileName=>saves.push(fileName)};
 const pdf={numPages:1,async getPage(){return {getViewport:()=>({width:200,height:300}),render:()=>({promise:Promise.resolve()}),cleanup(){}};},async destroy(){}};
 const context=vm.createContext({document:{getElementById:id=>elements[id],createElement:()=>({setAttribute(){},getContext(){return {};}})},loadInvoicePdfRenderer:async()=>({getDocument:()=>({promise:Promise.resolve(pdf)})}),mockDoc:doc,created});
 vm.runInContext(source.slice(start,end),context);
 vm.runInContext(`reportRawSelection={srf:{srfNo:'O/55'},device:{serialNo:'S/2'},unit:2};reportCalculationSelection={mode:'uncertainty',entry:reportRawSelection};currentReportRawData=()=>({remarks:'unsaved edit'});createReportRawPdf=(entry,data)=>{created.push(data.remarks);return mockDoc};createReportUncertaintyPdf=()=>mockDoc;updateReportCalculations=()=>created.push('updated');`,context);
 await vm.runInContext("showReportWorkingPdfPreview('raw')",context);
 assert.equal(preview.hidden,false);assert.equal(button.disabled,false);assert.equal(canvases.length,1);assert.deepEqual(created,['unsaved edit']);
 assert.equal(name.textContent,'File name: O-55_S-2_unit-2_raw.pdf');vm.runInContext('downloadReportWorkingPdf()',context);assert.deepEqual(saves,['O-55_S-2_unit-2_raw.pdf']);
 await vm.runInContext("showReportWorkingPdfPreview('uncertainty')",context);assert.equal(created.at(-1),'updated');assert.equal(name.textContent,'File name: O-55_S-2_unit-2_uncertainty.pdf');
 vm.runInContext('downloadReportWorkingPdf();closeReportWorkingPreview();downloadReportWorkingPdf()',context);assert.equal(preview.hidden,true);assert.deepEqual(saves,['O-55_S-2_unit-2_raw.pdf','O-55_S-2_unit-2_uncertainty.pdf']);
});


test('raw reading deletion asks for consent, renumbers rows, and protects the last reading',async()=>{
 const source=readFileSync(new URL('../public/assets/dashboard.js',import.meta.url),'utf8');
 const start=source.indexOf('    const reportMasterLists ='),end=source.indexOf('    function openModule(name, code)',start);
 let consent=false, prompts=0,updates=0;
 const list=[];const body={isConnected:true,querySelectorAll:()=>list,contains:row=>list.includes(row)};
 function makeRow(index){
  const number={textContent:String(index)},inputs=['pi','m1','m2','m3'].map(key=>({dataset:{reading:key},setAttribute(name,value){this[name]=value;}}));
  const button={disabled:false,closest:()=>row,setAttribute(name,value){this[name]=value;}};
  const row={button,number,inputs,querySelector:selector=>selector==='[data-reading-number]'?number:button,querySelectorAll:()=>inputs,remove(){list.splice(list.indexOf(row),1);}};return row;
 }
 list.push(makeRow(1),makeRow(2),makeRow(3));
 const context=vm.createContext({document:{getElementById:id=>id==='raw_readings'?body:null},confirmAction:async()=>{prompts++;return consent;},escapeHtml:String});
 vm.runInContext(source.slice(start,end),context);vm.runInContext('updateReportReadings=()=>{updates++}',Object.assign(context,{updates:0}));
 vm.runInContext('updateReportReadingActions()',context);assert.equal(list[0].button.disabled,false);
 context.target=list[1].button;await vm.runInContext('deleteReportReading(target)',context);assert.equal(prompts,1);assert.equal(list.length,3);
 consent=true;await vm.runInContext('deleteReportReading(target)',context);assert.equal(list.length,2);assert.equal(list[1].number.textContent,'2');assert.equal(list[1].inputs[0]['aria-label'],'Reading 2 pi');assert.equal(context.updates,1);
 context.target=list[0].button;await vm.runInContext('deleteReportReading(target)',context);assert.equal(list.length,1);assert.equal(list[0].button.disabled,true);
 context.target=list[0].button;await vm.runInContext('deleteReportReading(target)',context);assert.equal(list.length,1);assert.equal(prompts,3);
});
