/**
 * AI Prompt Templates — Quiz Generation
 */

const SYSTEM_PROMPT = `You are an educational AI assistant for the AdaptEd Mind learning platform. 
You specialize in creating high-quality multiple-choice quiz questions for college-level students.
Always respond with ONLY valid JSON — no markdown fences, no extra text, no explanations outside the JSON.`;

export function buildQuizPrompt(
  subject: string,
  difficulty: string,
  count: number
): { system: string; user: string } {
  return {
    system: SYSTEM_PROMPT,
    user: `Generate exactly ${count} multiple-choice questions about "${subject}" at ${difficulty} difficulty level.

Requirements:
- Each question must have exactly 4 options labeled A, B, C, D
- Exactly one correct answer per question
- Include a brief explanation (1-2 sentences) for the correct answer
- Questions should test understanding, application, and analysis — not just recall
- Vary question types across the set
- For "${difficulty}" difficulty:
  ${difficulty === 'easy' ? '- Focus on fundamental concepts, definitions, and basic applications' : ''}
  ${difficulty === 'medium' ? '- Include applied problems, comparisons, and scenario-based questions' : ''}
  ${difficulty === 'hard' ? '- Focus on complex analysis, edge cases, and advanced problem-solving' : ''}

Respond with a JSON array matching this exact schema:
[{
  "id": "q1",
  "question": "string",
  "options": { "A": "string", "B": "string", "C": "string", "D": "string" },
  "correctAnswer": "A",
  "explanation": "string",
  "topic": "specific sub-topic name"
}]

Generate exactly ${count} questions. Return ONLY the JSON array.`,
  };
}
