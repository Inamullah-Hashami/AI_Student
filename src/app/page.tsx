"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight, BookOpen, Bookmark, Brain, CalendarDays, Check, ChevronRight,
  CircleHelp, Clock3, Flame, GraduationCap, LayoutDashboard, Plus, Sparkles,
  StickyNote, Target, TrendingUp,
} from "lucide-react";
import { getMaterials } from "@/lib/materials";
import type { SavedMaterial } from "@/lib/ai-types";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard, active: true },
  { label: "AI Tutor", href: "/tutor", icon: Brain },
  { label: "Smart Notes", href: "/notes", icon: StickyNote },
  { label: "Quiz Generator", href: "/quiz", icon: CircleHelp },
  { label: "Study Planner", href: "/planner", icon: CalendarDays },
  { label: "Saved Materials", href: "/saved", icon: Bookmark },
];

const actions = [
  { title: "Ask your AI tutor", detail: "Get a clear explanation of any topic", href: "/tutor", icon: Brain, tint: "bg-blue-50 text-blue-600", arrow: "text-blue-600" },
  { title: "Create smart notes", detail: "Turn a topic into organized notes", href: "/notes", icon: StickyNote, tint: "bg-violet-50 text-violet-600", arrow: "text-violet-600" },
  { title: "Practice a quiz", detail: "Check your understanding as you go", href: "/quiz", icon: CircleHelp, tint: "bg-amber-50 text-amber-600", arrow: "text-amber-600" },
  { title: "Plan your studies", detail: "Make a schedule that works for you", href: "/planner", icon: CalendarDays, tint: "bg-emerald-50 text-emerald-600", arrow: "text-emerald-600" },
];

