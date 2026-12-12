import { useSearchParams } from 'react-router-dom'
import { categories, tools } from '../data/tools'
import { ToolCard } from '../components/ui'
import { pageMeta } from '../data/seo'
import { useFavs, useLocal, useMeta } from '../hooks'
export default function Tools(){
 useMeta(pageMeta.tools.title,pageMeta.tools.description)
 const [p,setP]=useSearchParams(); const q=p.get('q')||''; const rawCat=p.get('category')||''; const cat=rawCat==='favorites'||categories.some(c=>c.id===rawCat)?rawCat:''
 const {favs}=useFavs(); const [recent]=useLocal<string[]>('toolora-recent',[])
 const list=tools.filter(t=>(cat==='favorites'?favs.includes(t.slug):(!cat||t.category===cat))&&(!q||(t.name+' '+t.description).toLowerCase().includes(q.toLowerCase())))
 const set=(k:string,v:string)=>{const n=new URLSearchParams(p);v?n.set(k,v):n.delete(k);setP(n)}
 const chips=[['','All'],...categories.map(c=>[c.id,c.name]),['favorites','Favorites']]
 return <div className="mx-auto max-w-6xl px-4 py-10"><h1 className="text-3xl font-bold">All tools</h1>
 <label className="sr-only" htmlFor="f">Filter tools</label><input id="f" className="input mt-5 max-w-md" placeholder="Search by name or description" value={q} onChange={e=>set('q',e.target.value)}/>
 <div role="group" aria-label="Category" className="mt-4 flex flex-wrap gap-2">{chips.map(([id,n])=><button key={id} aria-pressed={cat===id} onClick={()=>set('category',id)} className={`rounded-full border px-3 py-1.5 text-sm ${cat===id?'border-brand bg-brand text-white':'border-slate-200 dark:border-white/10'}`}>{n}</button>)}</div>
 {recent.length>0&&!q&&!cat&&<p className="mt-4 text-sm text-slate-500">Recently used: {recent.map(s=>tools.find(t=>t.slug===s)?.name).filter(Boolean).join(', ')}</p>}
 <p className="mt-4 text-sm text-slate-500" aria-live="polite">{list.length} tool{list.length===1?'':'s'}</p>
 {list.length?<div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(t=><ToolCard key={t.slug} tool={t}/>)}</div>:<p className="mt-10 text-center text-slate-500">{cat==='favorites'&&!q?'No favorites yet. Tap the heart on any tool to save it here.':'No tools match. Clear the search or pick another category.'}</p>}</div>}
