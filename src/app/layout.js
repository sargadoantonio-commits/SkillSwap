import "./globals.css";
import Link from "next/link";
import Navbar from "@/components/Navbar";
export const metadata = { title: "SkillSwap", description: "A student skill exchange platform" };
export default function RootLayout({ children }) {
  const h = "mb-3 text-sm font-semibold text-white"; const a = "block py-1 text-slate-300 hover:text-white";
  return (<html lang="en"><body className="flex min-h-screen flex-col"><a href="#main" className="skip">Skip to main content</a><Navbar />
    <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">{children}</main>
    <footer className="mt-10 border-t-4 border-brand bg-ink text-sm text-slate-300"><div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3">
      <div><p className="mb-3 text-lg font-bold text-white">SkillSwap</p><p>A peer-to-peer platform where students trade skills and learn from each other.</p></div>
      <div><p className={h}>Platform</p><Link className={a} href="/explore">Explore skills</Link><Link className={a} href="/login">Create an account</Link><Link className={a} href="/dashboard">Dashboard</Link><Link className={a} href="/help">Help and FAQ</Link></div>
      <div><p className={h}>About</p><p>IT 415 Final Project</p><p>BSIT 4E, Institute of Computing</p><p>Davao del Norte State College</p></div></div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">© 2026 SkillSwap. Built with Next.js, Supabase and Vercel.</div></footer>
  </body></html>);
}
