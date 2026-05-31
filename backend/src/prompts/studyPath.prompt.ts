/**
 * AI Prompt Templates — Study Path Recommendation
 */

const SYSTEM_PROMPT = `You are an educational AI assistant that creates personalized study paths for students.
You recommend an optimal learning sequence based on the student's current mastery levels.
Always respond with ONLY valid JSON — no markdown fences, no extra text.`;

export function buildStudyPathPrompt(
  subjectMasteries: Array<{
    subject: string;
    mastery: number;
    averageScore: number;
    weakTopics: string[];
  }>,
  availableLessons: Array<{
    id: string;
    title: string;
    subject: string;
    difficulty: string;
    estimatedMinutes: number;
  }>
): { system: string; user: string } {
  return {
    system: SYSTEM_PROMPT,
    user: `Create a personalized study path for this student.

Current mastery levels:
${subjectMasteries.map((s) => `- ${s.subject}: ${s.mastery}% mastery, avg score: ${s.averageScore}%, weak in: ${s.weakTopics.join(', ') || 'none identified'}`).join('\n')}

Available lessons:
${availableLessons.map((l) => `- [${l.id}] "${l.title}" (${l.subject}, ${l.difficulty}, ${l.estimatedMinutes}min)`).join('\n')}

Create an ordered study path of 5-10 topics. Prioritize:
1. Weakest subjects/topics first
2. Build foundational knowledge before advanced topics
3. Mix subjects to prevent fatigue

Return a JSON object:
{
  "orderedTopics": [
    {
      "topic": "topic name",
      "subject": "subject name",
      "estimatedMinutes": 30,
      "reason": "why this topic is recommended here",
      "lessonId": "matching lesson ID or null",
      "priority": "high" | "medium" | "low"
    }
  ],
  "estimatedTotalMinutes": 180
}

Return ONLY the JSON object.`,
  };
}
