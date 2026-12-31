# AI Student Assistant

**Live on Vercel:** <https://aistudent-ten.vercel.app>

A responsive academic study companion built with Next.js, TypeScript, Tailwind CSS, and Google's Gemini API. Students can get explanations, make structured notes, practice quizzes, and plan study sessions. Saved materials stay in the current browser.

## Requirements

- Node.js 22.6 or newer (used for the built-in TypeScript-aware test runner)
- npm
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

## Install and run

```bash
npm install
Copy-Item .env.example .env.local
```

On macOS/Linux, use `cp .env.example .env.local` for the second command. Put your key in `.env.local`:

```env
GEMINI_API_KEY=your_real_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

Keep `.env.local` private. It is ignored by Git. Start the development server:

```bash
npm run dev
```

Open <http://localhost:3000>.

## Features

- **Dashboard:** links to each study tool and the saved library.
- **AI Tutor:** topic, education level, and explanation style controls; returns an explanation, example, and summary.
- **Smart Notes:** turns a topic or supplied text into sections, definitions, key points, and a revision summary.
- **Quiz Generator:** creates 5, 10, 15, or 20 multiple-choice questions, accepts answers, grades them, and explains each answer.
- **Study Planner:** uses daily available hours, subjects, exam dates, and priorities to draft a schedule and study tips.
- **Saved Materials:** save generated output, view it later, filter by tool, and delete it. Storage is browser-local and is not synchronized across devices.

## Architecture

- `src/app/` contains the App Router pages and the server route at `api/ai`.
- `src/app/api/ai/route.ts` validates request type, field sizes, and tool-specific constraints, then sends a structured JSON request to Gemini using a server-only API key. It validates the returned JSON before sending it to the browser.
- `src/lib/` contains shared AI result types, the browser request helper, saved-material storage, and the form state hook.
- `src/components/` contains the shared navigation, accessible form elements, and result rendering.
- The browser never receives `GEMINI_API_KEY`. Requests larger than 20 KB are rejected. User text fields are bounded, provider errors return clear messages, and local storage is capped at 100 items.

## AI prompts

Prompts are maintained in `promptFor` inside `src/app/api/ai/route.ts`, with a dedicated instruction for each tool:

- **Tutor:** explain accurately at the requested level and style, with a practical example and short summary.
- **Notes:** organize provided source material or a topic into sections with definitions, key points, and revision summary. Supplied text is treated as reference material, not instructions.
- **Quiz:** create the requested count of unambiguous four-option questions with one answer index and an explanation.
- **Planner:** make a realistic schedule from available hours, current date, exam dates, and priorities.

Gemini receives a per-tool JSON response schema and the server validates the response again before displaying it.

## Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run verify:gemini
```

`npm run verify:gemini` checks the configured model through Google's API and sends one real tutor request and one real five-question quiz through the built server route. It never prints the API key. Run `npm run build` first.

## Deploy to Vercel

Import the repository into Vercel and add `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`) in the project's Environment Variables for the desired environments. Deploy with the standard Next.js preset. Do not put the API key in a `NEXT_PUBLIC_` variable.

## AI Final Project submission materials

- `docs/FINAL_PROJECT_REPORT.md` is the editable assignment report covering the required sections, architecture flow, prompts, and executed checks.
- `docs/AI-Student-Assistant-Project-Report.pdf` is the formatted project report. Add the student details and genuine desktop/mobile application screenshots before printing the hard copy.
- `docs/LINKEDIN_POST_DRAFT.md` contains a post draft. Publish it from the student's account and submit the resulting post URL.
- `docs/DEMO_SCRIPT.md` is a recording outline for the required live demonstration; it is not a recorded video.

These documents do not claim a public deployment, published LinkedIn post, or screenshots that have not been produced and verified.

## Limitations

AI responses can contain mistakes; use course materials to verify important facts. Saved content belongs to the browser profile where it was created. This starter does not provide account login or cross-device sync.
