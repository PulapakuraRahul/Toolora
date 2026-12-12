import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { DownloadBtn, ResetBtn } from '../components/bits'
export default function QrCode(){
 const [t,setT]=useState(''); const [size,setSize]=useState(256); const [fg,setFg]=useState('#0f1b3d'); const [bg,setBg]=useState('#ffffff')
 const [url,setUrl]=useState(''); const [err,setErr]=useState('')
 useEffect(()=>{if(!t){setUrl('');setErr('');return}
  QRCode.toDataURL(t,{width:size,margin:2,color:{dark:fg,light:bg}}).then(u=>{setUrl(u);setErr('')}).catch(()=>{setUrl('');setErr('That text is too long for a QR code. Shorten it and try again.')})},[t,size,fg,bg])
 return <div className="grid gap-6 sm:grid-cols-2"><div>
  <label htmlFor="qr" className="mb-2 block text-sm font-medium">Text or URL</label>
  <textarea id="qr" aria-invalid={!!err} aria-describedby={err?'qr-err':undefined} className="input min-h-28" value={t} onChange={e=>setT(e.target.value)} placeholder="https://example.com"/>
  <div className="mt-3 grid grid-cols-3 gap-3 text-sm">
   <label>Size<select className="input mt-1" value={size} onChange={e=>setSize(+e.target.value)}>{[192,256,384,512,1024].map(s=><option key={s} value={s}>{s}px</option>)}</select></label>
   <label>Dots<input type="color" className="input mt-1 h-11 p-1" value={fg} onChange={e=>setFg(e.target.value)}/></label>
   <label>Background<input type="color" className="input mt-1 h-11 p-1" value={bg} onChange={e=>setBg(e.target.value)}/></label></div>
  <p className="mt-3 text-xs text-slate-500">Keep strong contrast between dots and background so phones can scan it.</p></div>
  <div className="flex flex-col items-center justify-center gap-4 rounded-xl bg-slate-50 p-4 dark:bg-white/5" aria-live="polite">
   {url?<><img src={url} alt="Generated QR code" className="max-w-full rounded-lg" width={Math.min(size,256)}/><div className="flex gap-2"><DownloadBtn href={url} name="qrcode.png" label="Download PNG"/><ResetBtn onClick={()=>setT('')}/></div></>
   :<p id="qr-err" role={err?'alert':undefined} className={`text-sm ${err?'text-rose-600':'text-slate-500'}`}>{err||'Your QR code will appear here.'}</p>}</div></div>}
