"use client";

import type { ReactNode } from "react";
import type { AiResult, ToolKind } from "@/lib/ai-types";
import { ResultView } from "@/components/result-view";
import { MaterialActions } from "@/components/material-actions";

export function AiResultPanel({ type, result, input, children }: { type: ToolKind; result: AiResult; input: Record<string, unknown>; children?: ReactNode }) {
  return <section className="soft-shadow mt-6 rounded-2xl border border-slate-100 bg-white p-5 sm:p-7"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Your study material</div><MaterialActions type={type} result={result} input={input} /></div>{children}<div className="mt-4"><ResultView type={type} result={result} /></div></section>;
}
