"use client";
import { useEffect, useState } from "react";
import { supabase, friendly } from "@/lib/supabase";
export default function SwapModal({ target, user, onClose, onDone }) {
  const [mine, setMine] = useState([]); const [offer, setOffer] = useState(""); const [msg, setMsg] = useState(""); const [err, setErr] = useState(null); const [busy, setBusy] = useState(false);
  useEffect(() => { supabase.from("skills").select("*").eq("user_id", user.id).eq("kind", "teach").then(({ data }) => setMine(data || [])); }, [user]);
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  const send = async (e) => {
    e.preventDefault(); setBusy(true); setErr(null);
    const { error } = await supabase.from("swap_requests").insert({ requester_id: user.id, receiver_id: target.user_id, requested_skill_id: target.id, offered_skill_id: offer || null, message: msg });
    setBusy(false); if (error) return setErr(friendly(error.message)); onDone("Swap request sent. You can track it under Dashboard → Swap requests."); onClose();
  };
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-labelledby="swap-title" onClick={onClose}>
      <form onSubmit={send} onClick={(e) => e.stopPropagation()} className="card w-full max-w-md space-y-3">
        <h2 id="swap-title" className="text-lg">Propose a swap</h2>
        <p className="text-sm text-slate-600">You are asking to learn <b>{target.title}</b>. Offer a skill in return to improve your chances.</p>
        <label className="block text-sm font-medium">Skill you will teach in return
          <select autoFocus className="inp mt-1 font-normal" value={offer} onChange={(e) => setOffer(e.target.value)}><option value="">Open offer (no specific skill)</option>{mine.map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}</select></label>
        <label className="block text-sm font-medium">Message (optional)
          <textarea className="inp mt-1 font-normal" rows={3} maxLength={300} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Describe the exchange you are proposing" /></label>
        <p className="text-right text-xs text-slate-500">{msg.length}/300</p>
        {mine.length === 0 && <p className="text-xs text-slate-500">Tip: add a skill you can teach under Dashboard → My skills.</p>}
        {err && <p role="alert" className="text-sm text-red-700">{err}</p>}
        <div className="flex justify-end gap-2"><button type="button" className="btn2" onClick={onClose}>Cancel (Esc)</button><button type="submit" className="btn" disabled={busy}>{busy ? "Sending…" : "Send request"}</button></div>
      </form></div>
  );
}
