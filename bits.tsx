import { Copy, Check, RotateCcw, Download } from 'lucide-react'
import { useCopy } from '../hooks'
export const CopyBtn=({text}:{text:string})=>{const {ok,copy}=useCopy();return <button className="btn-ghost" disabled={!text} onClick={()=>copy(text)}>{ok?<Check size={16}/>:<Copy size={16}/>}{ok?'Copied':'Copy'}</button>}
export const ResetBtn=({onClick}:{onClick:()=>void})=><button className="btn-ghost" onClick={onClick}><RotateCcw size={16}/>Reset</button>
export const DownloadBtn=({href,name,label='Download'}:{href:string;name:string;label?:string})=><a className="btn-primary" href={href} download={name}><Download size={16}/>{label}</a>
