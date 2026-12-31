"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Lightbulb } from "lucide-react";
import { AiResultPanel } from "@/components/ai-result-panel";
import { Field, FormCard, inputClass, ToolLayout } from "@/components/tool-layout";
import { useAiTool } from "@/lib/use-ai-tool";

export default function TutorPage() {
  const [topic, setTopic] = useState(""); const [level, setLevel] = useState("University"); const [preference, setPreference] = useState("Step by step");
  const tool = useAiTool<{ topic: string; level: string; preference: string }>("tutor");
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); void tool.run({ topic: topic.trim(), level, preference }); }
  return <ToolLayout active="/tutor" eyebrow="LEARN AT YOUR OWN PACE" title="AI Tutor" description="Bring a topic you’re curious about. Get a friendly explanation, a practical example, and a short summary to remember.">
    <div className="mb-5 flex gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-sm leading-6 text-blue-900"><Lightbulb className="mt-0.5 shrink-0" size={18} /><p>Try a focused question like <span className="font-semibold">“How does natural selection work?”</span> for a more useful explanation.</p></div>
    <FormCard onSubmit={submit} busy={tool.busy} button="Explain this topic"><Field label="What would you like to understand?"><input required maxLength={180} value={topic} onChange={event => setTopic(event.target.value)} placeholder="e.g. Photosynthesis, recursion, supply and demand" className={inputClass} /></Field><div className="grid gap-5 sm:grid-cols-2"><Field label="Education level"><select value={level} onChange={event => setLevel(event.target.value)} className={inputClass}><option>Middle school</option><option>High school</option><option>University</option><option>Graduate</option></select></Field><Field label="Explanation style"><select value={preference} onChange={event => setPreference(event.target.value)} className={inputClass}><option>Step by step</option><option>Use an analogy</option><option>Concise and direct</option><option>Detailed and technical</option></select></Field></div>{tool.error && <p role="alert" className="flex items-start gap-2 rounded-lg bg-rose-50 p-3 text-sm text-rose-700"><AlertCircle size={17} className="mt-0.5 shrink-0" />{tool.error}</p>}</FormCard>
    {tool.result && tool.input && <AiResultPanel type="tutor" result={tool.result} input={tool.input} />}
  </ToolLayout>;
}
