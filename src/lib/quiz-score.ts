export function scoreAnswers(correctIndexes: number[], answers: number[]) {
  const correct = correctIndexes.reduce((score, index, question) => score + (answers[question] === index ? 1 : 0), 0);
  return { correct, total: correctIndexes.length, percent: correctIndexes.length ? Math.round(correct / correctIndexes.length * 100) : 0 };
}
