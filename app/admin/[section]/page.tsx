import OfficialsPanel from "@/components/OfficialsPanel";
import Records from "@/components/Records";
import AppShell from "@/components/AppShell";
import Header from "@/components/Header";
import { notFound } from "next/navigation";
import Link from "next/link";

const sections: Record<string, { title: string; description: string }> = {
  projects: { title: "إدارة المشروعات", description: "متابعة المشروعات المدنية وحالات التنفيذ." },
  assets: { title: "المنشآت والأصول", description: "متابعة المنشآت والأصول المسجلة." },
  maintenance: { title: "إدارة الصيانة", description: "متابعة طلبات الصيانة." },
  map: { title: "الخريطة التفاعلية", description: "عرض مواقع المشروعات والمنشآت." },
  analytics: { title: "تحليل الموارد", description: "متابعة مؤشرات استهلاك المياه والطاقة." },
  intelligence: { title: "ذكاء عُمران", description: "مؤشرات وتحليلات المشروعات." },
  reports: { title: "مركز التقارير", description: "متابعة تقارير المنصة." },
  officials: { title: "مسؤولو المواقع", description: "متابعة مستجدات المواقع وردود الإدارة." },
  users: { title: "المستخدمون", description: "متابعة المستخدمين." },
  settings: { title: "الإعدادات", description: "إعدادات المنصة." }
};

export default function SectionPage({ params }: { params: { section: string } }) {
  const section = Object.prototype.hasOwnProperty.call(sections, params.section) ? sections[params.section] : null;
  if (!section) notFound();
  return <AppShell>
    <Header title={section.title} subtitle={section.description} />
    {params.section === "officials" ? <OfficialsPanel /> : ["projects","assets","maintenance","reports"].includes(params.section) ? <Records key={params.section} table={params.section} /> : <div className="card p-6">
      <p className="text-slate-500">هذا القسم قيد التجهيز، ولم يتم ربط بياناته بعد.</p>
      <Link href="/admin" className="mt-4 inline-block font-bold text-[#10243A]">العودة للوحة التحكم</Link>
    </div>}
  </AppShell>;
}
