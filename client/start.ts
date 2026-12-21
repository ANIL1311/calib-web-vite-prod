type Handler=(value:any)=>void;
async function call(method:string,args:unknown[],signal?:AbortSignal){
  const response=await fetch('/api/portal',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({method,args}),signal,cache:'no-store'});
  if(!response.ok)throw Error('Portal request failed ('+response.status+').');
  return response.json();
}
function runner(success?:Handler,failure?:Handler):any {
  return new Proxy({}, {get(_,name:string){
    if(name==='withSuccessHandler')return (fn:Handler)=>runner(fn,failure);
    if(name==='withFailureHandler')return (fn:Handler)=>runner(success,fn);
    return (...args:unknown[])=>call(name,args).then(success).catch(failure||console.error);
  }});
}
function loadScript(src:string){
  return new Promise<void>((resolve,reject)=>{
    const tag=document.createElement('script');
    tag.src=src;tag.onload=()=>resolve();tag.onerror=()=>reject(Error('Unable to load '+src));
    document.head.append(tag);
  });
}
export function getContext(signal:AbortSignal){
  const resetToken=new URLSearchParams(location.search).get('resetToken') || '';
  return call('view',[resetToken],signal);
}
export async function startPortal(context:any){
  const page=context.signedIn?'dashboard':'login';
  Object.assign(window,{portalContext:context,portalRpc:runner()});
  document.body.className=page+'Page';
  if(context.signedIn){
    for(const src of ['/assets/qr.js','/vendor/xlsx.full.min.js','/vendor/jspdf.umd.min.js','/vendor/jspdf.plugin.autotable.min.js','/vendor/html2canvas.min.js','/vendor/jszip.min.js']){
      await loadScript(src);
    }
  }
  await loadScript('/assets/'+page+'.js?v=custom-letterhead-20261221');
  if(context.signedIn) await loadScript('/assets/custom-letterhead.js?v=20261221b');
}
