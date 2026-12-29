"use client";
import { useState } from "react";

type Official = { id: number; name: string; site: string; updates: string[]; replies: string[]; notes: string[] };
const examples: Official[] = [
 { id: 1, name: "العقيد زياد", site: "مبنى السلوم", updates: [], replies: [], notes: [] }
];

export default function OfficialsPanel() {
 const [officials,setOfficials] = useState(examples);
 const [selected,setSelected] = useState<number | null>(null);
 const [name,setName] = useState("");
 const [site,setSite] = useState("");
 const [reply,setReply] = useState("");
 const [update,setUpdate] = useState("");
 const [note,setNote] = useState("");
 const current = officials.find(o=>o.id===selected);
 function add(e:React.FormEvent) {
  e.preventDefault();
  if(!name.trim() || !site.trim()) return;
  setOfficials(old=>[...old,{id:Math.max(0,...old.map(o=>o.id))+1,name:name.trim(),site:site.trim(),updates:[],replies:[],notes:[]}]);
  setName("");setSite("");
 }
 function publish(e:React.FormEvent) {
  e.preventDefault();
  if(!update.trim() || !current) return;
  setOfficials(old=>old.map(o=>o.id===current.id?{...o,updates:[update.trim(),...o.updates]}:o));
  setUpdate("");
 }
 function addNote(e:React.FormEvent) {
  e.preventDefault();
  if(!note.trim() || !current) return;
  setOfficials(old=>old.map(o=>o.id===current.id?{...o,notes:[note.trim(),...o.notes]}:o));
  setNote("");
 }
 function send(e:React.FormEvent) {
  e.preventDefault();
  if(!reply.trim() || !current) return;
  setOfficials(old=>old.map(o=>o.id===current.id?{...o,replies:[reply.trim(),...o.replies]}:o));
  setReply("");
 }
 return <div className="space-y-5">
  <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">معاينة للواجهة فقط؛ البيانات مؤقتة ولا تُحفظ في قاعدة البيانات.</p>
  <form onSubmit={add} className="card flex flex-wrap items-end gap-3 p-5">
   <label className="flex-1">اسم المسؤول<input className="mt-1 w-full rounded border p-2 text-slate-900" value={name} onChange={e=>setName(e.target.value)} required /></label>
   <label className="flex-1">الموقع<input className="mt-1 w-full rounded border p-2 text-slate-900" value={site} onChange={e=>setSite(e.target.value)} required /></label>
   <button className="rounded bg-[#10243A] px-5 py-2 text-white">إضافة للمعاينة</button>
  </form>
  <div className="grid gap-4 md:grid-cols-2">
   {officials.map(o=><button key={o.id} onClick={()=>{setSelected(o.id);setReply("");}} className="card p-5 text-right">
    <strong>{o.name}</strong><p className="mt-1 text-sm text-slate-500">{o.site}</p>
   </button>)}
  </div>
  {current && <section className="card space-y-4 p-5">
   <h2 className="text-xl font-bold">{current.name} — {current.site}</h2>
   <h3 className="font-bold">آخر المستجدات</h3>
   <form onSubmit={publish} className="flex gap-2"><input className="min-w-0 flex-1 rounded border p-2" value={update} onChange={e=>setUpdate(e.target.value)} placeholder="مستجد جديد (تجريبي)" required/><button className="rounded bg-[#10243A] px-4 text-white">إضافة</button></form>
   {current.updates.length?current.updates.map((v,i)=><p key={i}>{v}</p>):<p className="text-slate-500">لا توجد مستجدات حتى الآن.</p>}
   <h3 className="font-bold">ملحوظات الهيئة</h3>
   {current.notes.map((v,i)=><p key={i} className="rounded bg-slate-100 p-3">{v}</p>)}
   <form onSubmit={addNote} className="flex gap-2"><input className="min-w-0 flex-1 rounded border p-2" value={note} onChange={e=>setNote(e.target.value)} placeholder="ملحوظة الهيئة (تجريبية)" required/><button className="rounded bg-[#10243A] px-4 text-white">إضافة</button></form>
   <h3 className="font-bold">ردود الإدارة</h3>
   {current.replies.map((v,i)=><p key={i} className="rounded bg-slate-100 p-3">{v}</p>)}
   <form onSubmit={send} className="flex gap-2"><input className="min-w-0 flex-1 rounded border p-2" value={reply} onChange={e=>setReply(e.target.value)} placeholder="اكتب رد الإدارة" required/><button className="rounded bg-[#10243A] px-4 text-white">إرسال</button></form>
  </section>}
 </div>;
}
