import { useEffect, useRef, useState } from 'react'
import FileDrop from '../components/FileDrop'; import { DownloadBtn, ResetBtn } from '../components/bits'; import { kb, loadImg, toBlob, base, useUrlStore } from './lib'
export default function ImageCompressor(){
 const urls=useUrlStore(); const outRef=useRef('')
 const [f,setF]=useState<File|null>(null); const [q,setQ]=useState(0.7); const [fmt,setFmt]=useState('image/jpeg'); const [out,setOut]=useState<{url:string;size:number}|null>(null)
 const [orig,setOrig]=useState(''); const [err,setErr]=useState(''); const [busy,setBusy]=useState(false)
 useEffect(()=>{if(!f){setOrig('');return};const u=URL.createObjectURL(f);setOrig(u);return()=>URL.revokeObjectURL(u)},[f])
 useEffect(()=>{if(!f)return;let live=true;setBusy(true);setErr('')
  loadImg(f).then(i=>toBlob(i,fmt,q,fmt==='image/jpeg'?'#fff':undefined)).then(b=>{if(!live)return;const u=urls.make(b);urls.release(outRef.current);outRef.current=u;setOut({url:u,size:b.size});setBusy(false)}).catch(e=>{if(live){setErr(e.message);setBusy(false)}});return()=>{live=false}},[f,q,fmt,urls])
 const reset=()=>{urls.releaseAll();outRef.current='';setOut(null);setF(null);setErr('')}
 if(!f)return <FileDrop accept="image/*" label="Drop an image here" onFiles={a=>setF(a[0])}/>
 const ext=fmt==='image/webp'?'webp':'jpg'; const saved=out?Math.round((1-out.size/f.size)*100):0
 return <div><div className="flex flex-wrap items-end gap-5 text-sm"><label className="min-w-48 flex-1">Quality: {Math.round(q*100)}%<input type="range" min={0.1} max={1} step={0.05} value={q} onChange={e=>setQ(+e.target.value)} className="mt-2 w-full"/></label>
  <label>Format<select className="input mt-1" value={fmt} onChange={e=>setFmt(e.target.value)}><option value="image/jpeg">JPG</option><option value="image/webp">WebP</option></select></label></div>
  {err&&<p role="alert" className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
  <div className="mt-5 grid gap-4 sm:grid-cols-2"><div><p className="text-xs text-slate-500">Original · {kb(f.size)}</p>{orig&&<img alt="Original" src={orig} className="mt-1 max-h-64 rounded-lg"/>}</div>
  <div aria-live="polite"><p className="text-xs text-slate-500">{busy?'Compressing…':out?`Compressed · ${kb(out.size)} (${saved>0?`${saved}% smaller`:'not smaller, try lower quality'})`:''}</p>{out&&<img alt="Compressed" src={out.url} className="mt-1 max-h-64 rounded-lg"/>}</div></div>
  <div className="mt-5 flex gap-2">{out&&<DownloadBtn href={out.url} name={`${base(f.name)}-compressed.${ext}`}/>}<ResetBtn onClick={reset}/></div></div>}
