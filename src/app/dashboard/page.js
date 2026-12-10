"use client";
import { useEffect, useState, useCallback } from "react";
import { supabase, useUser, CATEGORIES, LEVELS } from "@/lib/supabase";
const blank = { kind: "teach", title: "", category: CATEGORIES[0], level: LEVELS[0], availability: "", description: "" };
const TABS = [["overview", "Overview"], ["skills", "My skills"], ["requests", "Swap requests"], ["history", "Completed swaps"], ["profile", "Profile"]];
const BADGE = { pending: "bg-amber/15 text-amber", accepted: "bg-blue-50 text-blue-700", declined: "bg-red-50 text-red-700", completed: "bg-green-50 text-green-700" };
export default function Dashboard() {
  const user = useUser();
  const [tab, setTab] = useState("overview"); const [skills, setSkills] = useState([]); const [reqs, setReqs] = useState([]);
  const [form, setForm] = useState(blank); const [editId, setEditId] = useState(null); const [note, setNote] = useState(null); const [profile, setProfile] = useState({ display_name: "", bio: "", avatar_url: "" });
  const load = useCallback(async () => {
    const a = await supabase.from("skills").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
    const b = await supabase.from("swap_requests").select("*, req:profiles!requester_id(display_name), rec:profiles!receiver_id(display_name), wanted:skills!requested_skill_id(title), offered:skills!offered_skill_id(title)").order("created_at", { ascending: false });
    const p = await supabase.from("profiles").select("*").eq("id", user.id).single();
    setSkills(a.data || []); setReqs(b.data || []); if (p.data) setProfile(p.data);
  }, [user]);
  useEffect(() => { if (user) load(); }, [user, load]);
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(null), 5000); return () => clearTimeout(t); }, [note]);
  if (user === undefined) return <p aria-live="polite">Loading your dashboard…</p>;
  if (!user) return <p>Please <a className="underline" href="/login">log in</a> to see your dashboard.</p>;
  const ok = (error, t) => { setNote(error ? { err: true, t: error.message } : { t }); if (!error) load(); };
  const save = async () => {
    if (!form.title.trim()) return setNote({ err: true, t: "Add a skill title first." });
    const { id, profiles, created_at, user_id, ...vals } = form;
    const res = editId ? await supabase.from("skills").update(vals).eq("id", editId) : await supabase.from("skills").insert({ ...vals, user_id: user.id });
    ok(res.error, editId ? "Skill updated." : "Skill added."); if (!res.error) { setForm(blank); setEditId(null); }
  };
  const del = async (id) => ok((await supabase.from("skills").delete().eq("id", id)).error, "Skill deleted.");
  const setStatus = async (id, status) => ok((await supabase.from("swap_requests").update({ status }).eq("id", id)).error, `Request ${status}.`);
  const cancel = async (id) => ok((await supabase.from("swap_requests").delete().eq("id", id)).error, "Request cancelled.");
  const saveProfile = async () => ok((await supabase.from("profiles").update({ display_name: profile.display_name, bio: profile.bio }).eq("id", user.id)).error, "Profile saved.");
  const upload = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    const path = `${user.id}/avatar-${Date.now()}.${file.name.split(".").pop()}`;
    const up = await supabase.storage.from("avatars").upload(path, file, { upsert: true }); if (up.error) return ok(up.error);
    const url = supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl;
    ok((await supabase.from("profiles").update({ avatar_url: url }).eq("id", user.id)).error, "Photo updated.");
  };
  const f = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const inc = reqs.filter((r) => r.receiver_id === user.id), out = reqs.filter((r) => r.requester_id === user.id);
  const stats = [["My skills", skills.length], ["Pending requests received", inc.filter((r) => r.status === "pending").length], ["Active swaps", reqs.filter((r) => r.status === "accepted").length], ["Completed swaps", reqs.filter((r) => r.status === "completed").length]];
  const Table = ({ rows, mine }) => rows.length ? (
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-slate-200 text-xs text-slate-500"><tr><th className="py-2 pr-3">{mine ? "From" : "To"}</th><th className="pr-3">Wants</th><th className="pr-3">Offers</th><th className="pr-3">Status</th><th>Action</th></tr></thead>
      <tbody>{rows.map((r) => (<tr key={r.id} className="border-b border-slate-100 align-top">
        <td className="py-3 pr-3 font-medium text-ink">{mine ? r.req?.display_name : r.rec?.display_name}{r.message && <p className="max-w-[200px] text-xs font-normal text-slate-500">{r.message}</p>}</td>
        <td className="pr-3">{r.wanted?.title}</td><td className="pr-3">{r.offered?.title || "Open offer"}</td>
        <td className="pr-3"><span className={`rounded px-2 py-0.5 text-xs capitalize ${BADGE[r.status]}`}>{r.status}</span></td>
        <td><div className="flex flex-wrap gap-1">
          {mine && r.status === "pending" && <><button className="btn !px-2 !py-1" onClick={() => setStatus(r.id, "accepted")}>Accept</button><button className="btn2 !px-2 !py-1" onClick={() => confirm("Decline this request? The sender will see it as declined.") && setStatus(r.id, "declined")}>Decline</button></>}
          {r.status === "accepted" && <button className="btn !px-2 !py-1" onClick={() => setStatus(r.id, "completed")}>Mark completed</button>}
          {!mine && r.status === "pending" && <button className="btn2 !px-2 !py-1" onClick={() => confirm("Cancel this request?") && cancel(r.id)}>Cancel</button>}</div></td></tr>))}</tbody></table></div>
  ) : <p className="text-sm text-slate-500">Nothing here yet.</p>;
  return (<div className="grid gap-6 md:grid-cols-[210px_1fr]">
    <aside className="card h-fit space-y-1 !p-2"><p className="px-3 py-2 text-sm font-semibold text-ink">{profile.display_name || "My account"}</p>
      {TABS.map(([k, l]) => <button key={k} onClick={() => { setTab(k); setNote(null); }} className={`block w-full rounded px-3 py-2 text-left text-sm ${tab === k ? "bg-ink text-white" : "text-slate-700 hover:bg-mint"}`}>{l}</button>)}</aside>
    <section className="space-y-5">
      {note && <p role="alert" className={`rounded border px-3 py-2 text-sm ${note.err ? "border-red-200 bg-red-50 text-red-800" : "border-green-200 bg-green-50 text-green-800"}`}>{note.t}</p>}
      {tab === "overview" && <>
        <div className="rounded-lg bg-gradient-to-r from-ink to-brand p-6 text-white"><h1 className="text-2xl !text-white">Welcome back{profile.display_name ? `, ${profile.display_name}` : ""}</h1><p className="mt-1 text-sm text-slate-200">Manage your skills, review swap requests and track your completed exchanges.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([l, v], i) => <div key={l} className={`card border-t-4 ${["border-t-ink", "border-t-amber", "border-t-sky-600", "border-t-brand"][i]}`}><p className="text-3xl font-semibold text-ink">{v}</p><p className="text-xs text-slate-500">{l}</p></div>)}</div>
        <div className="card"><h2 className="mb-3 text-lg">Recent requests</h2><Table rows={reqs.slice(0, 5)} mine={false} /></div></>}
      {tab === "skills" && <>
        <h1 className="text-2xl">My skills</h1>
        <div className="card grid gap-3 sm:grid-cols-2"><h2 className="text-lg sm:col-span-2">{editId ? "Edit skill" : "Add a skill"}</h2>
          <select className="inp" aria-label="Skill type" value={form.kind} onChange={f("kind")}><option value="teach">I can teach this</option><option value="learn">I want to learn this</option></select>
          <input className="inp" placeholder="Skill title" aria-label="Skill title" value={form.title} onChange={f("title")} />
          <select className="inp" aria-label="Category" value={form.category} onChange={f("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          <select className="inp" aria-label="Level" value={form.level} onChange={f("level")}>{LEVELS.map((c) => <option key={c}>{c}</option>)}</select>
          <input className="inp" placeholder="Availability (e.g. weekends)" aria-label="Availability (e.g. weekends)" value={form.availability || ""} onChange={f("availability")} />
          <input className="inp" placeholder="Short description" aria-label="Short description" value={form.description || ""} onChange={f("description")} />
          <div className="flex gap-2 sm:col-span-2"><button className="btn" onClick={save}>{editId ? "Save changes" : "Add skill"}</button>{editId && <button className="btn2" onClick={() => { setEditId(null); setForm(blank); }}>Cancel</button>}</div></div>
        <div className="card overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-slate-200 text-xs text-slate-500"><tr><th className="py-2">Skill</th><th>Type</th><th>Category</th><th>Level</th><th>Actions</th></tr></thead>
          <tbody>{skills.map((s) => <tr key={s.id} className="border-b border-slate-100"><td className="py-3 font-medium text-ink">{s.title}</td><td>{s.kind === "teach" ? "Teaching" : "Learning"}</td><td>{s.category}</td><td>{s.level}</td>
            <td className="space-x-1"><button className="btn2 !px-2 !py-1" onClick={() => { setEditId(s.id); setForm(s); }}>Edit</button><button className="btn2 !px-2 !py-1" onClick={() => confirm("Delete this skill?") && del(s.id)}>Delete</button></td></tr>)}</tbody></table>
          {!skills.length && <p className="pt-3 text-sm text-slate-500">No skills yet. Add one above.</p>}</div></>}
      {tab === "requests" && <><h1 className="text-2xl">Swap requests</h1>
        <div className="card"><h2 className="mb-3 text-lg">Incoming</h2><Table rows={inc.filter((r) => r.status !== "completed")} mine /></div>
        <div className="card"><h2 className="mb-3 text-lg">Outgoing</h2><Table rows={out.filter((r) => r.status !== "completed")} mine={false} /></div></>}
      {tab === "history" && <><h1 className="text-2xl">Completed swaps</h1><div className="card"><Table rows={reqs.filter((r) => r.status === "completed")} mine={false} /></div></>}
      {tab === "profile" && <><h1 className="text-2xl">Profile</h1>
        <div className="card max-w-lg space-y-3">
          <div className="flex items-center gap-4">{profile.avatar_url ? <img src={profile.avatar_url} alt="Profile" className="h-16 w-16 rounded-full object-cover" /> : <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-xl text-white">{(profile.display_name || "?")[0]}</span>}
            <label className="btn2 cursor-pointer">Upload photo<input type="file" accept="image/*" className="hidden" onChange={upload} /></label></div>
          <label className="block text-sm">Display name<input className="inp mt-1" value={profile.display_name || ""} onChange={(e) => setProfile({ ...profile, display_name: e.target.value })} /></label>
          <label className="block text-sm">Short bio<textarea className="inp mt-1" rows={3} value={profile.bio || ""} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} /></label>
          <button className="btn" onClick={saveProfile}>Save profile</button></div></>}
    </section></div>);
}
