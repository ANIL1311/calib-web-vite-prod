import {mkdtemp, writeFile, readFile, rm, access} from 'node:fs/promises';
import {tmpdir, homedir} from 'node:os';
import {join} from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {transaction} from './store.mjs';
import {operations} from './domain.mjs';

const run = promisify(execFile);
async function officeBinary() {
  const candidates = [process.env.LIBREOFFICE_BIN, '/Applications/LibreOffice.app/Contents/MacOS/soffice', '/usr/bin/libreoffice', '/usr/bin/soffice', join(homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/native/libreoffice-headless/libreoffice/LibreOfficeDev.app/Contents/MacOS/soffice')].filter(Boolean);
  for (const file of candidates) { try { await access(file); return file; } catch {} }
  throw new Error('LibreOffice is required for report conversion. Install it or configure LIBREOFFICE_BIN.');
}
export async function convertCustomWorkbook(request) {
  const origin=request.headers.get('origin');
  if(origin && new URL(origin).host!==request.headers.get('host')) return Response.json({error:'Origin mismatch'}, {status:403});
  const token=(request.headers.get('cookie')||'').split(/;\s*/).find(v=>v.startsWith('calib_session='))?.slice('calib_session='.length) || '';
  if(!token) return Response.json({error:'Please sign in again.'},{status:401});
  let dir;
  try {
    const session=await transaction(token,()=>operations.resumeSession(token),{mainTables:['Users','Employees','UserPasswordReset']});
    if(!session?.success) return Response.json({error:'Please sign in again.'},{status:401});
    const size=Number(request.headers.get('content-length') || 0);
    if(size>20*1024*1024) return Response.json({error:'Workbook exceeds the 20 MB limit.'},{status:413});
    const data=Buffer.from(await request.arrayBuffer());
    if(data.length>20*1024*1024 || data.length<4 || data[0]!==0x50 || data[1]!==0x4b) return Response.json({error:'Upload a valid XLSX workbook up to 20 MB.'},{status:400});
    dir=await mkdtemp(join(tmpdir(),'calib-letterhead-'));
    const input=join(dir,'report.xlsx'), profile=join(dir,'profile');
    await writeFile(input,data,{mode:0o600});
    const binary=await officeBinary();
    await run(binary,[`-env:UserInstallation=file://${profile}`,'--headless','--convert-to','pdf:calc_pdf_Export','--outdir',dir,input],{timeout:90000,maxBuffer:1024*1024,env:{...process.env,HOME:dir,TMPDIR:dir,LC_ALL:'en_GB.UTF-8'}});
    const output=await readFile(join(dir,'report.pdf'));
    return new Response(output,{headers:{'Content-Type':'application/pdf','Cache-Control':'no-store'}});
  } catch(error) {
    console.error('Custom letterhead conversion:',error.message);
    return Response.json({error: error.message?.includes('LibreOffice is required') ? error.message : 'Unable to print this workbook. Check the file and try again.'},{status:500});
  } finally { if(dir) await rm(dir,{recursive:true,force:true}); }
}
