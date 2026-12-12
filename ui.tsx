import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Heart, Search, ArrowUpRight, Moon, Sun, Menu, X } from 'lucide-react'
import { useState, useMemo, useEffect } from 'react'
import { tools, catName, type Tool } from '../data/tools'
import { useFavs, useTheme } from '../hooks'
import { social } from '../data/site'
import { icons, catColor } from '../data/icons'


export function ToolCard({tool}:{tool:Tool}){
 const {favs,toggle}=useFavs(); const on=favs.includes(tool.slug)
 return <div className="card group relative p-5 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10">
  <button aria-label={on?`Remove ${tool.name} from favorites`:`Add ${tool.name} to favorites`} aria-pressed={on} onClick={()=>toggle(tool.slug)} className="absolute right-4 top-4 text-slate-400 hover:text-rose-500"><Heart size={18} className={on?'fill-rose-500 text-rose-500':''}/></button>
  {(()=>{const I=icons[tool.slug],c=catColor[tool.category];return <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition group-hover:scale-110" style={{background:c+'1f',color:c}}>{I&&<I size={22}/>}</div>})()}
  <h3 className="font-semibold"><Link to={`/tools/${tool.slug}`} className="after:absolute after:inset-0 after:content-[''] after:right-10">{tool.name}</Link></h3>
  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tool.description}</p>
  <div className="mt-4 flex items-center justify-between text-xs"><span className="rounded-full bg-slate-100 px-2.5 py-1 dark:bg-white/10">{catName(tool.category)}</span>
   {tool.implemented?<span className="inline-flex items-center gap-1 font-semibold text-brand">Open tool <ArrowUpRight size={14}/></span>:<span className="text-slate-500">Coming soon</span>}</div></div>
}

export function SearchBox({big,onDone}:{big?:boolean;onDone?:()=>void}){
 const [q,setQ]=useState(''); const [i,setI]=useState(0); const nav=useNavigate(); const id=big?'hero':'nav'
 const hits=useMemo(()=>q.trim()?tools.filter(t=>(t.name+' '+t.description).toLowerCase().includes(q.toLowerCase())).slice(0,6):[],[q])
 const done=()=>{setQ('');setI(0);onDone?.()}
 const key=(e:React.KeyboardEvent)=>{if(!hits.length){if(e.key==='Escape')setQ('');return}
  if(e.key==='ArrowDown'){e.preventDefault();setI(x=>(x+1)%hits.length)}else if(e.key==='ArrowUp'){e.preventDefault();setI(x=>(x-1+hits.length)%hits.length)}else if(e.key==='Escape')done()}
 return <form role="search" className="relative" onSubmit={e=>{e.preventDefault();if(hits[i]){nav(`/tools/${hits[i].slug}`);done()}else if(q.trim()){nav(`/tools?q=${encodeURIComponent(q)}`);done()}}}>
  <label className="sr-only" htmlFor={id+'-search'}>Search tools</label>
  <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={big?20:16}/>
  <input id={id+'-search'} role="combobox" aria-expanded={hits.length>0} aria-controls={id+'-list'} aria-autocomplete="list" aria-activedescendant={hits.length?`${id}-opt-${i}`:undefined} onKeyDown={key}
   className={`input ${big?'py-4 pl-12 text-base shadow-md':'pl-10'}`} placeholder="Search tools, e.g. compress, JSON, QR" value={q} onChange={e=>{setQ(e.target.value);setI(0)}} autoComplete="off"/>
  {hits.length>0&&<ul id={id+'-list'} role="listbox" aria-label="Matching tools" className="card absolute z-30 mt-2 w-full overflow-hidden p-1">{hits.map((h,n)=><li key={h.slug} id={`${id}-opt-${n}`} role="option" aria-selected={n===i}><Link tabIndex={-1} onClick={done} to={`/tools/${h.slug}`} className={`flex justify-between rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-white/10 ${n===i?'bg-brand/10':''}`}><span>{h.name}</span><span className="text-xs text-slate-500">{catName(h.category)}</span></Link></li>)}</ul>}
 </form>}

export function Header(){
 const {dark,toggle}=useTheme(); const [open,setOpen]=useState(false); const {pathname}=useLocation()
 useEffect(()=>setOpen(false),[pathname])
 useEffect(()=>{if(!open)return;const f=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[open])
 const links=[['/','Home'],['/tools','All Tools'],['/#categories','Categories'],['/#popular','Popular'],['/#recent','Recently Added']]
 return <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-white/10 dark:bg-[#0b1020]/85">
  <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
   <Link to="/" className="text-xl font-extrabold tracking-tight" aria-label="TOOLORA home">TOOL<span className="bg-gradient-to-r from-brand to-violet bg-clip-text text-transparent">ORA</span></Link>
   <nav aria-label="Main" className="hidden gap-5 text-sm font-medium md:flex">{links.map(([h,l])=><Link key={l} to={h} className="hover:text-brand">{l}</Link>)}</nav>
   <div className="ml-auto flex items-center gap-1">
    <button className="btn-ghost !px-3 !py-2" aria-label="Search tools (Ctrl+K)" aria-haspopup="dialog" onClick={()=>dispatchEvent(new Event('open-palette'))}><Search size={16}/><span className="hidden text-xs text-slate-500 sm:inline">Ctrl K</span></button>
    <button className="btn-ghost !p-2.5" aria-label={dark?'Switch to light mode':'Switch to dark mode'} onClick={toggle}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button>
    <button className="btn-ghost !p-2.5 md:hidden" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={()=>setOpen(!open)}>{open?<X size={16}/>:<Menu size={16}/>}</button></div></div>
  {open&&<nav id="mobile-nav" aria-label="Mobile" className="flex flex-col border-t border-slate-200 px-4 py-2 md:hidden dark:border-white/10">{links.map(([h,l])=><Link key={l} to={h} onClick={()=>setOpen(false)} className="py-3 text-sm font-medium">{l}</Link>)}</nav>}
 </header>}

export function Footer(){return <footer className="mt-24 border-t border-slate-200 dark:border-white/10"><div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm sm:flex-row sm:justify-between">
 <div><p className="font-extrabold">TOOLORA</p><p className="mt-1 text-slate-500">One place. Every tool you need.</p></div>
 <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2"><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></nav>
 {social.length>0&&<ul className="flex gap-4 text-slate-500">{social.map(x=><li key={x.href}><a href={x.href} rel="noopener noreferrer">{x.label}</a></li>)}</ul>}</div></footer>}
