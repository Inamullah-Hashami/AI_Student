"use client";

import { BookmarkCheck, BookmarkPlus } from "lucide-react";
import { useState } from "react";
import { saveMaterial } from "@/lib/materials";
import type { AiResult, ToolKind } from "@/lib/ai-types";

export function MaterialActions({ type, result, input }: { type: ToolKind; result: AiResult; input: Record<string, unknown> }) {
  const [saved, setSaved] = useState(false);
  const onSave = () => {
    const title = result.title.trim();
    saveMaterial({ id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, type, title, createdAt: new Date().toISOString(), result, input });
    setSaved(true);
  };
  return <button type="button" onClick={onSave} aria-live="polite" className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100">{saved ? <BookmarkCheck size={15} /> : <BookmarkPlus size={15} />}{saved ? "Saved to your materials" : "Save this material"}</button>;
}
