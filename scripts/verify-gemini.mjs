import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const envText = await readFile(new URL("../.env.local", import.meta.url), "utf8");
const env = Object.fromEntries(envText.split(/\r?\n/).flatMap(line => {
  const match = line.match(/^\s*(?:export\s+)?([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
  if (!match) return [];
  const value = match[2].replace(/^(["'])(.*)\1$/, "$2");
  return [[match[1], value]];
}));

const apiKey = env.GEMINI_API_KEY;
const modelOverride = process.argv.find(argument => argument.startsWith("--model="))?.slice("--model=".length);
const model = (modelOverride || env.GEMINI_MODEL || process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").replace(/^models\//, "");
if (!apiKey || apiKey.length < 20 || /your_|placeholder|example|replace/i.test(apiKey)) {
  console.error("GEMINI_API_KEY is missing or appears to be a placeholder in .env.local.");
  process.exit(1);
}
if (!/^[a-zA-Z0-9._-]+$/.test(model)) {
  console.error("GEMINI_MODEL contains unsupported characters.");
  process.exit(1);
}

const apiRoot = "https://generativelanguage.googleapis.com/v1beta/models/";
const modelResponse = await fetch(`${apiRoot}${encodeURIComponent(model)}`, { headers: { "x-goog-api-key": apiKey } });
if (!modelResponse.ok) {
  console.error(`Gemini model check failed (HTTP ${modelResponse.status}); check GEMINI_MODEL and API key access.`);
  process.exit(1);
}
const modelInfo = await modelResponse.json();
if (!Array.isArray(modelInfo.supportedGenerationMethods) || !modelInfo.supportedGenerationMethods.includes("generateContent")) {
  console.error(`The configured model ${model} does not support generateContent.`);
  process.exit(1);
}
console.log(`Gemini model available: ${model}`);

if (process.argv.includes("--probe")) {
  const response = await fetch(`${apiRoot}${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "In one sentence, explain why the Moon has phases. Return JSON with one string property named answer." }] }], generationConfig: { responseMimeType: "application/json", thinkingConfig: { thinkingLevel: "LOW" }, maxOutputTokens: 256 } }),
    signal: AbortSignal.timeout(110_000),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    console.error(`Direct Gemini generation probe failed (HTTP ${response.status}${payload?.error?.status ? `, ${payload.error.status}` : ""}).`);
    process.exit(1);
  }
  const payload = await response.json();
  const answer = payload?.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("") || "";
  if (!answer) {
    console.error("Gemini returned no text for the generation probe.");
    process.exit(1);
  }
  console.log("Direct Gemini generation probe passed.");
  process.exit(0);
}

process.env.GEMINI_API_KEY = apiKey;
process.env.GEMINI_MODEL = model;
const require = createRequire(import.meta.url);
const builtRoute = require("../.next/server/app/api/ai/route.js").routeModule.userland;
async function request(fields) {
  const response = await builtRoute.POST(new Request("http://localhost/api/ai", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(fields),
  }));
  const payload = await response.json();
  if (!response.ok) throw new Error(`AI tool request failed (HTTP ${response.status}): ${payload.error || "unknown error"}`);
  return payload.result;
}

const notesOnly = process.argv.includes("--notes-only");
if (!notesOnly && !process.argv.includes("--quiz-only")) {
  const tutor = await request({ tool: "tutor", topic: "How does photosynthesis convert light into chemical energy?", level: "High school", preference: "Step by step" });
  console.log(`Real tutor request passed: ${tutor.title}`);
}
if (!process.argv.includes("--quiz-only")) {
  const notes = await request({ tool: "notes", topic: "Cell division and mitosis", source: "", level: "University" });
  console.log(`Real notes request passed: ${notes.sections.length} sections; summary: ${notes.summary.slice(0, 100)}`);
}
if (!notesOnly) {
  const quiz = await request({ tool: "quiz", topic: "Newton's laws of motion", level: "High school", count: 5 });
  console.log(`Real quiz request passed: ${quiz.questions.length} questions; first: ${quiz.questions[0].question}`);
}
