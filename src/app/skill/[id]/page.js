"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase, useUser } from "@/lib/supabase";
import SwapModal from "@/components/SwapModal";
export default function SkillDetail() {
  const { id } = useParams(); const user = useUser();
  const [s, setS] = useState(null); const [others, setOthers] = useState([]); const [open, setOpen] = useState(false); const [note, setNote] = useState(""); const [missing, setMissing] = useState(false);
  useEffect(() => {
    supabase.from("skills").select("*, profiles(display_name, bio, avatar_url)").eq("id", id).single().then(({ data }) => {
      if (!data) return setMissing(true); setS(data);
      supabase.from("skills").select("*").eq("user_id", data.user_id).neq("id", id).then((r) => setOthers(r.data || []));
    });
  }, [id]);
  if (missing) return <p>This skill was not found. <Link href="/explore" className="underline">Back to Explore</Link></p>;
  if (!s) return <p>Loading…</p>;
  const p = s.profiles || {};
  return (<div className="grid gap-6 md:grid-cols-[1fr_300px]">
    <section className="card space-y-3">
      <Link href="/explore" className="text-sm text-slate-500 underline">← Back to Explore</Link>
      <h1 className="text-3xl">{s.title}</h1>
      <div className="flex flex-wrap gap-2 text-xs"><span className="rounded border px-2 py-0.5">{s.category}</span><span className="rounded border px-2 py-0.5">{s.level}</span><span className="rounded border px-2 py-0.5">{s.kind === "teach" ? "Offered" : "Wanted"}</span></div>
      <p className="text-slate-700">{s.description || "No description provided."}</p>
      <p className="text-sm text-slate-500">Availability: {s.availability || "Flexible"}</p>
      {note && <p role="alert" className="rounded border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">{note}</p>}
      {user && user.id !== s.user_id && <button className="btn" onClick={() => setOpen(true)}>Propose a swap</button>}
      {!user && <Link href="/login" className="btn">Log in to propose a swap</Link>}
    </section>
    <aside className="card space-y-3 h-fit">
      <div className="flex items-center gap-3">
        {p.avatar_url ? <img src={p.avatar_url} alt="" className="h-12 w-12 rounded-full object-cover" /> : <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white">{(p.display_name || "?")[0]}</span>}
        <div><p className="font-semibold text-ink">{p.display_name}</p><p className="text-xs text-slate-500">Student</p></div></div>
      <p className="text-sm text-slate-600">{p.bio || "This student has not added a bio yet."}</p>
      <h2 className="text-sm">Other skills</h2>
      <ul className="space-y-1 text-sm">{others.map((o) => <li key={o.id}><Link href={`/skill/${o.id}`} className="underline">{o.title}</Link> <span className="text-slate-500">({o.kind === "teach" ? "teaches" : "wants"})</span></li>)}{!others.length && <li className="text-slate-500">None listed.</li>}</ul>
    </aside>
    {open && <SwapModal target={s} user={user} onClose={() => setOpen(false)} onDone={setNote} />}
  </div>);
}
