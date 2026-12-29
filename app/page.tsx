import { Building2, FolderKanban, Leaf } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#10243A]">
      <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <div className="mb-8 flex items-center gap-3">
          <Building2 size={36} className="text-[#C6A15B]" />
          <span className="text-3xl font-extrabold">عُمران <span className="text-[#C6A15B]">OMRAAN</span></span>
        </div>
        <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">منصة إدارة المشروعات والمنشآت</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">عُمران منصة رقمية لمتابعة المشروعات المدنية والأصول والصيانة وتحليل الموارد.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[{ icon: FolderKanban, title: "إدارة المشروعات" }, { icon: Building2, title: "المنشآت والأصول" }, { icon: Leaf, title: "الموارد والاستدامة" }].map(({ icon: Icon, title }) => (
            <div key={title} className="card p-6"><Icon className="mb-4 text-[#C6A15B]" size={28} /><h2 className="font-bold">{title}</h2></div>
          ))}
        </div>
      </section>
    </main>
  );
}
