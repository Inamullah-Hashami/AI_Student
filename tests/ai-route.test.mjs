import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const api = require("../.next/server/app/api/ai/route.js").routeModule.userland;

function post(body) {
  return api.POST(new Request("http://local.test/api/ai", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  }));
}

test("API rejects empty, invalid and oversized input", async () => {
  assert.equal((await post({})).status, 400);
  assert.equal((await post({ tool: "unknown" })).status, 400);
  assert.equal((await post({ tool: "tutor", topic: "x".repeat(181), level: "University", preference: "Step by step" })).status, 400);
  assert.equal((await post({ tool: "notes", topic: "x", source: "x".repeat(21_000), level: "University" })).status, 413);
});

test("tutor response is schema checked and API key stays in the server request header", async () => {
  const originalFetch = globalThis.fetch;
  const previousKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = "test-only-key";
  let captured;
  globalThis.fetch = async (url, options) => {
    captured = { url, options };
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ title: "Gravity", explanation: "Masses attract.", example: "An apple falls.", summary: "Mass attracts mass." }) }] } }] }), { status: 200 });
  };
  try {
    const response = await post({ tool: "tutor", topic: "gravity", level: "University", preference: "Step by step" });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).result.title, "Gravity");
    assert.equal(captured.options.headers["x-goog-api-key"], "test-only-key");
    assert.equal(captured.url.includes("gemini-3.5-flash-lite:generateContent"), true);
    assert.equal(response.headers.get("content-type").includes("application/json"), true);
  } finally {
    globalThis.fetch = originalFetch;
    if (previousKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previousKey;
  }
});

test("quiz response must contain the requested number of distinct-option questions", async () => {
  const originalFetch = globalThis.fetch;
  process.env.GEMINI_API_KEY = "test-only-key";
  const question = { question: "Which is correct?", options: ["A", "B", "C", "D"], answerIndex: 1, explanation: "B is correct." };
  globalThis.fetch = async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ title: "Fractions", questions: Array.from({ length: 5 }, () => question) }) }] } }] }), { status: 200 });
  try {
    const valid = await post({ tool: "quiz", topic: "fractions", level: "Middle school", count: 5 });
    assert.equal(valid.status, 200);
    assert.equal((await valid.json()).result.questions.length, 5);
    globalThis.fetch = async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ title: "Fractions", questions: [question] }) }] } }] }), { status: 200 });
    assert.equal((await post({ tool: "quiz", topic: "fractions", level: "Middle school", count: 5 })).status, 502);
  } finally {
    globalThis.fetch = originalFetch;
    delete process.env.GEMINI_API_KEY;
  }
});

test("notes response accepts structured sections and rejects incomplete sections", async () => {
  const originalFetch = globalThis.fetch;
  process.env.GEMINI_API_KEY = "test-only-key";
  const notes = { title: "Mitosis", sections: [{ heading: "Stages", content: "Mitosis divides a cell's nucleus.", definitions: [{ term: "Mitosis", definition: "Division of a cell nucleus." }], keyPoints: ["It supports growth and repair."] }], summary: "Mitosis makes two nuclei." };
  globalThis.fetch = async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(notes) }] } }] }), { status: 200 });
  try {
    const valid = await post({ tool: "notes", topic: "mitosis", source: "", level: "University" });
    assert.equal(valid.status, 200);
    assert.equal((await valid.json()).result.sections[0].heading, "Stages");
    globalThis.fetch = async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ ...notes, sections: [{ heading: "Stages", content: "Mitosis." }] }) }] } }] }), { status: 200 });
    assert.equal((await post({ tool: "notes", topic: "mitosis", source: "", level: "University" })).status, 502);
  } finally {
    globalThis.fetch = originalFetch;
    delete process.env.GEMINI_API_KEY;
  }
});

test("provider failures become clear API errors", async () => {
  const originalFetch = globalThis.fetch;
  process.env.GEMINI_API_KEY = "test-only-key";
  try {
    let attempts = 0;
    globalThis.fetch = async () => {
      attempts += 1;
      if (attempts === 1) return new Response("{}", { status: 503 });
      return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ title: "Gravity", explanation: "Masses attract.", example: "An apple falls.", summary: "Mass attracts mass." }) }] } }] }), { status: 200 });
    };
    const retried = await post({ tool: "tutor", topic: "gravity", level: "University", preference: "Step by step" });
    assert.equal(retried.status, 200);
    assert.equal(attempts, 2);
    globalThis.fetch = async () => new Response("{}", { status: 429 });
    assert.equal((await post({ tool: "tutor", topic: "gravity", level: "University", preference: "Step by step" })).status, 429);
    globalThis.fetch = async () => { throw new TypeError("network unavailable"); };
    assert.equal((await post({ tool: "tutor", topic: "gravity", level: "University", preference: "Step by step" })).status, 502);
  } finally {
    globalThis.fetch = originalFetch;
    delete process.env.GEMINI_API_KEY;
  }
});
