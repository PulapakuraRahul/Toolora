import { useState } from 'react'
import { ResetBtn } from '../components/bits'
// All maths uses local calendar dates (year/month/day), never UTC timestamps.
interface YMD{y:number;m:number;d:number}
const leap=(y:number)=>y%4===0&&(y%100!==0||y%400===0)
const dim=(y:number,m:number)=>m===2?(leap(y)?29:28):[31,28,31,30,31,30,31,31,30,31,30,31][m-1]
const pad=(n:number)=>String(n).padStart(2,'0')
export const localISO=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`
const parse=(s:string):YMD|null=>{const r=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);if(!r)return null;const y=+r[1],m=+r[2],d=+r[3];return y>=1900&&m>=1&&m<=12&&d>=1&&d<=dim(y,m)?{y,m,d}:null}
const pl=(n:number,w:string)=>`${n} ${w}${n===1?'':'s'}`
const cmp=(a:YMD,b:YMD)=>a.y-b.y||a.m-b.m||a.d-b.d
const dayNo=(x:YMD)=>Date.UTC(x.y,x.m-1,x.d)/864e5
// 29 February birthdays count on 1 March in non-leap years.
const bday=(b:YMD,y:number):YMD=>b.m===2&&b.d===29&&!leap(y)?{y,m:3,d:1}:{y,m:b.m,d:b.d}
function age(b:YMD,on:YMD){let y=on.y-b.y,m=on.m-b.m,d=on.d-b.d,pm=on.m,py=on.y
 while(d<0){pm--;if(pm<1){pm=12;py--};d+=dim(py,pm);m--}
 if(m<0){m+=12;y--}
 let n=bday(b,on.y);if(cmp(n,on)<0)n=bday(b,on.y+1)
 return {y,m,d,days:dayNo(on)-dayNo(b),next:dayNo(n)-dayNo(on)}}
export default function AgeCalculator(){
 const today=localISO(); const [dob,setDob]=useState(''); const [on,setOn]=useState(today); const [bad,setBad]=useState({dob:false,on:false})
 const a=parse(dob),b=parse(on); let err=''
 if(bad.dob||(dob&&!a))err='Enter a valid date of birth (year 1900 or later).'
 else if(bad.on||!b)err='Enter a valid date to calculate the age on.'
 else if(a&&cmp(a,b)>0)err='Date of birth must be on or before the age-on date.'
 const res=!err&&a&&b?age(a,b):null
 return <div><div className="grid gap-4 sm:grid-cols-2">
  <label className="text-sm font-medium">Date of birth<input type="date" min="1900-01-01" max={today} className="input mt-1" value={dob} aria-invalid={!!err&&!on} aria-describedby={err?'age-msg':undefined} onChange={e=>{setDob(e.target.value);setBad(x=>({...x,dob:e.target.validity.badInput}))}}/></label>
  <label className="text-sm font-medium">Age on<input type="date" min="1900-01-01" className="input mt-1" value={on} onChange={e=>{setOn(e.target.value);setBad(x=>({...x,on:e.target.validity.badInput}))}}/></label></div>
 <div id="age-msg" aria-live="polite" className="mt-5">{err&&<p role="alert" className="text-sm text-rose-600">{err}</p>}
  {res&&<div className="rounded-xl bg-slate-50 p-5 dark:bg-white/5"><p className="text-3xl font-bold">{pl(res.y,'year')}, {pl(res.m,'month')}, {pl(res.d,'day')}</p><p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{res.days.toLocaleString()} days old. {res.next===0?'Today is the birthday!':`Next birthday in ${res.next} day${res.next===1?'':'s'}.`}</p>{a&&a.m===2&&a.d===29&&<p className="mt-2 text-xs text-slate-500">Born on 29 February: in non-leap years the birthday counts on 1 March.</p>}</div>}
  {!dob&&!err&&<p className="text-sm text-slate-500">Pick a date of birth.</p>}</div>
 <div className="mt-4"><ResetBtn onClick={()=>{setDob('');setOn(localISO());setBad({dob:false,on:false})}}/></div></div>}
