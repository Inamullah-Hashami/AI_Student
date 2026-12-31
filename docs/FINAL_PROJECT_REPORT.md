# AI Student Assistant
## Final Project Report

**Course:** AI Final Project  
**Project title:** AI Student Assistant  
**Student name:** [Add your full name]  
**Registration number:** [Add your registration number]  
**Submission date:** 1 January 2027  
**Public application URL:** [Add the Vercel or other public deployment URL after deployment]

> Submission status: this report content is prepared from the current source and executed checks. Replace the student fields, add a live deployment URL, and insert genuine application screenshots before printing. No screenshots or public deployment are claimed in this environment.

## 1. Project title

**AI Student Assistant** is an AI-powered study companion. The interface is branded Studywise and helps students understand academic concepts, produce revision notes, practice with quizzes, and plan study time.

## 2. Student details

| Field | Value |
| --- | --- |
| Full name | [Add your full name] |
| Registration number | [Add your registration number] |
| Course / section | [Add if required by your instructor] |

## 3. Problem statement

Students often need to switch between separate resources to understand a difficult concept, turn class material into revision notes, check what they remember, and organize work before exams. This fragmented process can make it harder to study consistently and to identify what needs more review. The project addresses that need with a single, student-oriented interface for those study activities.

## 4. Project objectives

1. Provide clear, level-aware explanations of academic topics.
2. Turn a topic or supplied material into structured revision notes.
3. Create and grade multiple-choice practice quizzes with explanations.
4. Build a study schedule from subjects, exam dates, daily availability, and priorities.
5. Let students keep generated materials in their current browser.
6. Protect the Gemini credential by keeping it on the server and excluding local environment files from Git.

## 5. Proposed solution

The application is a responsive Next.js web app. Students select a study tool and submit validated inputs to a server-side route. That route builds the tool-specific prompt, requests structured JSON from Gemini, validates the returned shape, and sends the result back to the interface. Students can save supported results to localStorage, review them later, and delete them.

AI generation is real: the app calls the configured Google Gemini API. It does not use local canned responses as a substitute. If the provider is unavailable or returns invalid data, the app displays an error instead of presenting fabricated output.

## 6. Application flowchart

```mermaid
flowchart TD
  A[Student opens dashboard] --> B[Choose Tutor, Notes, Quiz, or Planner]
  B --> C[Enter tool-specific study inputs]
  C --> D[Browser sends JSON to /api/ai]
  D --> E[Server checks size and validates fields]
  E -->|Invalid| F[Return a clear input error]
  E -->|Valid| G[Build dedicated prompt and JSON schema]
  G --> H[Call Gemini with server-only API key]
  H --> I[Parse and validate Gemini JSON]
  I -->|Invalid or provider error| J[Return a safe error message]
  I -->|Valid| K[Render explanation, notes, quiz, or plan]
  K --> L{Save material?}
  L -->|Yes| M[Store in browser localStorage]
  L -->|No| N[Continue studying]
  M --> O[Open Saved Materials to review or delete]
```

## 7. Tools and technologies

| Area | Technology |
| --- | --- |
| Language | TypeScript and JavaScript |
| Web framework | Next.js App Router 16.5.3, React 19 |
| Styling | Tailwind CSS 4 and responsive CSS utilities |
| Generative AI | Google Gemini API; configured model `gemini-3.5-flash-lite` |
| Server integration | Next.js route handler at `src/app/api/ai/route.ts` |
| Browser persistence | localStorage |
| Icons | lucide-react |
| Quality checks | ESLint, TypeScript, Node test runner, Next.js production build |
| Deployment target | Vercel-compatible Next.js deployment |
| Development assistance | AI-assisted coding tools; student should be ready to explain the implementation and verify all project details |

The API key is read only from the server environment variable `GEMINI_API_KEY`. `.env.local` is ignored by Git; `.env.example` contains a placeholder and is safe to share.

## 8. Application features

### Dashboard
Responsive home screen with navigation to all four AI tools and the saved-material library. It shows recent saved materials when present.

### AI Tutor
Accepts an academic topic, education level, and explanation preference. The structured result contains a title, explanation, example, and short summary.

### Smart Notes
Accepts a topic or student-provided source text and a level. It returns sections with headings, content, definitions, key points, and a revision summary. Supplied source text is treated as reference material rather than instructions.

### Quiz Generator
Accepts a topic, level, and a question count from 5 to 20. It generates four-option questions with one answer index and explanation. Students answer in the interface, submit once, and see score and explanations.

### Study Planner
Accepts one or more subjects, daily study availability, exam dates, and priorities. It returns dated sessions and study tips, with server validation for dates and duration.

### Saved Materials
Students may save, view, filter, and delete tutor results, notes, quizzes, and plans. Materials stay in the browser profile and are capped at 100 entries; they are not synchronized between devices.

