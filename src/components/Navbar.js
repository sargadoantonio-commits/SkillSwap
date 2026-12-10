"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabase, useUser } from "@/lib/supabase";
export default function Navbar() {
  const user = useUser(); const path = usePathname();
  const link = "text-sm font-medium text-slate-600 hover:text-ink";
  const L = ({ href, children, cls = "" }) => <Link href={href} aria-current={path === href ? "page" : undefined} className={`${link} ${cls} ${path === href ? "!text-ink underline decoration-amber decoration-2 underline-offset-8" : ""}`}>{children}</Link>;
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3.5">
        <Link href="/" className="mr-auto flex items-center gap-2 text-xl font-bold tracking-tight text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded bg-ink text-white">S</span>SkillSwap</Link>
        <L href="/" cls="hidden sm:block">Home</L>
        <L href="/explore">Explore</L><L href="/help">Help</L>
        {user ? (<>
          <L href="/dashboard">Dashboard</L>
          <button className="btn2" onClick={() => supabase.auth.signOut().then(() => (location.href = "/"))}>Log out</button>
        </>) : (<><Link href="/login" className={link}>Log in</Link><Link href="/login" className="btn !bg-brand hover:!bg-brand/90">Get started</Link></>)}
      </nav>
    </header>
  );
}
