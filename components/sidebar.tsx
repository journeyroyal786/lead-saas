"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Building2, Database, FileUp, Gauge, Settings, ShieldCheck, Target } from "lucide-react";
const links = [
  { href: "/", label: "Overview", icon: Gauge },
  { href: "/campaigns", label: "Campaigns", icon: Target },
  { href: "/leads", label: "Lead database", icon: Building2 },
  { href: "/sources", label: "Sources", icon: Database },
  { href: "/import", label: "Import data", icon: FileUp },
  { href: "/compliance", label: "Compliance", icon: ShieldCheck },
  { href: "/settings", label: "Settings", icon: Settings }
];
export function Sidebar() {
  const path = usePathname();
  return <aside className="w-full bg-[#101828] text-white md:w-64 md:min-h-screen md:p-5 p-4">
    <div className="mb-7 flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500 font-bold">LI</div><div><div className="font-bold">Lead Intelligence</div><div className="text-xs text-slate-400">Enrichment workspace</div></div></div>
    <nav className="flex flex-wrap gap-1 md:block">{links.map(({href,label,icon:Icon})=><Link key={href} href={href} className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${path===href ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"}`}><Icon size={17}/>{label}</Link>)}</nav>
    <div className="mt-8 hidden rounded-xl border border-white/10 p-3 md:block"><div className="flex items-center gap-2 text-sm"><Activity size={16} className="text-emerald-400"/> System status</div><p className="mt-2 text-xs text-slate-400">Starter environment · providers not connected</p></div>
  </aside>;
}
