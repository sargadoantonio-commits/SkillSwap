"use client";
import { useState } from "react";
import { supabase, friendly } from "@/lib/supabase";
export default function Login() {
  const [mode, setMode] = useState("login"); const [f, setF] = useState({ email: "", password: "", name: "" }); const [msg, setMsg] = useState(null); const [busy, setBusy] = useState(false); const [show, setShow] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setMsg(null);
    if (f.password.length < 6) return setMsg({ err: true, t: "Your password needs at least 6 characters." });
    setBusy(true);
    const { data, error } = mode === "login" ? await supabase.auth.signInWithPassword({ email: f.email, password: f.password })
      : await supabase.auth.signUp({ email: f.email, password: f.password, options: { data: { display_name: f.name } } });
    setBusy(false);
    if (error) return setMsg({ err: true, t: friendly(error.message) });
    if (mode === "login" || data?.session) location.href = "/dashboard"; else setMsg({ t: "Account created. Check your email to confirm, then log in." });
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const lab = "block text-sm font-medium";
  return (
    <div className="mx-auto grid max-w-3xl overflow-hidden rounded border border-slate-200 bg-white shadow-sm md:grid-cols-2">
      <div className="hidden bg-ink p-8 text-white md:block"><h2 className="text-2xl !text-white">SkillSwap</h2><p className="mt-3 text-sm text-slate-200">Teach what you know. Learn what you need. A registered email keeps every exchange accountable.</p>
        <ul className="mt-6 space-y-2 text-sm text-slate-200"><li>Free for every student</li><li>Search by category, level and availability</li><li>Track every swap in one dashboard</li></ul></div>
      <form onSubmit={submit} className="space-y-4 p-8" noValidate>
        <h1 className="text-xl">{mode === "login" ? "Log in to your account" : "Create your account"}</h1>
        {mode === "register" && <label className={lab}>Full name<input className="inp mt-1 font-normal" autoComplete="name" required value={f.name} onChange={set("name")} /></label>}
        <label className={lab}>Email address<input className="inp mt-1 font-normal" type="email" autoComplete="email" required placeholder="name@dnsc.edu.ph" value={f.email} onChange={set("email")} /></label>
        <label className={lab}>Password<span className="relative mt-1 block"><input className="inp pr-16 font-normal" type={show ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} required value={f.password} onChange={set("password")} />
          <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-600 underline" onClick={() => setShow(!show)} aria-pressed={show}>{show ? "Hide" : "Show"}</button></span>
          {mode === "register" && <span className="mt-1 block text-xs font-normal text-slate-500">Use at least 6 characters.</span>}</label>
        {msg && <p role="alert" className={msg.err ? "text-sm text-red-700" : "text-sm text-green-800"}>{msg.t}</p>}
        <button type="submit" className="btn w-full" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Log in" : "Sign up"}</button>
        <button type="button" className="text-sm text-slate-600 underline" onClick={() => { setMode(mode === "login" ? "register" : "login"); setMsg(null); }}>{mode === "login" ? "New here? Create an account" : "Already registered? Log in"}</button>
      </form></div>);
}
