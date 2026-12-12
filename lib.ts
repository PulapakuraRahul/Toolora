import { useEffect, useMemo, useRef } from 'react'
export const kb=(n:number)=>n>1048576?(n/1048576).toFixed(2)+' MB':Math.round(n/1024)+' KB'
// Object URL is released as soon as the image has decoded; the decoded image stays drawable.
export const loadImg=(f:File|Blob)=>new Promise<HTMLImageElement>((res,rej)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);res(i)};i.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('This file could not be read as an image.'))};i.src=u})
export const toBlob=(img:HTMLImageElement,type:string,q?:number,fill?:string)=>new Promise<Blob>((res,rej)=>{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const x=c.getContext('2d')!;if(fill){x.fillStyle=fill;x.fillRect(0,0,c.width,c.height)};x.drawImage(img,0,0);c.toBlob(b=>b?res(b):rej(new Error('Export failed.')),type,q)})
export const base=(n:string)=>n.replace(/\.[^.]+$/,'')
// Tracks the object URLs a tool creates and revokes them on release, reset and unmount.
export function useUrlStore(){
 const live=useRef(new Set<string>())
 useEffect(()=>{const s=live.current;return()=>{s.forEach(u=>URL.revokeObjectURL(u));s.clear()}},[])
 return useMemo(()=>({
  make:(b:Blob)=>{const u=URL.createObjectURL(b);live.current.add(u);return u},
  release:(u?:string)=>{if(u&&live.current.delete(u))URL.revokeObjectURL(u)},
  releaseAll:()=>{live.current.forEach(u=>URL.revokeObjectURL(u));live.current.clear()}}),[])
}
