import test from "node:test";
import assert from "node:assert/strict";
import { scoreAnswers } from "../src/lib/quiz-score.ts";

test("quiz score counts right answers and computes percentage", () => {
  assert.deepEqual(scoreAnswers([0, 2, 1, 3], [0, 0, 1, 3]), { correct: 3, total: 4, percent: 75 });
});

test("quiz score handles unanswered and empty quizzes", () => {
  assert.deepEqual(scoreAnswers([1, 0], [undefined, 0]), { correct: 1, total: 2, percent: 50 });
  assert.deepEqual(scoreAnswers([], []), { correct: 0, total: 0, percent: 0 });
});
