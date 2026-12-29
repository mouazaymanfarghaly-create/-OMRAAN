import AppShell from "@/components/AppShell";
import Header from "@/components/Header";
import Link from "next/link";

const sections = [
  { href: "/admin/officials", title: "مسؤولو المواقع" },
  { href: "/admin/projects", title: "المشروعات" },
  { href: "/admin/assets", title: "المنشآت والأصول" },
  { href: "/admin/maintenance", title: "الصيانة" },
  { href: "/admin/analytics", title: "تحليل الموارد" },
  { href: "/admin/reports", title: "التقارير" },
  { href: "/admin/users", title: "المستخدمون" }
];

export default function Dashboard() {
  return <AppShell>
    <Header title="لوحة التحكم" subtitle="نظرة عامة على أقسام عُمران." />
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {sections.map(section => <Link key={section.href} href={section.href} className="card p-6">
        <h2 className="font-bold">{section.title}</h2>
        <p className="mt-2 text-sm text-slate-500">فتح القسم</p>
      </Link>)}
    </div>
  </AppShell>;
}
