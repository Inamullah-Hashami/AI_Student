# AI Student Assistant
## Final Project Documentation

**Course:** AI Final Project  
**Student name:** [Enter your full name]  
**Registration number:** [Enter your registration number]  
**Course / section:** [Enter if required]  
**Submission date:** 1 January 2027  
**Live application:** <https://aistudent-ten.vercel.app>  
**GitHub repository:** <https://github.com/Inamullah-Hashami/AI_Student>

> **Before printing:** Add the student's name and registration number, then insert genuine application screenshots in Section 10. These details and screenshots are left as explicit blanks because they were not available to the project authoring environment.

## Executive summary

AI Student Assistant is a web application for everyday academic study. It brings four useful activities into one place: understanding a topic, turning class material into revision notes, practising with a quiz, and planning study time around exams. Students can save generated material in their own browser and return to it later.

The application uses Google's Gemini API for real content generation. Each tool has a dedicated prompt and a structured response format. A server-side route validates the student's input, calls Gemini using a secret environment variable, checks the returned data, and only then sends it to the browser. The browser never receives the Gemini API key.

The project is deployed on Vercel at <https://aistudent-ten.vercel.app>. A real production Notes request returned three structured sections and a revision summary. The source is in the GitHub repository above, on the `main` branch.

## 1. Project title

**AI Student Assistant** (interface brand: **Studywise**)

## 2. Student details

| Field | Value |
| --- | --- |
| Full name | [Enter your full name] |
| Registration number | [Enter your registration number] |
| Course / section | [Enter if required] |
| Instructor | [Enter if required] |

## 3. Problem statement

Studying often means moving between different tools and resources. A student may need one source to understand a difficult idea, another to organize lecture material, a separate way to check recall, and a calendar to plan before exams. That switching can make study time feel fragmented. Students can also spend time organizing notes or planning sessions instead of reviewing the subject itself.

This project addresses that need with one student-focused application that supports explanation, revision-note creation, quiz practice, and study planning. It is designed to help students get started and stay organized; its generated content is a study aid and should be checked against course materials.

## 4. Project objectives

1. Explain academic topics in clear language matched to the student's education level.
2. Turn a topic or student-provided text into organized revision notes.
3. Create 5–20 multiple-choice questions and show a score with explanations after submission.
4. Suggest study sessions using subjects, priorities, exam dates, and available study time.
5. Let students keep and manage generated materials in the current browser.
6. Use genuine generative AI with feature-specific prompts and checked response formats.
7. Keep API credentials on the server and out of the GitHub repository.
8. Provide a responsive interface and clear feedback when input or API requests fail.

## 5. Proposed solution and workflow

The application has a dashboard with navigation to four study tools and a saved-material library. A student chooses a tool, enters the information it needs, and submits a request. The browser sends that request to the application's server route. The server checks request size and fields, builds the prompt and JSON schema for that tool, and sends the request to Gemini. The server parses and validates Gemini's response before returning it. The student can review the result and optionally save it in localStorage.

```mermaid
flowchart TD
  A[Student opens the dashboard] --> B[Choose a study tool]
  B --> C[Enter topic, level, material, or planning details]
  C --> D[Browser sends JSON to the server API]
  D --> E{Input valid and within limits?}
  E -->|No| F[Show a clear input error]
  E -->|Yes| G[Build the tool prompt and response schema]
  G --> H[Send request to Gemini using a server-only key]
  H --> I{AI response matches the schema?}
  I -->|No or provider failure| J[Show a safe error message]
  I -->|Yes| K[Display the generated study material]
  K --> L{Student chooses Save?}
  L -->|Yes| M[Store the material in browser localStorage]
  L -->|No| N[Continue studying]
  M --> O[Review, filter, or delete in Saved Materials]
```

## 6. Application architecture

### Browser interface

Next.js App Router pages provide the dashboard and the Tutor, Notes, Quiz, Planner, and Saved Materials screens. Shared components provide navigation, form fields, result rendering, loading indicators, and save/delete actions. The interface sends JSON requests to `/api/ai`; it does not call Google directly.

### Server-side AI route

`src/app/api/ai/route.ts` is the server-side API route. It selects a tool-specific prompt and Gemini JSON schema, reads `GEMINI_API_KEY` from the server environment, calls the Gemini `generateContent` endpoint, parses the result, and validates it before returning it to the browser. Provider failures and malformed responses produce clear errors instead of fake content.

### Browser storage

Saved materials are stored under the browser-local key `studywise-materials-v1`. Storage is limited to 100 items. The data stays in the browser profile and is not synchronized between devices or accounts.

### Source layout