export default function Dashboard() {
  const [materials, setMaterials] = useState<SavedMaterial[]>([]);
  const refreshMaterials = useCallback(() => setMaterials(getMaterials()), []);
  useEffect(() => {
    queueMicrotask(refreshMaterials);
    window.addEventListener("studywise-materials-changed", refreshMaterials);
    window.addEventListener("storage", refreshMaterials);
    return () => { window.removeEventListener("studywise-materials-changed", refreshMaterials); window.removeEventListener("storage", refreshMaterials); };
  }, [refreshMaterials]);
  return (
    <div className="min-h-screen lg:flex">
      <aside className="hidden w-[252px] shrink-0 border-r border-[var(--line)] bg-white px-5 py-7 lg:flex lg:flex-col">
        <Link href="/" className="mb-10 flex items-center gap-3 px-2" aria-label="AI Student Assistant home">
          <div className="grid size-10 place-items-center rounded-xl bg-blue-600 text-white"><GraduationCap size={22} /></div>
          <div><div className="text-[15px] font-bold tracking-tight">Studywise</div><div className="mt-0.5 text-[11px] text-slate-400">AI STUDENT ASSISTANT</div></div>
        </Link>
        <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Workspace</div>
        <nav className="space-y-1" aria-label="Main navigation">
          {navItems.map(({ label, href, icon: Icon, active }) => <Link key={label} href={href} aria-current={active ? "page" : undefined} className={`sidebar-link flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium ${active ? "bg-blue-50 text-blue-700" : "text-slate-500"}`}><Icon size={17} strokeWidth={1.9} /><span className="flex-1">{label}</span>{active && <span className="size-1.5 rounded-full bg-blue-600" />}</Link>)}
        </nav>
        <div className="mt-auto rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 p-4 text-white">
          <div className="mb-3 grid size-8 place-items-center rounded-lg bg-white/15"><Sparkles size={16} /></div>
          <p className="text-sm font-semibold">Make this your best semester.</p>
          <p className="mt-1 text-xs leading-5 text-blue-100">Small steps, steady progress. You’ve got this.</p>
          <div className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-blue-100"><span>Keep learning</span><ArrowRight size={13} /></div>
        </div>
        <div className="mt-5 flex items-center gap-3 border-t border-slate-100 px-1 pt-5">
          <div className="grid size-9 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">JS</div>
          <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-700">Student</p><p className="text-[10px] text-slate-400">Your learning space</p></div>
          <ChevronRight size={15} className="text-slate-400" />
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex h-[70px] items-center justify-between border-b border-[var(--line)] bg-white px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3 lg:hidden"><div className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white"><GraduationCap size={20} /></div><span className="text-sm font-bold">Studywise</span></div>
          <div className="hidden text-[13px] text-slate-400 lg:block">Workspace <span className="px-2 text-slate-300">/</span><span className="font-medium text-slate-600">Dashboard</span></div>
          <div className="flex items-center gap-3"><div className="hidden items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-700 sm:flex"><Flame size={14} /> Your learning journey</div><div className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white text-xs font-bold text-indigo-700">JS</div></div>
        </header>

        <div className="mx-auto max-w-[1180px] px-5 pb-12 pt-8 sm:px-8 lg:px-10 lg:pt-10">
          <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-blue-600">MONDAY, YOUR NEXT CHAPTER STARTS HERE</p><h1 className="text-[28px] font-bold tracking-[-.04em] text-slate-800 sm:text-[34px]">Good morning, Student <span className="inline-block origin-bottom-right animate-pulse">✦</span></h1><p className="mt-2 text-sm text-slate-500">A little progress today goes a long way. What are we learning?</p></div>
            <Link href="/tutor" className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:self-auto"><Plus size={17} /> Start a study session</Link>
          </section>

          <section className="mb-7 grid gap-4 sm:grid-cols-3" aria-label="Study overview">
            <div className="soft-shadow flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5"><div className="grid size-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><Clock3 size={19} /></div><div className="flex-1"><p className="text-xs text-slate-500">Study time this week</p><p className="mt-1 text-xl font-bold text-slate-800">0 <span className="text-sm font-medium text-slate-400">hours</span></p></div><TrendingUp size={16} className="text-slate-300" /></div>
            <div className="soft-shadow flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5"><div className="grid size-11 place-items-center rounded-xl bg-violet-50 text-violet-600"><Target size={19} /></div><div className="flex-1"><p className="text-xs text-slate-500">Materials created</p><p className="mt-1 text-xl font-bold text-slate-800">{materials.length} <span className="text-sm font-medium text-slate-400">items</span></p></div><BookOpen size={16} className="text-slate-300" /></div>
            <div className="soft-shadow flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5"><div className="grid size-11 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><Check size={19} /></div><div className="flex-1"><p className="text-xs text-slate-500">Your study streak</p><p className="mt-1 text-xl font-bold text-slate-800">Ready <span className="text-sm font-medium text-slate-400">when you are</span></p></div><Sparkles size={16} className="text-slate-300" /></div>
          </section>

          <section className="mb-7 overflow-hidden rounded-2xl bg-gradient-to-r from-[#eef2ff] via-[#f1f4ff] to-[#eff8ff] p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div className="max-w-xl"><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-indigo-600"><Sparkles size={14} /> YOUR PERSONAL STUDY SPACE</div><h2 className="text-lg font-bold text-slate-800 sm:text-xl">Curiosity looks good on you.</h2><p className="mt-1.5 text-sm leading-6 text-slate-500">Explore a tricky idea, make sense of your notes, or map out your week. Your AI study tools are ready when you are.</p></div><div className="hidden size-[88px] shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/70 text-indigo-500 sm:flex"><Brain size={38} strokeWidth={1.3} /></div></div>
          </section>

          <section className="mb-7"><div className="mb-4 flex items-end justify-between"><div><h2 className="text-base font-bold text-slate-800">Your study toolkit</h2><p className="mt-1 text-xs text-slate-400">Pick a tool and get started</p></div><Link href="/saved" className="hidden items-center gap-1 text-xs font-semibold text-blue-600 sm:flex">View saved materials <ArrowRight size={13} /></Link></div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{actions.map(({ title, detail, href, icon: Icon, tint, arrow }) => <Link key={title} href={href} className="group soft-shadow rounded-2xl border border-slate-100 bg-white p-4 transition hover:-translate-y-0.5 hover:border-blue-100"><div className="mb-4 flex items-center justify-between"><div className={`grid size-10 place-items-center rounded-xl ${tint}`}><Icon size={19} /></div><ArrowRight size={16} className={`${arrow} opacity-50 transition group-hover:translate-x-1 group-hover:opacity-100`} /></div><h3 className="text-sm font-bold text-slate-800">{title}</h3><p className="mt-1 text-xs leading-5 text-slate-400">{detail}</p></Link>)}</div>
          </section>

          <section className="soft-shadow rounded-2xl border border-slate-100 bg-white p-5 sm:p-6"><div className="mb-5 flex items-center justify-between"><div><h2 className="text-base font-bold text-slate-800">Pick up where you left off</h2><p className="mt-1 text-xs text-slate-400">Your recent study materials will show up here</p></div><Link href="/saved" aria-label="View all saved materials" className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-blue-600"><ArrowRight size={16} /></Link></div>{materials.length === 0 ? <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-5 py-8 text-center"><div className="mb-3 grid size-11 place-items-center rounded-full bg-white text-slate-400 shadow-sm"><BookOpen size={19} /></div><p className="text-sm font-semibold text-slate-600">Your study space is ready</p><p className="mt-1 max-w-sm text-xs leading-5 text-slate-400">Create notes, generate a quiz, or ask your tutor a question. Your saved materials will be waiting here.</p><Link href="/notes" className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:text-blue-600"><Plus size={14} /> Create your first material</Link></div> : <div className="space-y-2">{materials.slice(0, 3).map(material => <Link key={material.id} href="/saved" className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-blue-100 hover:bg-blue-50/40"><div className="grid size-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600"><BookOpen size={16} /></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-700">{material.title}</p><p className="mt-0.5 text-[11px] text-slate-400">{material.type} · {new Date(material.createdAt).toLocaleDateString()}</p></div><ChevronRight size={15} className="text-slate-300" /></Link>)}</div>}</section>
          <footer className="mt-8 flex flex-col justify-between gap-2 text-[11px] text-slate-400 sm:flex-row"><span>Made for curious minds. Keep showing up.</span><span>Studywise · AI Student Assistant</span></footer>
          <div className="h-4" />
        </div>
        <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-slate-200 bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur lg:hidden" aria-label="Mobile navigation">{navItems.filter(item => item.label !== "Dashboard" && item.label !== "Saved Materials").map(({ label, href, icon: Icon }) => <Link key={label} href={href} className="flex flex-col items-center gap-1 py-1 text-[9px] font-medium text-slate-500"><Icon size={17} />{label.replace(" Generator", "")}</Link>)}<Link href="/saved" className="flex flex-col items-center gap-1 py-1 text-[9px] font-medium text-slate-500"><Bookmark size={17} />Saved</Link></nav>
      </main>
    </div>
  );
}
