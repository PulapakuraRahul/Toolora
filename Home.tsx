import { Link } from 'react-router-dom'
import { ShieldCheck, Zap, Lock } from 'lucide-react'
import { SearchBox, ToolCard } from '../components/ui'
import { categories, tools } from '../data/tools'
import HeroDemo from '../components/HeroDemo'
import { SITE, useMeta } from '../hooks'
import { pageMeta } from '../data/seo'
import { useMemo } from 'react'
const done=tools.filter(t=>t.implemented).length
const faqs=[['Is TOOLORA free?','Yes. Every tool is free and requires no account.'],['Are my files uploaded?','Working tools run in your browser, so your input stays on your device.'],['Why are some tools marked coming soon?',`All ${tools.length} tools are listed. ${done} work today; the other ${tools.length-done} are marked “Coming soon” and are being added.`]]
export default function Home(){
 const ld=useMemo(()=>({'@context':'https://schema.org','@graph':[{'@type':'WebSite',name:'TOOLORA',url:SITE+'/',potentialAction:{'@type':'SearchAction',target:{'@type':'EntryPoint',urlTemplate:SITE+'/tools?q={search_term_string}'},'query-input':'required name=search_term_string'}},{'@type':'FAQPage',mainEntity:faqs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}]}),[])
 useMeta(pageMeta.home.title,pageMeta.home.description,{ld})
 const popular=tools.filter(t=>t.popular); const recent=tools.filter(t=>t.added).slice(0,5)
 return <>
 <section className="hero-bg"><div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-16 lg:grid-cols-[1.15fr_1fr]">
  <div><h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">Every digital task. One simple place.</h1>
  <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-400">Discover free online tools to convert, create, calculate, edit and simplify your everyday work.</p>
  <div className="mt-8 max-w-xl"><SearchBox big/></div>
  <p className="mt-4 text-sm text-slate-500">Popular: {['word count','JSON','QR code','case'].map((s,i)=><span key={s}>{i>0&&', '}<Link className="underline decoration-dotted hover:text-brand" to={`/tools?q=${encodeURIComponent(s)}`}>{s}</Link></span>)}</p>
  <div className="mt-6 flex flex-wrap items-center gap-4"><Link to="/tools" className="btn-primary !px-6 !py-3">Explore Tools</Link>
  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400"><li className="flex items-center gap-1.5"><Zap size={16} className="text-brand"/>Free to use</li><li className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-brand"/>No signup required</li><li className="flex items-center gap-1.5"><Lock size={16} className="text-brand"/>Privacy-friendly processing</li></ul></div></div>
  <HeroDemo/></div></section>
 <section id="categories" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10"><h2 className="text-2xl font-bold">Categories</h2>
  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map(c=><Link key={c.id} to={`/tools?category=${c.id}`} className="card flex items-start gap-4 p-5 transition hover:border-brand/40"><c.icon className="mt-0.5 text-brand" size={24}/><div><h3 className="font-semibold">{c.name}</h3><p className="text-sm text-slate-600 dark:text-slate-400">{c.blurb}</p><p className="mt-2 text-xs text-slate-500">{tools.filter(t=>t.category===c.id).length} tools</p></div></Link>)}</div></section>
 <section id="popular" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10"><h2 className="text-2xl font-bold">Popular tools</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{popular.map(t=><ToolCard key={t.slug} tool={t}/>)}</div></section>
 <section id="recent" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10"><h2 className="text-2xl font-bold">Recently added</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{recent.map(t=><ToolCard key={t.slug} tool={t}/>)}</div></section>
 <section className="mx-auto max-w-6xl px-4 py-10"><h2 className="text-2xl font-bold">Why choose TOOLORA?</h2><div className="mt-5 grid gap-4 sm:grid-cols-3">{[['Private by design','Working tools process your input in the browser.'],['No account','Open a tool and use it.'],['Fast and light','No heavy installs, no clutter.']].map(([a,b])=><div key={a} className="card p-5"><h3 className="font-semibold">{a}</h3><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{b}</p></div>)}</div></section>
 <section className="mx-auto max-w-6xl px-4 py-10"><h2 className="text-2xl font-bold">How it works</h2><ol className="mt-5 grid gap-4 sm:grid-cols-3">{['Find a tool with search or categories.','Add your text or file.','Copy or download the result.'].map((s,i)=><li key={s} className="card p-5"><span className="font-bold text-brand">Step {i+1}</span><p className="mt-1 text-sm">{s}</p></li>)}</ol></section>
 <section className="mx-auto max-w-3xl px-4 py-10"><h2 className="text-2xl font-bold">Frequently asked questions</h2>{faqs.map(([q,a])=><details key={q} className="card mt-3 p-4"><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{a}</p></details>)}</section></>}