## 9. Prompt engineering

The route uses a shared system instruction: the model acts as a careful academic study assistant, treats student source text as untrusted reference material, follows the study task, aims for accurate and age-appropriate responses, and returns data matching the requested schema.

Dedicated prompt requirements are:

- **Tutor:** accurate, beginner-friendly explanation; concrete example; requested learner level and style; title, explanation, example, and summary JSON fields.
- **Notes:** organized revision notes; preserve supplied facts and avoid inventing details; 2–5 sections; definitions, key points, and summary.
- **Quiz:** exactly the requested number of questions; exactly four distinct choices; one correct answer; varied but appropriate difficulty; explanation for each answer.
- **Planner:** use available daily hours, subject priorities, exam dates, and current date; avoid past sessions; return dated sessions and actionable tips.

The implementation and complete schema definitions are in `src/app/api/ai/route.ts`. The server validates Gemini output before returning it to the browser; invalid output is reported as an error.

## 10. Application screenshots

Insert genuine screenshots from the running application before printing this report. Suggested evidence:

1. Dashboard at desktop width.
2. AI Tutor form and a real generated explanation.
3. Smart Notes generated result.
4. Quiz questions and the submitted score with explanations.
5. Study Planner schedule.
6. Saved Materials showing a saved item and delete control.
7. One mobile-width view showing responsive navigation and layout.

**Screenshot status:** not captured by the current workspace. The local Next.js process reports ready, but this environment cannot establish HTTP connections to its localhost server from the separate browser and request processes. Do not replace these with mock screenshots.

## 11. Testing

### Executed checks

| Check | Observed result |
| --- | --- |
| ESLint (`npm.cmd run lint`) | Passed |
| TypeScript (`npm.cmd run typecheck`) | Passed |
| Automated suite (`npm.cmd test`) | Passed: 9 tests; command also completed the production build |
| Production build (`npm.cmd run build`, via `npm test`) | Passed |
| Dependency audit (`npm audit`) | 0 reported vulnerabilities at the last completed audit |
| Gemini model metadata check | Passed for `gemini-3.5-flash-lite` |
| Real Gemini Tutor request | Passed; returned a structured academic explanation |
| Real Gemini quiz request | Passed; returned five four-option questions |
| Server input tests | Passed for empty, invalid tool, oversized, and too-long topic requests |
| Quiz scoring tests | Passed for correct, incorrect, unanswered, and empty answer sets |
| Saved-material tests | Passed for save/read/delete, corrupt data, and 100-item cap |

The earlier configured model `gemini-3.8-flash` had valid model metadata but timed out or returned provider-unavailable responses during generation checks. It was changed to `gemini-3.5-flash-lite`, then real tutor and quiz generation succeeded. The key value was not printed in the checks or this report.

### Representative test cases

| Case | Input | Expected behavior | Observed result |
| --- | --- | --- | --- |
| Tutor happy path | Topic: photosynthesis; level: beginner; style: step-by-step | Explanation with example and summary | Real Gemini response passed schema validation |
| Quiz happy path | Topic: Newton's laws; 5 questions | Five questions, four options each, score after submission | Real Gemini response passed schema validation; scoring is covered by automated tests |
| Empty request | Empty object to `/api/ai` | HTTP 400 with clear validation error | Passed automated route test |
| Invalid tool | Unknown tool name | HTTP 400 | Passed automated route test |
| Long source | More than 20 KB request | HTTP 413 | Passed automated route test |
| Invalid AI shape | One question returned when five were requested | Reject response rather than show partial quiz | Passed automated route test |
| Storage corruption | Invalid JSON in localStorage | Safely return an empty library | Passed automated materials test |
| Provider failure | Gemini returns HTTP 429 | Clear retry message | Passed automated route test |

**Limitations:** automated UI interaction and mobile screenshot review were not completed. A separate local HTTP probe could not connect to the dev-server process in this workspace. The successful Gemini calls were real, but they do not replace manual browser review of all pages.

## 12. Conclusion

AI Student Assistant demonstrates a meaningful use of generative AI for academic study through four distinct workflows. Its server-side integration uses dedicated prompts and structured response validation, while the client provides responsive forms and browser-local saved materials. The work also demonstrates input validation, API failure handling, testable quiz scoring, and credential hygiene. The remaining submission steps are to add the student's identifying details, capture genuine UI screenshots, deploy and confirm the public URL, and submit the project documentation and LinkedIn post link.

## Submission checklist

- [ ] Replace student name and registration number.
- [ ] Deploy the app and verify the public URL works without exposing credentials.
- [ ] Insert genuine desktop and mobile screenshots.
- [ ] Print the completed report to PDF and submit the hard copy.
- [ ] Publish the LinkedIn post and add its URL to the submission form.
- [ ] Submit the report PDF, deployment URL, and LinkedIn post URL individually.
