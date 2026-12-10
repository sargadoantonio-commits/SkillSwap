"use client";
import { useEffect, useState } from "react";
import { supabase, useUser, CATEGORIES, LEVELS } from "@/lib/supabase";
import SkillCard from "@/components/SkillCard";
import SwapModal from "@/components/SwapModal";
export default function Explore() {
  const user = useUser();
  const [q, setQ] = useState(""); const [cat, setCat] = useState(""); const [lvl, setLvl] = useState(""); const [av, setAv] = useState("");
  const [loading, setLoading] = useState(true); const [rows, setRows] = useState([]); const [target, setTarget] = useState(null); const [note, setNote] = useState("");
  useEffect(() => { const c = new URLSearchParams(location.search).get("cat"); if (c) setCat(c); }, []);
  useEffect(() => {
    setLoading(true); let r = supabase.from("skills").select("*, profiles(display_name)").eq("kind", "teach").order("created_at", { ascending: false });
    if (q) r = r.ilike("title", `%${q}%`); if (cat) r = r.eq("category", cat); if (lvl) r = r.eq("level", lvl); if (av) r = r.ilike("availability", `%${av}%`);
    r.then(({ data }) => { setRows(data || []); setLoading(false); });
  }, [q, cat, lvl, av]);
  return (<>
    <h1 className="text-3xl">Explore skills</h1><p className="mb-6 text-slate-600">Find a student who can teach what you want to learn.</p>
    <div className="grid gap-6 md:grid-cols-[230px_1fr]">
      <aside className="card h-fit space-y-3"><h2 className="text-sm">Search and filter</h2>
        <input className="inp" placeholder="Search by keyword" aria-label="Search by keyword" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="inp" aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value)}><option value="">All categories</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        <select className="inp" aria-label="Level" value={lvl} onChange={(e) => setLvl(e.target.value)}><option value="">Any level</option>{LEVELS.map((c) => <option key={c}>{c}</option>)}</select>
        <input className="inp" placeholder="Availability" aria-label="Availability" value={av} onChange={(e) => setAv(e.target.value)} />
        <button className="btn2 w-full" onClick={() => { setQ(""); setCat(""); setLvl(""); setAv(""); }}>Clear filters</button></aside>
      <section>
        {note && <p role="alert" className="mb-3 rounded border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">{note}</p>}
        <p aria-live="polite" className="mb-3 text-sm text-slate-500">{loading ? "Searching…" : `${rows.length}`} skill{rows.length === 1 ? "" : "s"} found</p>
        <div className="grid gap-4 sm:grid-cols-2">{loading && [1, 2, 3, 4].map((i) => <div key={i} className="card h-36 animate-pulse bg-slate-100" />)}
          {!loading && rows.map((s) => (<SkillCard key={s.id} s={s}>
          {user && user.id !== s.user_id && <button className="btn mt-1" onClick={() => setTarget(s)}>Propose a swap</button>}
          {!user && <a href="/login" className="mt-1 text-sm text-ink underline">Log in to propose a swap</a>}</SkillCard>))}
          {!loading && !rows.length && <p className="text-slate-500">No skills match. Try clearing a filter.</p>}</div>
      </section>
    </div>
    {target && <SwapModal target={target} user={user} onClose={() => setTarget(null)} onDone={setNote} />}
  </>);
}
