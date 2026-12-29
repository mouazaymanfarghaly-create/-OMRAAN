import Sidebar from "./Sidebar";
export default function AppShell({children}:{children:React.ReactNode}) {
 return <><Sidebar/><main className="min-h-screen mr-64 p-7 max-md:mr-0 max-md:p-4"><div className="mx-auto max-w-[1500px]">{children}</div></main></>;
}
