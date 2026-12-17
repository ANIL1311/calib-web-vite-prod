'use client';
import {useEffect,useRef,useState} from 'react';
import {getContext,startPortal} from '../client/start';
import Dashboard from '../client/Dashboard';
import Login from '../client/Login';
export default function Portal(){
  const [context,setContext]=useState<any>(null);
  const [ready,setReady]=useState(false);
  const [error,setError]=useState('');
  const boot=useRef<Promise<void>|null>(null);
  useEffect(()=>{
    const abort=new AbortController();
    getContext(abort.signal).then(setContext).catch(e=>{if(!abort.signal.aborted)setError(e.message);});
    return ()=>abort.abort();
  },[]);
  useEffect(()=>{
    if(!context)return;
    boot.current ||= startPortal(context);
    boot.current.then(()=>setReady(true)).catch(e=>setError(e.message));
  },[context]);
  if(error)return <div role="alert">{error} <button onClick={()=>location.reload()}>Retry</button></div>;
  if(!context)return <p>Loading the portal…</p>;
  return <><link rel="stylesheet" href="/assets/base.css"/>
    <link rel="stylesheet" href={context.signedIn?'/assets/dashboard.css?v=module-metrics-20261217':'/assets/login.css'}/>
    <div style={{display:'contents'}} inert={!ready}>
      {context.signedIn?<Dashboard context={context}/>:<Login context={context}/>}
    </div></>;
}
