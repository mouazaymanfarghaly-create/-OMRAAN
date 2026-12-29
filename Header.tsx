export default function Header({title,subtitle}:{title:string;subtitle?:string}) {
 return <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
  <div><h1 className="text-2xl font-extrabold text-[#10243A]">{title}</h1>{subtitle&&<p className="mt-1 text-sm text-slate-500">{subtitle}</p>}</div>
  <div className="text-left text-xs text-slate-500">OMRAAN <span className="mx-1 text-[#C6A15B]">●</span> بيئة الإدارة الرقمية</div>
 </header>;
}
