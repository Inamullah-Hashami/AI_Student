import test from "node:test";
import assert from "node:assert/strict";

const { generateAi } = await import("../src/lib/client-ai.ts");

test("AI request reports a useful message when the browser cannot reach the app", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw new TypeError("Failed to fetch"); };
  try {
    await assert.rejects(
      generateAi("notes", { topic: "mitosis", source: "", level: "University" }),
      { message: "Could not connect to the study assistant. Check that the app is running and try again." },
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
