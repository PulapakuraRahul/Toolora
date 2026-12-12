import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'
export default function FileDrop({accept,multiple,onFiles,label}:{accept:string;multiple?:boolean;onFiles:(f:File[])=>void;label:string}){
 const r=useRef<HTMLInputElement>(null); const [over,setOver]=useState(false)
 const take=(l:FileList|null)=>{if(l?.length)onFiles(Array.from(l))}
 return <div onDragOver={e=>{e.preventDefault();setOver(true)}} onDragLeave={()=>setOver(false)} onDrop={e=>{e.preventDefault();setOver(false);take(e.dataTransfer.files)}}
  className={`flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed p-8 text-center transition ${over?'border-brand bg-brand/5':'border-slate-300 dark:border-white/20'}`}>
  <Upload className="text-brand" size={28}/><p className="text-sm font-medium">{label}</p><p className="text-xs text-slate-500">Files stay on your device.</p>
  <button type="button" className="btn-primary mt-1" onClick={()=>r.current?.click()}>Choose {multiple?'files':'file'}</button>
  <input ref={r} type="file" hidden accept={accept} multiple={multiple} onChange={e=>{take(e.target.files);e.target.value=''}} aria-label={label}/></div>}
