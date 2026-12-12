import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
export default function HeroDemo(){
 const [t,setT]=useState('https://'); const [u,setU]=useState('')
 useEffect(()=>{let live=true;import('qrcode').then(Q=>Q.toDataURL(t||' ',{width:220,margin:1,color:{dark:'#0f1b3d',light:'#ffffff'}}).then(d=>live&&setU(d)).catch(()=>{}));return()=>{live=false}},[t])
 return <div className="card relative mx-auto w-full max-w-sm p-5 shadow-xl shadow-brand/10">
  <p className="text-sm font-semibold">Try it now: QR code</p>
  <label htmlFor="hd" className="sr-only">Text or link</label>
  <input id="hd" className="input mt-3" value={t} onChange={e=>setT(e.target.value)} placeholder="Paste a link"/>
  <div className="mt-4 flex h-[220px] items-center justify-center rounded-xl bg-slate-50 dark:bg-white/5">{u&&<img src={u} alt="Live QR code preview" width={200} height={200} className="rounded-lg transition-opacity"/>}</div>
  <Link to="/tools/qr-code-generator" className="btn-primary mt-4 w-full">Customize and download</Link></div>}
