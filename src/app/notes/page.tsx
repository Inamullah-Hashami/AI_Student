"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, FileText } from "lucide-react";
import { AiResultPanel } from "@/components/ai-result-panel";
import { Field, FormCard, inputClass, ToolLayout } from "@/components/tool-layout";
import { useAiTool } from "@/lib/use-ai-tool";

export default function NotesPage() {
  const [topic, setTopic] = useState(""); const [source, setSource] = useState(""); const [level, setLevel] = useState("University");
  const tool = useAiTool<{ topic: string; source: string; level: string }>("notes");
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); void tool.run({ topic: topic.trim(), source: source.trim(), level }); }
  return <ToolLayout active="/notes" eyebrow="MAKE IDEAS EASIER TO REVISIT" title="Smart Notes" description="Start with a topic, your class notes, or both. Get organized sections, key definitions, and a quick revision summary.">
    <div className="mb-5 flex gap-3 rounded-xl border border-violet-100 bg-violet-50/70 p-4 text-sm leading-6 text-violet-900"><FileText className="mt-0.5 shrink-0" size={18} /><p>When you paste class material, the assistant uses it as the source for the notes. Don’t include private information.</p></div>
    <FormCard onSubmit={submit} busy={tool.busy} button="Create my notes" disabled={!topic.trim() && !source.trim()}><Field label="Topic (optional if you paste material)"><input maxLength={180} value={topic} onChange={event => { setTopic(event.target.value); tool.clearError(); }} placeholder="e.g. Cell division and mitosis" className={inputClass} /></Field><Field label="Your class material (optional)" hint={`${source.length.toLocaleString()} / 5,000 characters`}><textarea maxLength={5000} rows={7} value={source} onChange={event => { setSource(event.target.value); tool.clearError(); }} placeholder="Paste lecture notes, textbook excerpts, or your own study material…" className={`${inputClass} resize-y`} /></Field><Field label="Education level"><select value={level} onChange={event => { setLevel(event.target.value); tool.clearError(); }} className={inputClass}><option>Middle school</option><option>High school</option><option>University</option><option>Graduate</option></select></Field>{!topic.trim() && !source.trim() && <p className="text-xs text-slate-500">Enter a topic or paste class material to enable note generation.</p>}{tool.error && <p role="alert" className="flex items-start gap-2 rounded-lg bg-rose-50 p-3 text-sm text-rose-700"><AlertCircle size={17} className="mt-0.5 shrink-0" />{tool.error}</p>}</FormCard>
    {tool.result && tool.input && <AiResultPanel type="notes" result={tool.result} input={tool.input} />}
  </ToolLayout>;
}
