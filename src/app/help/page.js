const FAQ = [
  ["How does a skill swap work?", "Find a skill on Explore, choose Propose a swap, and offer one of your own skills in return. The other student accepts or declines. After your session, either of you can mark it completed."],
  ["Do I need an account?", "You can browse without one. To list skills or send requests you need a registered email, which keeps every exchange accountable."],
  ["Can I change or delete my skills?", "Yes. Go to Dashboard → My skills to edit or delete any listing. Deleting asks you to confirm first."],
  ["I sent a request by mistake. Can I take it back?", "Yes. While a request is still pending, open Dashboard → Swap requests and choose Cancel."],
  ["Where can I see my past swaps?", "Dashboard → Completed swaps lists every exchange you finished."],
  ["Which keyboard shortcuts are available?", "Press Tab to move between controls, Enter to submit a form, and Esc to close the swap pop-up. Use the Skip to main content link at the top of every page to jump past the menu."],
];
export const metadata = { title: "Help · SkillSwap" };
export default function Help() {
  return (<div className="mx-auto max-w-2xl">
    <h1 className="text-3xl">Help and FAQ</h1><p className="mb-6 mt-1 text-slate-600">Quick answers about using SkillSwap.</p>
    <div className="space-y-3">{FAQ.map(([q, a]) => <details key={q} className="card group"><summary className="cursor-pointer font-medium text-ink">{q}</summary><p className="mt-2 text-sm text-slate-600">{a}</p></details>)}</div>
  </div>);
}
