"use client";

import { useState } from "react";
import type { AiResult, ToolKind } from "@/lib/ai-types";
import { generateAi } from "@/lib/client-ai";

export function useAiTool<T extends Record<string, unknown>>(tool: ToolKind) {
  const [result, setResult] = useState<AiResult | null>(null);
  const [input, setInput] = useState<T | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  function clearError() { setError(""); }
  async function run(fields: T) {
    setBusy(true); setError("");
    try { setResult(await generateAi(tool, fields)); setInput(fields); }
    catch (err) { setError(err instanceof Error ? err.message : "Something went wrong. Please try again."); }
    finally { setBusy(false); }
  }
  return { result, input, busy, error, run, clearError };
}