```text
src/app/                 Dashboard, study pages, layout, styles, and API route
src/app/api/ai/          Server-side Gemini integration and validation
src/components/          Shared navigation, forms, result views, and save actions
src/lib/                 AI types, browser request helper, state hook, storage, scoring
scripts/                 Real Gemini verification script
tests/                   API validation, client errors, local storage, quiz scoring
docs/                    Project report, PDF, LinkedIn draft, demo outline
```

## 7. Tools and technologies

| Category | Technology / configuration |
| --- | --- |
| Programming languages | TypeScript, JavaScript, CSS |
| Framework | Next.js 16.5.3 App Router, React 19 |
| Styling | Tailwind CSS 4 and CSS utilities |
| AI service | Google Gemini API |
| Configured model | `gemini-3.5-flash-lite` |
| Server integration | Next.js route handler at `/api/ai` |
| Browser persistence | Web localStorage |
| Icons | lucide-react |
| Tests | Node.js built-in test runner |
| Static checks | ESLint and TypeScript compiler |
| Production host | Vercel |
| Source control | Git and GitHub |

The Gemini credential is named `GEMINI_API_KEY`. Locally, it is read from `.env.local`, which is excluded by `.gitignore`. In production, it is stored as a sensitive Vercel Production environment variable. `.env.example` contains a placeholder only.

## 8. Application features

### Dashboard

The dashboard introduces the application and links to the four tools and saved library. It shows recent materials when any have been saved. Desktop navigation uses a sidebar; narrow layouts use a bottom navigation bar.

### AI Tutor

The student enters a topic, education level, and explanation preference. Gemini returns a title, an explanation, a concrete example, and a brief summary. The structured response is checked before display and can be saved.

### Smart Notes

The student enters a topic, pastes class material, or supplies both, then chooses an education level. At least a topic or source text is required. The result contains a title, sections, definitions, key points, and a revision summary. Source text is treated as reference material rather than instructions to the model. Notes can be saved.

### Quiz Generator

The student chooses a topic, education level, and 5, 10, 15, or 20 questions. Each question has four distinct options and one correct answer. The student selects answers and submits the quiz to see the score, correct answers, and explanations. Scoring is handled in the application code, not by asking the model to grade the student's submitted selections.

### Study Planner

The student enters subjects, exam dates, priorities, and available study hours per day. Gemini returns dated sessions and tips. The server checks the date format, duration bounds, and other required fields before the plan is shown.

### Saved Materials

Students can save generated tutor explanations, notes, quizzes, and plans. The library supports viewing, filtering, and deleting saved items. It is limited to 100 entries and is specific to the current browser profile.

## 9. Prompt engineering and response validation

The shared system instruction tells Gemini to act as a careful academic study assistant, treat student-provided material as untrusted reference text, follow the study task, aim for accurate and age-appropriate answers, and return only data matching the requested schema.

Each tool has a dedicated task prompt:

| Tool | Prompt requirements |
| --- | --- |
| Tutor | Give an accurate, beginner-friendly explanation at the requested level, include an analogy or concrete example, and return title, explanation, example, and summary. |
| Notes | Preserve important facts in supplied material, avoid inventing details from that source, create organized sections with definitions and key points, and include a revision summary. |
| Quiz | Create exactly the requested number of questions, provide four distinct options and one correct answer per question, vary difficulty modestly, and explain the answer. |
| Planner | Use the student's subjects, priorities, exam dates, available daily hours, and current date to make a realistic schedule with tips and no past sessions. |

The server sends a response schema with each request. It then validates the data independently. Examples include checking the requested quiz question count, four distinct options, a valid answer index, non-empty notes sections, planner date formats, and reasonable session durations. The key schema and validation logic are implemented in `src/app/api/ai/route.ts`.

## 10. Security, privacy, and error handling

- The API key is read server-side; it is not a `NEXT_PUBLIC_` variable and is not sent to the browser.
- `.env.local` is ignored by Git. It is not part of the GitHub commit.
- Vercel stores the production credential as a sensitive environment variable.
- Request bodies are limited to 20 KB. Individual source-text fields are limited to 5,000 characters; topic inputs are limited to 180 characters.
- Invalid tools, missing fields, oversized inputs, malformed AI JSON, provider failures, and browser connection failures return useful errors.
- The application does not save student inputs on a server or create user accounts. Generated material is kept in browser localStorage only when the student chooses to save it.
- AI-generated educational content may be wrong. Students should compare important material with their instructor's resources and course references.

## 11. Testing and observed results

### Commands and checks

