import { Share2, Link2, Check, MessageCircle } from 'lucide-react'
import { useState } from 'react'
export default function Share({name}:{name:string}){
 const [ok,setOk]=useState(false); const url=location.href; const text=`${name} on TOOLORA – free, private, no signup`
 const native=async()=>{try{if(navigator.share){await navigator.share({title:name,text,url});return}}catch{return}
  try{await navigator.clipboard.writeText(url);setOk(true);setTimeout(()=>setOk(false),1800)}catch{}}
 return <div className="mt-4 flex flex-wrap items-center gap-2 text-sm"><span className="text-slate-500">Useful? Share it:</span>
  <a className="btn-ghost !py-1.5" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(text+' '+url)}`}><MessageCircle size={14}/>WhatsApp</a>
  <a className="btn-ghost !py-1.5" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`}>X</a>
  <button className="btn-ghost !py-1.5" onClick={native}>{ok?<Check size={14}/>:typeof navigator.share==='function'?<Share2 size={14}/>:<Link2 size={14}/>}{ok?'Link copied':'Copy link'}</button></div>}
