import Link from "next/link";
import { ArrowLeft, Bookmark, Brain, CalendarDays, CircleHelp, GraduationCap, LayoutDashboard, StickyNote } from "lucide-react";
import type { FormEvent, ReactNode } from "react";

const items = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "AI Tutor", href: "/tutor", icon: Brain },
  { label: "Smart Notes", href: "/notes", icon: StickyNote },
  { label: "Quiz Generator", href: "/quiz", icon: CircleHelp },
  { label: "Study Planner", href: "/planner", icon: CalendarDays },
  { label: "Saved Materials", href: "/saved", icon: Bookmark },
];

export function ToolLayout({ title, description, eyebrow, active, children }: { title: string; description: string; eyebrow: string; active: string; children: ReactNode }) {
  return <div className="min-h-screen lg:flex">
    <aside className="hidden w-[252px] shrink-0 border-r border-[var(--line)] bg-white px-5 py-7 lg:flex lg:flex-col">
      <Link href="/" className="mb-10 flex items-center gap-3 px-2"><div className="grid size-10 place-items-center rounded-xl bg-blue-600 text-white"><GraduationCap size={22} /></div><div><div className="text-[15px] font-bold tracking-tight text-slate-800">Studywise</div><div className="mt-0.5 text-[11px] text-slate-400">AI STUDENT ASSISTANT</div></div></Link>
      <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Workspace</div><nav className="space-y-1" aria-label="Main navigation">{items.map(({ label, href, icon: Icon }) => <Link key={href} href={href} aria-current={active === href ? "page" : undefined} className={`sidebar-link flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium ${active === href ? "bg-blue-50 text-blue-700" : "text-slate-500"}`}><Icon size={17} /><span>{label}</span></Link>)}</nav>
      <Link href="/" className="mt-auto flex items-center gap-2 px-3 py-3 text-xs font-medium text-slate-400 hover:text-blue-600"><ArrowLeft size={15} /> Back to dashboard</Link>
    </aside>
    <main className="min-w-0 flex-1"><header className="flex h-[70px] items-center justify-between border-b border-[var(--line)] bg-white px-5 sm:px-8 lg:px-10"><Link href="/" className="flex items-center gap-3 lg:hidden"><div className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white"><GraduationCap size={20} /></div><span className="text-sm font-bold text-slate-800">Studywise</span></Link><div className="hidden text-[13px] text-slate-400 lg:block">Workspace <span className="px-2 text-slate-300">/</span><span className="font-medium text-slate-600">{title}</span></div><Link href="/saved" className="grid size-9 place-items-center rounded-full border border-slate-200 text-slate-500 hover:text-blue-600" aria-label="Saved materials"><Bookmark size={16} /></Link></header>
      <div className="mx-auto max-w-5xl px-5 pb-28 pt-8 sm:px-8 lg:px-10 lg:pt-10"><div className="mb-8"><p className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-blue-600">{eyebrow}</p><h1 className="text-3xl font-bold tracking-tight text-slate-800">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p></div>{children}</div>
      <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-slate-200 bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur lg:hidden" aria-label="Mobile navigation">{items.filter(item => item.href !== "/").map(({ label, href, icon: Icon }) => <Link key={href} href={href} aria-current={active === href ? "page" : undefined} className={`flex flex-col items-center gap-1 py-1 text-[9px] font-medium ${active === href ? "text-blue-600" : "text-slate-500"}`}><Icon size={17} />{label === "Quiz Generator" ? "Quiz" : label === "Study Planner" ? "Planner" : label.replace(" Materials", "")}</Link>)}</nav>
    </main>
  </div>;
}

export function FormCard({ children, onSubmit, busy, button, disabled = false }: { children: ReactNode; onSubmit: (event: FormEvent<HTMLFormElement>) => void; busy: boolean; button: string; disabled?: boolean }) {
  return <form onSubmit={onSubmit} className="soft-shadow rounded-2xl border border-slate-100 bg-white p-5 sm:p-7"><div className="space-y-5">{children}</div><button disabled={busy || disabled} className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">{busy ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Working on it…</> : button}</button></form>;
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) { return <label className="block text-sm font-semibold text-slate-700">{label}<div className="mt-2 font-normal">{children}</div>{hint && <span className="mt-1.5 block text-xs font-normal text-slate-400">{hint}</span>}</label>; }

export const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50";
