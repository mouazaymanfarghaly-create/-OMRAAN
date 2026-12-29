"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/client";

type Row = Record<string, unknown>;
const fields: Record<string, {key:string; label:string}[]> = {
 projects: [{key:"name",label:"اسم المشروع"},{key:"location",label:"الموقع"},{key:"status",label:"الحالة"}],
 assets: [{key:"name",label:"الأصل"},{key:"asset_type",label:"النوع"},{key:"location",label:"الموقع"},{key:"status",label:"الحالة"}],
 maintenance: [{key:"title",label:"طلب الصيانة"},{key:"scheduled_date",label:"التاريخ"},{key:"status",label:"الحالة"}],
 reports: [{key:"title",label:"التقرير"},{key:"created_at",label:"تاريخ الإنشاء"}]
};
export default function Records({table}:{table:string}) {
 const [rows,setRows]=useState<Row[]>([]);
 const [message,setMessage]=useState("جاري تحميل البيانات...");
 useEffect(()=>{
  let active=true;
  async function load(){
   try {
    const db=createClient();
    const {data,error}=await db.schema("omraan").from(table).select("*").order("created_at",{ascending:false}).limit(100);
    if(!active)return;
    if(error){setMessage("تعذر تحميل البيانات من قاعدة البيانات.");return;}
    setRows((data || []) as Row[]);
    setMessage(data?.length?"":"لا توجد بيانات مسجلة حتى الآن.");
   }catch{if(active)setMessage("إعدادات الاتصال بقاعدة البيانات غير مكتملة.");}
  }
  void load(); return ()=>{active=false;};
 },[table]);
 return <div className="card overflow-x-auto p-6">
 {message && <p className="text-slate-500">{message}</p>}
 {rows.length>0 && <table className="w-full text-right"><thead><tr>{fields[table].map(f=><th key={f.key} className="p-3">{f.label}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={String(r.id||i)} className="border-t">{fields[table].map(f=><td key={f.key} className="p-3">{String(r[f.key]??"—")}</td>)}</tr>)}</tbody></table>}
 </div>;
}
