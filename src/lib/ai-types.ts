export type TutorResult = { title: string; explanation: string; example: string; summary: string };
export type NotesResult = { title: string; sections: { heading: string; content: string; definitions: { term: string; definition: string }[]; keyPoints: string[] }[]; summary: string };
export type QuizResult = { title: string; questions: { question: string; options: string[]; answerIndex: number; explanation: string }[] };
export type PlannerResult = { title: string; schedule: { day: string; date: string; subject: string; topic: string; duration: number; priority: string }[]; tips: string[] };
export type AiResult = TutorResult | NotesResult | QuizResult | PlannerResult;
export type ToolKind = "tutor" | "notes" | "quiz" | "planner";
export type SavedMaterial = { id: string; type: ToolKind; title: string; createdAt: string; result: AiResult; input: Record<string, unknown> };
