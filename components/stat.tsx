export function Stat({label,value,change,icon}: {label:string;value:string;change?:string;icon?:string}) {
 return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex justify-between text-sm text-slate-500"><span>{label}</span><span>{icon??"↗"}</span></div><div className="mt-2 text-3xl font-semibold tracking-tight">{value}</div>{change&&<div className="mt-2 text-xs text-emerald-600">{change}</div>}</div>
}
