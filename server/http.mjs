import {transaction} from './store.mjs';
import {operations,pageContext} from './domain.mjs';

const publicMethods=new Set(['login','requestPasswordReset','setPasswordFromReset']);
const payroll=new Set(['getSalaryEmployees','savePayslipHistory','generateSalaryAuditWorkbook']);
const users=['Users','Employees'];
const accountMethods=new Set(['login','requestPasswordReset','setPasswordFromReset','logout','resumeSession','touchSession','getEmployees','addEmployee','updateEmployee','setEmployeeActiveStatus']);
const moduleTables={
  getExportSummaryData:['Quotations','SRF','Customers','Instrument Catalog','Invoices','Invoice'],
  getSRFs:['SRF','Instrument Catalog','Invoices','Invoice'],
  getQuotations:['Quotations','Instrument Catalog'],
  getDashboardMetrics:['Quotations','Invoices','Invoice'],
  getInvoiceList:['Invoices','Invoice'],
  getInvoiceWorkspace:['SRF','Quotations','Customers','Instrument Catalog','Invoices','Invoice','State code','State codes','StateCode'],
};
const cookie='calib_session';
function json(data,status=200,headers={}){
  return Response.json(data,{status,headers:{'Cache-Control':'no-store',...headers}});
}
export async function handle(request){
  const origin=request.headers.get('origin');
  if(origin && new URL(origin).host!==request.headers.get('host')) return json({error:'Origin mismatch'},403);
  if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'Expected JSON'},415);
  try{
    const {method,args}=await request.json();
    if(!Array.isArray(args)||typeof method!=='string')return json({error:'Invalid request'},400);
    const token=(request.headers.get('cookie')||'').split(/;\s*/).find(v=>v.startsWith(cookie+'='))?.slice(cookie.length+1) || '';
    if(method==='view'){
      const context=await transaction(token,()=>pageContext(token,String(args[0]||'')),{mainTables:users});
      return json(context);
    }
    if(!Object.hasOwn(operations,method))return json({error:'Unknown operation'},404);
    const fn=operations[method];
    if(!publicMethods.has(method)){
      const position=method==='getInvoiceSources'?1:fn.length-1;
      args[position]=token;
      if(!token)return json({success:false,message:'Please sign in again.'});
    }
    const result=await transaction(token,()=>fn(...args),{salary:payroll.has(method),mainTables:payroll.has(method)?users:accountMethods.has(method)?[...users,'UserPasswordReset']:moduleTables[method]?[...users,...moduleTables[method]]:undefined});
    const headers={};
    const suffix='; Path=/; HttpOnly; SameSite=Strict'+(new URL(request.url).protocol==='https:'?'; Secure':'');
    if(method==='login' && result.success)headers['Set-Cookie']=cookie+'='+result.sessionToken+suffix;
    if(method==='logout')headers['Set-Cookie']=cookie+'=; Max-Age=0'+suffix;
    if(result?.sessionToken)result.sessionToken='signed-in';
    return json(result,200,headers);
  } catch(error){console.error(error.message);return json({error:'Unable to complete portal request.'},500);}
}
