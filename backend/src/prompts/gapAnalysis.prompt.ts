/**
 * AI Prompt Templates — Gap Analysis
 */

const SYSTEM_PROMPT = `You are an educational AI assistant that analyzes student quiz performance to identify learning gaps.
Always respond with ONLY valid JSON — no markdown fences, no extra text.`;

export function buildGapAnalysisPrompt(
  subject: string,
  answers: Array<{
    question: string;
    selectedOption: string | null;
    correctOption: string;
    isCorrect: boolean;
    topic: string;
  }>
): { system: string; user: string } {
  const totalQuestions = answers.length;
  const correct = answers.filter((a) => a.isCorrect).length;
  const score = Math.round((correct / totalQuestions) * 100);

  const wrongAnswers = answers
    .filter((a) => !a.isCorrect)
    .map((a) => `- Topic: ${a.topic} | Q: "${a.question}" | Selected: ${a.selectedOption ?? 'skipped'} | Correct: ${a.correctOption}`)
    .join('\n');

  return {
    system: SYSTEM_PROMPT,
    user: `Analyze this student's quiz performance in "${subject}":

Score: ${score}% (${correct}/${totalQuestions} correct)

Wrong/Skipped answers:
${wrongAnswers || 'None — perfect score!'}

Provide a JSON response with:
{
  "weakTopics": ["topic1", "topic2"],
  "suggestions": ["specific actionable suggestion 1", "suggestion 2"],
  "masteryDelta": number (-10 to +10, how much mastery should change),
  "overallAssessment": "2-3 sentence summary of performance and recommendations"
}

Return ONLY the JSON object.`,
  };
}
