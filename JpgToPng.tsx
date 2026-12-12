import { useRef, useState } from 'react'
import FileDrop from '../components/FileDrop'; import { DownloadBtn, ResetBtn } from '../components/bits'; import { loadImg, toBlob, base, kb, useUrlStore } from './lib'
export default function JpgToPng(){
 const urls=useUrlStore(); const tok=useRef(0)
 const [r,setR]=useState<{url:string;name:string;size:number}[]>([]); const [err,setErr]=useState('')
 const run=async(fs:File[])=>{const t=++tok.current;urls.releaseAll();setR([]);setErr('');const o=[],bad=[]
  for(const f of fs){try{const b=await toBlob(await loadImg(f),'image/png');if(t!==tok.current)return;o.push({url:urls.make(b),name:base(f.name)+'.png',size:b.size})}catch{bad.push(f.name)}}
  if(t!==tok.current)return;setR(o);if(bad.length)setErr(`Could not read: ${bad.join(', ')}. Choose JPG or other image files.`)}
 const reset=()=>{tok.current++;urls.releaseAll();setR([]);setErr('')}
 if(!r.length)return <div><FileDrop accept="image/jpeg,image/*" multiple label="Drop JPG images here" onFiles={run}/>{err&&<p role="alert" className="mt-3 text-sm text-rose-600">{err}</p>}</div>
 return <div><ul className="space-y-2">{r.map(x=><li key={x.url} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 text-sm dark:bg-white/5"><span className="truncate">{x.name} · {kb(x.size)}</span><DownloadBtn href={x.url} name={x.name}/></li>)}</ul>{err&&<p role="alert" className="mt-3 text-sm text-rose-600">{err}</p>}<div className="mt-4"><ResetBtn onClick={reset}/></div></div>}
