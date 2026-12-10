import Link from "next/link";
import { CAT_STYLE } from "@/lib/supabase";
export default function SkillCard({ s, children }) {
  const name = s.profiles?.display_name || "";
  return (
    <div className="card flex flex-col gap-3 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${CAT_STYLE[s.category] || CAT_STYLE.Others}`}>{s.category}</span>
        <span className="text-xs text-slate-500">{s.level}</span>
      </div>
      <Link href={`/skill/${s.id}`} className="text-lg font-semibold leading-snug text-ink hover:underline">{s.title}</Link>
      {s.description && <p className="line-clamp-2 text-sm text-slate-600">{s.description}</p>}
      <div className="mt-auto flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
        {name && <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[11px] text-white">{name[0]}</span>}
        <span className="truncate">{name ? `${name} · ` : ""}{s.availability || "Flexible"}</span>
      </div>
      {children}
    </div>
  );
}
