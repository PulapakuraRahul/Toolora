import { useEffect, useState, useCallback, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'
export const SITE = __SITE_URL__
export function useLocal<T>(key:string, init:T){
 const [v,setV]=useState<T>(()=>{try{const r=localStorage.getItem(key);return r?JSON.parse(r):init}catch{return init}})
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}},[key,v]); return [v,setV] as const }
// Favorites: one shared store, so every card and page sees the same list.
const FAV='toolora-favs'; const subs=new Set<()=>void>(); let cache:string[]|null=null; const NONE:string[]=[]
const readFavs=()=>{if(cache)return cache;try{const p=JSON.parse(localStorage.getItem(FAV)||'[]');cache=Array.isArray(p)?p.filter((x):x is string=>typeof x==='string'):[]}catch{cache=[]};return cache}
const subscribe=(cb:()=>void)=>{subs.add(cb);const s=(e:StorageEvent)=>{if(e.key===FAV){cache=null;cb()}};addEventListener('storage',s);return()=>{subs.delete(cb);removeEventListener('storage',s)}}
export function useFavs(){
 const favs=useSyncExternalStore(subscribe,readFavs,()=>NONE)
 const toggle=useCallback((slug:string)=>{const c=readFavs();cache=c.includes(slug)?c.filter(x=>x!==slug):[...c,slug];try{localStorage.setItem(FAV,JSON.stringify(cache))}catch{};subs.forEach(f=>f())},[])
 return {favs,toggle} }
export function useTheme(){
 const [dark,setDark]=useState(()=>document.documentElement.classList.contains('dark'))
 const toggle=useCallback(()=>{const d=!dark;setDark(d);document.documentElement.classList.toggle('dark',d);try{localStorage.setItem('toolora-theme',d?'dark':'light')}catch{}},[dark])
 return {dark,toggle} }
const upsert=(sel:string,make:()=>HTMLElement,fill:(e:HTMLElement)=>void)=>{let e=document.head.querySelector<HTMLElement>(sel);if(!e){e=make();document.head.appendChild(e)};fill(e)}
const meta=(attr:string,key:string,content:string)=>upsert(`meta[${attr}="${key}"]`,()=>{const m=document.createElement('meta');m.setAttribute(attr,key);return m},e=>e.setAttribute('content',content))
export function useMeta(title:string,desc:string,opts:{ld?:object;noindex?:boolean}={}){
 const {pathname}=useLocation(); const {ld,noindex}=opts; const ldKey=ld?JSON.stringify(ld):''
 useEffect(()=>{document.title=title
  const url=SITE+(pathname==='/'?'/':pathname.replace(/\/$/,''))
  meta('name','description',desc);meta('property','og:title',title);meta('property','og:description',desc);meta('property','og:url',url);meta('property','og:type','website')
  meta('name','robots',noindex?'noindex,follow':'index,follow')
  upsert('link[rel=canonical]',()=>{const l=document.createElement('link');l.rel='canonical';return l},e=>e.setAttribute('href',url))
  let s=document.getElementById('ld');if(ldKey){if(!s){s=document.createElement('script');s.id='ld';s.setAttribute('type','application/ld+json');document.head.appendChild(s)};s.textContent=ldKey}else s?.remove()
 },[title,desc,pathname,noindex,ldKey]) }
export function useCopy(){const [ok,setOk]=useState(false)
 return {ok,copy:async(t:string)=>{try{await navigator.clipboard.writeText(t);setOk(true);setTimeout(()=>setOk(false),1500)}catch{alert('Copy failed. Select the text and copy it manually.')}}} }