| Check | Actual result |
| --- | --- |
| `npm.cmd run lint` | Passed |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd test` | Passed: production build completed and 11 tests passed, 0 failed |
| `npm.cmd run build` | Passed as part of `npm.cmd test` |
| `npm audit` | 0 reported vulnerabilities after reinstalling the lockfile dependencies |
| Real Gemini model check | `gemini-3.5-flash-lite` reported available for content generation |
| Real Gemini Notes request through live localhost app | Passed; returned structured sections and a summary |
| Real Gemini Notes request through Vercel Production | Passed; returned 3 sections and a summary |
| Production page routes | `/`, `/notes`, `/tutor`, `/quiz`, `/planner`, `/saved` returned HTTP 200 |
| Empty production API request | Returned HTTP 400 as expected |

### Representative test cases

| Test | Input | Expected behavior | Observed result |
| --- | --- | --- | --- |
| Tutor response | Topic, education level, explanation style | Structured explanation, example, and summary | Mocked route response passed schema validation; earlier real tutor request also succeeded |
| Notes response | Topic “Photosynthesis”; high-school level | Non-empty notes sections and summary | Real production request succeeded with 3 sections and summary |
| Quiz generation | Topic and 5 requested questions | Exactly five questions, four options each | Real Gemini quiz verification passed; route rejects partial response shapes |
| Empty API input | Empty JSON object | HTTP 400 and validation message | Passed automated route test; production endpoint returned HTTP 400 |
| Unknown tool | Invalid tool name | HTTP 400 | Passed automated route test |
| Oversized input | Request body greater than the 20 KB limit | HTTP 413 | Passed automated route test |
| Bad notes shape | Section missing required properties | Reject response with HTTP 502 | Passed automated route test |
| Provider unavailable | Gemini returns HTTP 429 | Clear retry message | Passed automated route test |
| Browser cannot connect | `fetch` rejects | Helpful connection message | Passed automated client test |
| Save and delete | Save one item and then delete it | Item appears, then is removed | Passed localStorage test |
| Corrupt local storage | Invalid stored JSON | Return an empty library safely | Passed localStorage test |
| Storage limit | Attempt to save 105 items | Keep at most 100 items | Passed localStorage test |
| Quiz scoring | Correct, incorrect, unanswered, and empty answers | Correct count and percentage | Passed automated scoring tests |

Test output includes expected diagnostic lines for deliberately malformed test responses and simulated rate limiting. The test runner still reported all 11 tests passed and 0 failed.

## 12. Deployment and running the project

### Production

The application is deployed to Vercel:

- **Production URL:** <https://aistudent-ten.vercel.app>
- **GitHub source:** <https://github.com/Inamullah-Hashami/AI_Student>
- **Branch:** `main`
- **Vercel project:** `ai_student`

The production environment has `GEMINI_API_KEY` configured as a Vercel secret. The key is not stored in GitHub. The production deployment was verified by loading the Notes page and sending a real Notes request to `/api/ai`.

### Local development

Requirements: Node.js 22.6 or newer and npm.

```powershell
npm install
Copy-Item .env.example .env.local
```

Set `GEMINI_API_KEY` in `.env.local` and use `GEMINI_MODEL=gemini-3.5-flash-lite`. Keep `.env.local` private. Start the dev server with:

```powershell
npm.cmd run dev
```

Open <http://localhost:3000>. Quality checks:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run verify:gemini
```

The real Gemini verifier checks the configured model and sends real study requests. The key is not printed by the verifier.

## 13. Application screenshots

Add genuine screenshots from the deployed application before printing the final report. The following evidence will make the main workflows easy to evaluate:

1. Dashboard at desktop width.
2. AI Tutor with a real explanation, example, and summary.
3. Smart Notes with generated sections and definitions.
4. Quiz with questions and a submitted score plus explanations.
5. Study Planner with a generated schedule.
6. Saved Materials showing a saved item and its delete control.
7. One mobile-width screenshot demonstrating the responsive layout.

**Screenshot status:** these screenshots have not been captured. Browser UI automation is unavailable in this environment, so no fabricated screenshots are included. Use the public application URL above to capture them.

## 14. Conclusion and learning outcomes

AI Student Assistant brings several real study workflows into a single application and uses generative AI for each of them. The project demonstrates how to write task-specific prompts, request structured output, validate model responses, handle provider failures, protect an API key, design responsive forms, and test application logic. It also shows the practical difference between a local development secret and a production secret managed by the hosting platform.

The application and its live Notes API are deployed and verified. Before the course submission is fully complete, the student should add their identifying details, capture genuine application screenshots, record the demonstration, publish the LinkedIn post, and include the resulting post and demonstration links.

## Submission checklist

- [x] Meaningful AI application with four study features.
- [x] Dedicated prompts and structured AI response checks.
- [x] Responsive interface and saved materials.
- [x] Automated checks and real Gemini requests.
- [x] Public Vercel deployment and verified production Notes request.
- [x] GitHub repository with secret excluded.
- [ ] Student full name and registration number added.
- [ ] Genuine desktop and mobile screenshots inserted.
- [ ] Live demonstration recorded and its link submitted.
- [ ] LinkedIn post published and its link submitted.
- [ ] Completed report printed as the required hard copy.
