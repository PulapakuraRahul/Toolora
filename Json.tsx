import { useState } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import { CopyBtn, ResetBtn } from '../components/bits'
function parse(s:string){try{return {ok:true as const,v:JSON.parse(s)}}catch(e){
 const msg=(e as Error).message; const m=msg.match(/position (\d+)/); let loc=''
 if(m&&!/line \d+/.test(msg)){const before=s.slice(0,+m[1]);const line=before.split('\n').length;loc=` (line ${line}, column ${before.length-before.lastIndexOf('\n')})`}
 return {ok:false as const,err:msg+loc}}}
export function JsonFormatter(){
 const [t,setT]=useState(''); const [ind,setInd]=useState(2); const [min,setMin]=useState(false)
 const r=t.trim()?parse(t):null; const out=r?.ok?(min?JSON.stringify(r.v):JSON.stringify(r.v,null,ind)):''
 return <div><label htmlFor="jf" className="mb-2 block text-sm font-medium">JSON input</label>
 <textarea id="jf" aria-invalid={!!(r&&!r.ok)} aria-describedby={r&&!r.ok?'jf-err':undefined} className="input min-h-44 font-mono" value={t} onChange={e=>setT(e.target.value)} placeholder='{"hello":"world"}' spellCheck={false}/>
 <div className="my-3 flex flex-wrap items-center gap-4 text-sm"><label className="flex items-center gap-2">Indent <select className="input !w-auto" value={ind} disabled={min} onChange={e=>setInd(+e.target.value)}><option value={2}>2 spaces</option><option value={4}>4 spaces</option><option value={1}>1 space</option></select></label>
 <label className="flex items-center gap-2"><input type="checkbox" checked={min} onChange={e=>setMin(e.target.checked)}/>Minify</label></div>
 {r&&!r.ok&&<p id="jf-err" role="alert" className="flex items-start gap-2 rounded-xl bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"><AlertCircle size={16} className="mt-0.5 shrink-0"/>{r.err}</p>}
 <label htmlFor="jfo" className="mb-2 mt-3 block text-sm font-medium">Output</label>
 <textarea id="jfo" readOnly className="input min-h-44 font-mono" value={out}/>
 <div className="mt-4 flex gap-2"><CopyBtn text={out}/><ResetBtn onClick={()=>setT('')}/></div></div>}
const kind=(v:unknown)=>Array.isArray(v)?'array':v===null?'null':typeof v
export function JsonValidator(){
 const [t,setT]=useState(''); const r=t.trim()?parse(t):null
 return <div><label htmlFor="jv" className="mb-2 block text-sm font-medium">JSON to check</label>
 <textarea id="jv" aria-invalid={!!(r&&!r.ok)} aria-describedby="jv-msg" className="input min-h-52 font-mono" value={t} onChange={e=>setT(e.target.value)} spellCheck={false}/>
 <div id="jv-msg" className="mt-4" role="status" aria-live="polite">{!r?<p className="text-sm text-slate-500">Paste JSON to validate it.</p>:r.ok
  ?<p className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"><CheckCircle2 size={16}/>Valid JSON. Root type: {kind(r.v)}{typeof r.v==='object'&&r.v?`, ${Object.keys(r.v).length} ${Array.isArray(r.v)?'items':'keys'}`:''}.</p>
  :<p className="flex items-start gap-2 rounded-xl bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"><AlertCircle size={16} className="mt-0.5 shrink-0"/>Invalid JSON: {r.err}</p>}</div>
 <div className="mt-4"><ResetBtn onClick={()=>setT('')}/></div></div>}
