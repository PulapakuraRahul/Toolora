import { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import { ArrowUp, ArrowDown, X, Loader2 } from 'lucide-react'
import FileDrop from '../components/FileDrop'; import { DownloadBtn, ResetBtn } from '../components/bits'; import { kb, useUrlStore } from './lib'
function Builder({mode}:{mode:'merge'|'images'}){
 const urls=useUrlStore(); const [fs,setFs]=useState<File[]>([]); const [out,setOut]=useState('');
 const clearOut=()=>{urls.releaseAll();setOut('')}; const [busy,setBusy]=useState(false); const [err,setErr]=useState('')
 const mv=(i:number,d:number)=>setFs(a=>{const n=[...a];[n[i],n[i+d]]=[n[i+d],n[i]];return n})
 const run=async()=>{setBusy(true);setErr('');clearOut()
  try{const doc=await PDFDocument.create()
   for(const f of fs){const buf=await f.arrayBuffer()
    if(mode==='merge'){const s=await PDFDocument.load(buf);(await doc.copyPages(s,s.getPageIndices())).forEach(p=>doc.addPage(p))}
    else{let im;if(f.type==='image/png')im=await doc.embedPng(buf);else if(f.type==='image/jpeg')im=await doc.embedJpg(buf);else throw new Error(`${f.name}: only JPG and PNG are supported.`)
     const p=doc.addPage([im.width,im.height]);p.drawImage(im,{x:0,y:0,width:im.width,height:im.height})}}
   setOut(urls.make(new Blob([(await doc.save()) as BlobPart],{type:'application/pdf'})))}
  catch(e){setErr(mode==='merge'?`Could not merge. A file may be encrypted or damaged. ${(e as Error).message}`:(e as Error).message)}setBusy(false)}
 return <div><FileDrop accept={mode==='merge'?'application/pdf':'image/jpeg,image/png'} multiple label={mode==='merge'?'Drop PDFs here':'Drop JPG or PNG images here'} onFiles={a=>{setFs(x=>[...x,...a]);clearOut()}}/>
 {fs.length>0&&<ul className="mt-4 space-y-2">{fs.map((f,i)=><li key={f.name+i} className="flex items-center gap-2 rounded-xl bg-slate-50 p-2 pl-3 text-sm dark:bg-white/5"><span className="flex-1 truncate">{f.name} · {kb(f.size)}</span>
  <button className="btn-ghost !p-1.5" aria-label={`Move ${f.name} up`} disabled={!i} onClick={()=>{mv(i,-1);clearOut()}}><ArrowUp size={14}/></button><button className="btn-ghost !p-1.5" aria-label={`Move ${f.name} down`} disabled={i===fs.length-1} onClick={()=>{mv(i,1);clearOut()}}><ArrowDown size={14}/></button>
  <button className="btn-ghost !p-1.5" aria-label={`Remove ${f.name}`} onClick={()=>{setFs(a=>a.filter((_,j)=>j!==i));clearOut()}}><X size={14}/></button></li>)}</ul>}
 {err&&<p role="alert" className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
 <div className="mt-4 flex flex-wrap gap-2"><button className="btn-primary" disabled={busy||(mode==='merge'?fs.length<2:!fs.length)} onClick={run}>{busy&&<Loader2 className="animate-spin" size={16}/>}{mode==='merge'?'Merge PDFs':'Create PDF'}</button>{out&&<DownloadBtn href={out} name={mode==='merge'?'merged.pdf':'images.pdf'}/>}<ResetBtn onClick={()=>{setFs([]);clearOut();setErr('')}}/></div>
 {mode==='merge'&&fs.length===1&&<p className="mt-2 text-xs text-slate-500">Add at least one more PDF.</p>}</div>}
export const PdfMerger=()=><Builder mode="merge"/>; export const ImagesToPdf=()=><Builder mode="images"/>
