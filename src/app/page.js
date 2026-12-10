"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase, CATEGORIES, CAT_STYLE } from "@/lib/supabase";
import SkillCard from "@/components/SkillCard";
const STEPS = [["Create your profile", "Sign up with your email and tell others who you are."], ["List your skills", "Add what you can teach and what you want to learn."], ["Find a match", "Search and filter listings by category, level and availability."], ["Swap and complete", "Send a request, agree on a session, then mark the exchange completed."]];
const FEATURES = [["Peer-to-peer learning", "Learn from students in your own community, not from anonymous videos."], ["Free exchange", "Pay with your own knowledge instead of course fees."], ["Verified accounts", "Every listing and request comes from a registered user."], ["Organized tracking", "Follow incoming, outgoing and completed swaps in one dashboard."]];
export default function Home() {
  const [recent, setRecent] = useState([]); const [n, setN] = useState({ u: 0, s: 0, c: 0 });
  useEffect(() => {
    supabase.from("skills").select("*, profiles(display_name)").eq("kind", "teach").order("created_at", { ascending: false }).limit(6).then(({ data }) => setRecent(data || []));
    const cnt = (t, q) => { let r = supabase.from(t).select("*", { count: "exact", head: true }); return (q ? q(r) : r).then((x) => x.count || 0); };
    Promise.all([cnt("profiles"), cnt("skills"), cnt("swap_requests", (r) => r.eq("status", "completed"))]).then(([u, s, c]) => setN({ u, s, c }));
  }, []);
  return (<div className="space-y-14">
    <section className="grid items-center gap-8 rounded-lg bg-gradient-to-br from-ink via-[#1e3a5f] to-brand px-8 py-14 text-white md:grid-cols-2">
      <div><p className="mb-3 inline-block rounded-full border border-white/30 px-3 py-1 text-xs text-slate-200">Free for every student</p>
        <h1 className="text-4xl leading-tight !text-white md:text-5xl">Trade skills.<br />Learn anything.</h1>
        <p className="mt-4 max-w-md text-slate-200">Teach what you know, learn what you need. SkillSwap connects students for free, organized peer-to-peer exchange.</p>
        <div className="mt-7 flex flex-wrap gap-3"><Link href="/explore" className="rounded bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-slate-100">Browse skills</Link><Link href="/login" className="rounded border border-white/50 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10">Create an account</Link></div></div>
      <svg viewBox="0 0 420 320" className="mx-auto w-full max-w-md" aria-hidden="true">
        <rect x="10" y="20" width="210" height="140" rx="10" fill="#fff" /><circle cx="42" cy="54" r="15" fill="#16243a" /><rect x="66" y="44" width="110" height="9" rx="4" fill="#16243a" /><rect x="66" y="61" width="64" height="7" rx="3" fill="#94a3b8" />
        <rect x="26" y="92" width="170" height="7" rx="3" fill="#cbd5e1" /><rect x="26" y="108" width="130" height="7" rx="3" fill="#cbd5e1" /><rect x="26" y="128" width="70" height="20" rx="10" fill="#dbeafe" />
        <rect x="200" y="160" width="210" height="140" rx="10" fill="#fff" /><circle cx="232" cy="194" r="15" fill="#e8a317" /><rect x="256" y="184" width="110" height="9" rx="4" fill="#16243a" /><rect x="256" y="201" width="64" height="7" rx="3" fill="#94a3b8" />
        <rect x="216" y="232" width="170" height="7" rx="3" fill="#cbd5e1" /><rect x="216" y="248" width="130" height="7" rx="3" fill="#cbd5e1" /><rect x="216" y="268" width="70" height="20" rx="10" fill="#fef3c7" />
        <circle cx="210" cy="160" r="28" fill="#e8a317" stroke="#fff" strokeWidth="4" /><text x="210" y="171" textAnchor="middle" fontSize="30" fill="#fff">⇄</text></svg>
    </section>
    <section className="grid gap-4 sm:grid-cols-3">{[["Registered students", n.u, "border-t-brand"], ["Skills listed", n.s, "border-t-amber"], ["Swaps completed", n.c, "border-t-sky-600"]].map(([l, v, c]) => <div key={l} className={`card border-t-4 text-center ${c}`}><p className="text-4xl font-bold text-ink">{v}</p><p className="text-sm text-slate-500">{l}</p></div>)}</section>
    <section><h2 className="mb-1 text-2xl">How it works</h2><p className="mb-5 text-slate-600">Four steps from sign-up to a completed exchange.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{STEPS.map(([t, d], i) => <div key={t} className="card"><span className={`mb-3 flex h-9 w-9 items-center justify-center rounded-full text-sm text-white ${["bg-ink", "bg-brand", "bg-amber", "bg-sky-600"][i]}`}>{i + 1}</span><h3 className="mb-1">{t}</h3><p className="text-sm text-slate-600">{d}</p></div>)}</div></section>
    <section><h2 className="mb-5 text-2xl">Skill categories</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{CATEGORIES.map((c) => <Link key={c} href={`/explore?cat=${encodeURIComponent(c)}`} className="card flex items-center gap-3 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-ink"><span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${CAT_STYLE[c]}`}>{c[0]}</span>{c}</Link>)}</div></section>
    <section><div className="mb-5 flex items-end justify-between"><h2 className="text-2xl">Recently listed skills</h2><Link href="/explore" className="text-sm text-ink underline">View all</Link></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{recent.map((s) => <SkillCard key={s.id} s={s} />)}{!recent.length && <p className="text-slate-500">No skills have been listed yet. Log in and add the first skill you can teach.</p>}</div></section>
    <section><h2 className="mb-5 text-2xl">Why SkillSwap</h2><div className="grid gap-4 sm:grid-cols-2">{FEATURES.map(([t, d], i) => <div key={t} className={`card border-l-4 ${["border-l-brand", "border-l-amber", "border-l-sky-600", "border-l-ink"][i]}`}><h3 className="mb-1">{t}</h3><p className="text-sm text-slate-600">{d}</p></div>)}</div></section>
    <section className="rounded-lg bg-gradient-to-r from-brand to-ink px-8 py-10 text-center text-white"><h2 className="text-2xl !text-white">Ready to start swapping?</h2><p className="mx-auto mt-2 max-w-md text-slate-100">Create a free account, list one skill you can teach, and send your first swap request today.</p><Link href="/login" className="mt-5 inline-block rounded bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-slate-100">Create your account</Link></section>
  </div>);
}