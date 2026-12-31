import type { AiResult, ToolKind } from "@/lib/ai-types";

export async function generateAi(tool: ToolKind, fields: Record<string, unknown>): Promise<AiResult> {
  let response: Response;
  try {
    response = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tool, ...fields }) });
  } catch {
    throw new Error("Could not connect to the study assistant. Check that the app is running and try again.");
  }
  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message = payload && typeof payload === "object" && "error" in payload && typeof payload.error === "string" ? payload.error : "Something went wrong. Please try again.";
    throw new Error(message);
  }
  if (!payload || typeof payload !== "object" || !("result" in payload)) throw new Error("The server returned an unexpected response.");
  return payload.result as AiResult;
}

