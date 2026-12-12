import { useState } from 'react'
import { CopyBtn, ResetBtn } from '../components/bits'
const words=(s:string)=>s.replace(/([a-z])([A-Z])/g,'$1 $2').split(/[\s_\-]+/).filter(Boolean)
const cap=(w:string)=>w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()
const modes:Record<string,(s:string)=>string>={
 'UPPERCASE':s=>s.toUpperCase(),'lowercase':s=>s.toLowerCase(),
 'Title Case':s=>s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()),
 'Sentence case':s=>s.toLowerCase().replace(/(^\s*|[.!?]\s+)([a-z])/g,(_,a,b)=>a+b.toUpperCase()),
 'camelCase':s=>words(s).map((w,i)=>i?cap(w):w.toLowerCase()).join(''),
 'PascalCase':s=>words(s).map(cap).join(''),
 'snake_case':s=>words(s).map(w=>w.toLowerCase()).join('_'),
 'kebab-case':s=>words(s).map(w=>w.toLowerCase()).join('-')}
export default function CaseConverter(){
 const [t,setT]=useState(''); const [m,setM]=useState('UPPERCASE'); const out=modes[m](t)
 return <div><label htmlFor="cc" className="mb-2 block text-sm font-medium">Input</label>
 <textarea id="cc" className="input min-h-36" value={t} onChange={e=>setT(e.target.value)} placeholder="Type or paste text…"/>
 <div role="group" aria-label="Case style" className="my-4 flex flex-wrap gap-2">{Object.keys(modes).map(k=><button key={k} aria-pressed={m===k} onClick={()=>setM(k)} className={`rounded-lg border px-3 py-1.5 text-sm ${m===k?'border-brand bg-brand text-white':'border-slate-200 dark:border-white/10'}`}>{k}</button>)}</div>
 <label htmlFor="cco" className="mb-2 block text-sm font-medium">Output</label>
 <textarea id="cco" readOnly className="input min-h-36" value={out}/>
 <div className="mt-4 flex gap-2"><CopyBtn text={out}/><ResetBtn onClick={()=>setT('')}/></div></div>}
