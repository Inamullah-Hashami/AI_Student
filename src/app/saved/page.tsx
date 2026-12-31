"use client";

import { useCallback, useEffect, useState } from "react";
import { Bookmark, BookOpen, CalendarDays, CircleHelp, Brain, StickyNote, Trash2 } from "lucide-react";
import { ToolLayout } from "@/components/tool-layout";
import { ResultView } from "@/components/result-view";
import { deleteMaterial, getMaterials } from "@/lib/materials";
import type { SavedMaterial, ToolKind } from "@/lib/ai-types";

const iconFor: Record<ToolKind, typeof Brain> = { tutor: Brain, notes: StickyNote, quiz: CircleHelp, planner: CalendarDays };
const labelFor: Record<ToolKind, string> = { tutor: "AI Tutor", notes: "Smart Notes", quiz: "Quiz", planner: "Study Plan" };

export default function SavedPage() {
  const [materials, setMaterials] = useState<SavedMaterial[]>([]); const [filter, setFilter] = useState<ToolKind | "all">("all"); const [openId, setOpenId] = useState<string | null>(null);
  const refresh = useCallback(() => setMaterials(getMaterials()), []);
  useEffect(() => { queueMicrotask(refresh); window.addEventListener("studywise-materials-changed", refresh); window.addEventListener("storage", refresh); return () => { window.removeEventListener("studywise-materials-changed", refresh); window.removeEventListener("storage", refresh); }; }, [refresh]);
  const visible = filter === "all" ? materials : materials.filter(material => material.type === filter);
  return <ToolLayout active="/saved" eyebrow="YOUR PERSONAL STUDY LIBRARY" title="Saved Materials" description="Keep your AI generated notes, quizzes, tutor explanations, and study plans together in one place.">
    <div className="mb-5 flex flex-wrap gap-2" aria-label="Filter saved materials">{(["all", "tutor", "notes", "quiz", "planner"] as const).map(value => <button key={value} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value} className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${filter === value ? "bg-blue-600 text-white" : "border border-slate-200 bg-white text-slate-500 hover:border-blue-200 hover:text-blue-600"}`}>{value === "all" ? `All (${materials.length})` : labelFor[value]}</button>)}</div>
    {visible.length === 0 ? <div className="soft-shadow flex flex-col items-center rounded-2xl border border-slate-100 bg-white px-6 py-14 text-center"><div className="mb-4 grid size-12 place-items-center rounded-full bg-blue-50 text-blue-600"><Bookmark size={20} /></div><h2 className="text-base font-bold text-slate-800">{materials.length === 0 ? "Your library is ready" : "Nothing in this category yet"}</h2><p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">{materials.length === 0 ? "Save an explanation, notes, quiz, or study plan and it’ll be easy to find here." : "Choose another category or create a new study material."}</p></div> : <div className="space-y-3">{visible.map(material => { const Icon = iconFor[material.type]; const expanded = openId === material.id; return <article key={material.id} className="soft-shadow overflow-hidden rounded-2xl border border-slate-100 bg-white"><div className="flex flex-wrap items-center gap-3 p-4 sm:p-5"><div className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon size={18} /></div><div className="min-w-0 flex-1"><div className="mb-1 flex flex-wrap items-center gap-2"><span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">{labelFor[material.type]}</span><span className="text-[10px] text-slate-400">{new Date(material.createdAt).toLocaleString()}</span></div><h2 className="truncate text-sm font-bold text-slate-800">{material.title}</h2></div><button type="button" onClick={() => setOpenId(expanded ? null : material.id)} aria-expanded={expanded} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-blue-200 hover:text-blue-600">{expanded ? "Close" : "View"}</button><button type="button" onClick={() => { deleteMaterial(material.id); refresh(); if (expanded) setOpenId(null); }} aria-label={`Delete ${material.title}`} className="grid size-9 place-items-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={16} /></button></div>{expanded && <div className="border-t border-slate-100 bg-slate-50/40 p-4 sm:p-6"><ResultView type={material.type} result={material.result} /></div>}</article>; })}</div>}
    <p className="mt-5 flex items-center gap-2 text-xs leading-5 text-slate-400"><BookOpen size={14} />Saved materials live in this browser’s local storage. They are not synced between devices.</p>
  </ToolLayout>;
}
