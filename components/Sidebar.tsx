"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard,FolderKanban,Building2,Wrench,Map,ChartNoAxesCombined,BrainCircuit,FileText,Users,Settings,LogOut } from "lucide-react";
import { createClient } from "@/lib/client";
const links = [
  ["/admin","لوحة التحكم",LayoutDashboard],["/admin/projects","إدارة المشروعات",FolderKanban],
  ["/admin/assets","المنشآت والأصول",Building2],["/admin/maintenance","إدارة الصيانة",Wrench],
  ["/admin/map","الخريطة التفاعلية",Map],["/admin/analytics","تحليل الموارد",ChartNoAxesCombined],
  ["/admin/intelligence","ذكاء عُمران",BrainCircuit],["/admin/reports","مركز التقارير",FileText],
  ["/admin/officials","مسؤولو المواقع",Users],["/admin/users","المستخدمون",Users],["/admin/settings","الإعدادات",Settings]
] as const;
export default function Sidebar() {
  const path = usePathname();
  async function logout(){ const supabase=createClient(); await supabase.auth.signOut(); window.location.href="/login"; }
  return <aside className="fixed right-0 top-0 z-20 flex h-screen w-64 flex-col bg-[#10243A] p-4 text-white">
    <div className="mb-8 border-b border-white/10 px-2 pb-5">
      <div className="text-2xl font-extrabold tracking-wide">عُمران <span className="text-[#C6A15B]">OMRAAN</span></div>
      <div className="mt-1 text-xs text-slate-400">إدارة ذكية للمشروعات والمنشآت</div>
    </div>
    <nav className="flex-1 space-y-1">{links.map(([href,label,Icon])=><Link key={href} href={href} className={`sidebar-link ${path===href?"active":""}`}><Icon size={18}/><span>{label}</span></Link>)}</nav>
    <button onClick={logout} className="sidebar-link w-full"><LogOut size={18}/>تسجيل الخروج</button>
    <div className="mt-3 text-center text-[10px] text-slate-500">نسخة تجريبية مستقلة</div>
  </aside>;
}
