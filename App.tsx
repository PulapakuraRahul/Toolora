import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { Header, Footer } from './components/ui'
import Palette from './components/Palette'
import Home from './pages/Home'; import Tools from './pages/Tools'; import ToolPage from './components/ToolPage'; import Legal from './pages/Legal'; import NotFound from './pages/NotFound'
export default function App(){const {pathname,hash}=useLocation(); const first=useRef(true)
 useEffect(()=>{if(hash)document.getElementById(hash.slice(1))?.scrollIntoView();else window.scrollTo(0,0)
  if(first.current){first.current=false;return}
  const t=setTimeout(()=>{const h=document.querySelector('h1');if(h&&!hash){h.setAttribute('tabindex','-1');(h as HTMLElement).focus({preventScroll:true})}},50);return()=>clearTimeout(t)},[pathname,hash])
 return <><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3 focus:text-navy focus:shadow-lg">Skip to content</a><Header/><Palette/>
 <main id="main" className="min-h-[70vh]"><div key={pathname} className="page-in"><Routes><Route path="/" element={<Home/>}/><Route path="/tools" element={<Tools/>}/><Route path="/tools/:slug" element={<ToolPage/>}/>
 {['privacy','terms','about','contact'].map(p=><Route key={p} path={`/${p}`} element={<Legal page={p}/>}/>)}<Route path="*" element={<NotFound/>}/></Routes></div></main><Footer/></>}
