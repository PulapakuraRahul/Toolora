import { Link, useParams } from 'react-router-dom'
import { Suspense, useEffect, lazy, useMemo } from 'react'
import { bySlug, tools, catName } from '../data/tools'
import { toolMeta } from '../data/seo'
import { SITE, useLocal, useMeta } from '../hooks'
import { ToolCard } from './ui'
import Share from './Share'
import { Construction, Loader2 } from 'lucide-react'
import NotFound from '../pages/NotFound'

const impl: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
 'word-counter': lazy(()=>import('../tools/WordCounter')), 'case-converter': lazy(()=>import('../tools/CaseConverter')),
 'json-formatter': lazy(()=>import('../tools/Json').then(m=>({default:m.JsonFormatter}))), 'json-validator': lazy(()=>import('../tools/Json').then(m=>({default:m.JsonValidator}))),
 'image-compressor':lazy(()=>import('../tools/ImageCompressor')),'jpg-to-png':lazy(()=>import('../tools/JpgToPng')),'pdf-merger':lazy(()=>import('../tools/PdfBuild').then(m=>({default:m.PdfMerger}))),'images-to-pdf':lazy(()=>import('../tools/PdfBuild').then(m=>({default:m.ImagesToPdf}))),'age-calculator':lazy(()=>import('../tools/AgeCalculator')),
 'qr-code-generator': lazy(()=>import('../tools/QrCode')) }

export default function ToolPage(){
 const {slug}=useParams(); const tool=bySlug(slug); const [,setRecent]=useLocal<string[]>('toolora-recent',[])
 const faqs=useMemo(()=>tool?[[`Is ${tool.name} free?`,'Yes. TOOLORA tools are free and need no signup.'],['Are my files uploaded?','No. Working tools run entirely in your browser; your input is not sent to a server.']]:[],[tool])
 const m=tool?toolMeta(tool):{title:'Not found | TOOLORA',description:'This tool does not exist.'}
 const ld=useMemo(()=>tool&&tool.implemented?{'@context':'https://schema.org','@graph':[
  {'@type':'WebApplication',name:tool.name,description:tool.description,url:`${SITE}/tools/${tool.slug}`,applicationCategory:'UtilitiesApplication',operatingSystem:'Any (web browser)',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}},
  {'@type':'BreadcrumbList',itemListElement:[['Home','/'],['Tools','/tools'],[catName(tool.category),`/tools?category=${tool.category}`],[tool.name,`/tools/${tool.slug}`]].map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:SITE+p}))},
  {'@type':'FAQPage',mainEntity:faqs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}]}:undefined,[tool,faqs])
 useMeta(m.title,m.description,{ld,noindex:!tool||!tool.implemented})
 useEffect(()=>{if(tool?.implemented)setRecent(r=>[tool.slug,...r.filter(x=>x!==tool.slug)].slice(0,8))},[tool,setRecent])
 if(!tool)return <NotFound/>
 const Tool=impl[tool.slug]; const related=tools.filter(t=>t.category===tool.category&&t.slug!==tool.slug).slice(0,3)
 return <div className="mx-auto max-w-4xl px-4 py-8">
  <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500"><Link to="/">Home</Link> / <Link to="/tools">Tools</Link> / <Link to={`/tools?category=${tool.category}`}>{catName(tool.category)}</Link> / <span aria-current="page">{tool.name}</span></nav>
  <h1 className="text-3xl font-bold tracking-tight">{tool.name}</h1><p className="mt-2 text-slate-600 dark:text-slate-400">{tool.description}</p>
  <section aria-label={tool.name} className="card mt-6 p-5 sm:p-6">
   {Tool?<Suspense fallback={<p role="status" className="flex items-center gap-2 text-sm"><Loader2 className="animate-spin" size={16}/>Loading tool…</p>}><Tool/></Suspense>
   :<div role="status" className="flex flex-col items-center gap-2 py-12 text-center"><Construction className="text-violet" size={32}/><p className="font-semibold">Implementation pending</p><p className="max-w-sm text-sm text-slate-500">This tool is registered but not built yet. Nothing here is a mock-up.</p><Link to="/tools" className="btn-ghost mt-2">Browse working tools</Link></div>}
  </section>
  {tool.implemented&&<Share name={tool.name}/>}
  <section className="mt-10"><h2 className="text-xl font-semibold">How to use</h2><ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-400"><li>Add your input.</li><li>Adjust the options.</li><li>Copy or download the result.</li></ol></section>
  <section className="mt-10"><h2 className="text-xl font-semibold">Frequently asked questions</h2>{faqs.map(([q,a])=><details key={q} className="card mt-3 p-4"><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{a}</p></details>)}</section>
  <section className="mt-10"><h2 className="text-xl font-semibold">Related tools</h2><div className="mt-3 grid gap-4 sm:grid-cols-3">{related.map(t=><ToolCard key={t.slug} tool={t}/>)}</div></section></div>}
