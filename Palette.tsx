import { useEffect, useRef, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { tools, catName } from '../data/tools'
export default function Palette(){
 const [open,setOpen]=useState(false); const [q,setQ]=useState(''); const [i,setI]=useState(0); const nav=useNavigate(); const ref=useRef<HTMLInputElement>(null); const from=useRef<HTMLElement|null>(null)
 const show=()=>{from.current=document.activeElement as HTMLElement;setOpen(true)}
 const close=()=>{setOpen(false);setTimeout(()=>from.current?.focus(),0)}
 useEffect(()=>{const f=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open?close():show()}else if(e.key==='Escape'&&open)close()}
  addEventListener('keydown',f);addEventListener('open-palette',show);return()=>{removeEventListener('keydown',f);removeEventListener('open-palette',show)}})
 useEffect(()=>{if(open){setQ('');setI(0);setTimeout(()=>ref.current?.focus(),0)}},[open])
 const hits=useMemo(()=>tools.filter(t=>!q||(t.name+' '+t.description).toLowerCase().includes(q.toLowerCase())).slice(0,8),[q])
 const go=(s:string)=>{setOpen(false);nav(`/tools/${s}`)}
 if(!open)return null
 return <div className="fixed inset-0 z-50 flex items-start justify-center bg-navy/40 p-4 pt-[15vh] backdrop-blur-sm" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}>
  <div role="dialog" aria-modal="true" aria-label="Search tools" className="card w-full max-w-lg overflow-hidden shadow-2xl">
   <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-white/10"><Search size={16} className="text-slate-400" aria-hidden="true"/>
    <input ref={ref} role="combobox" aria-label="Jump to a tool" aria-expanded="true" aria-controls="pal-list" aria-autocomplete="list" aria-activedescendant={hits[i]?`pal-${i}`:undefined} className="w-full bg-transparent py-4 text-sm outline-none" placeholder="Jump to a tool…" value={q} onChange={e=>{setQ(e.target.value);setI(0)}}
     onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();setI(x=>Math.min(x+1,hits.length-1))}else if(e.key==='ArrowUp'){e.preventDefault();setI(x=>Math.max(x-1,0))}else if(e.key==='Enter'&&hits[i])go(hits[i].slug);else if(e.key==='Tab')e.preventDefault()}}/></div>
   <ul id="pal-list" role="listbox" aria-label="Tools" className="max-h-80 overflow-auto p-1">{hits.map((h,n)=><li key={h.slug} id={`pal-${n}`} role="option" aria-selected={n===i} onMouseEnter={()=>setI(n)} onClick={()=>go(h.slug)} className={`flex cursor-pointer justify-between rounded-lg px-3 py-2.5 text-sm ${n===i?'bg-brand/10':''}`}><span>{h.name}</span><span className="text-xs text-slate-500">{h.implemented?catName(h.category):'Coming soon'}</span></li>)}
    {!hits.length&&<li role="presentation" className="px-3 py-6 text-center text-sm text-slate-500">No tools match “{q}”.</li>}</ul></div></div>}
