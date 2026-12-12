import { useState } from 'react'
import { ResetBtn } from '../components/bits'
export default function WordCounter(){
 const [t,setT]=useState(''); const words=(t.trim().match(/\S+/g)||[]).length
 const stats:[string,number|string][]=[['Words',words],['Characters',t.length],['Without spaces',t.replace(/\s/g,'').length],['Sentences',(t.match(/[^.!?]+[.!?]+/g)||[]).length||(t.trim()?1:0)],['Paragraphs',t.split(/\n\s*\n/).filter(x=>x.trim()).length],['Reading time',words?`${Math.max(1,Math.ceil(words/230))} min`:'0 min']]
 return <div><label htmlFor="wc" className="mb-2 block text-sm font-medium">Your text</label>
 <textarea id="wc" className="input min-h-48" value={t} onChange={e=>setT(e.target.value)} placeholder="Type or paste text here…"/>
 <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{stats.map(([k,v])=><div key={k} className="rounded-xl bg-slate-50 p-3 dark:bg-white/5"><dt className="text-xs text-slate-500">{k}</dt><dd className="text-xl font-bold">{v}</dd></div>)}</dl>
 <div className="mt-4"><ResetBtn onClick={()=>setT('')}/></div></div>}
