/**
 * AI Prompt Templates — Report Summary
 */

const SYSTEM_PROMPT = `You are an educational AI assistant that writes clear, encouraging performance report summaries for students.
Write in a supportive, professional tone. Be specific about achievements and areas for improvement.
Always respond with ONLY valid JSON — no markdown fences, no extra text.`;

export function buildReportSummaryPrompt(
  studentName: string,
  reportType: string,
  data: {
    totalQuizzes: number;
    averageScore: number;
    subjectBreakdown: Array<{
      subject: string;
      mastery: number;
      quizCount: number;
      averageScore: number;
    }>;
    streak: number;
    totalXP: number;
    improvementAreas: string[];
    strongAreas: string[];
  }
): { system: string; user: string } {
  return {
    system: SYSTEM_PROMPT,
    user: `Write a ${reportType} performance report summary for ${studentName}.

Performance Data:
- Total quizzes completed: ${data.totalQuizzes}
- Overall average score: ${data.averageScore}%
- Current streak: ${data.streak} days
- Total XP earned: ${data.totalXP}

Subject Breakdown:
${data.subjectBreakdown.map((s) => `- ${s.subject}: ${s.mastery}% mastery, ${s.quizCount} quizzes, avg ${s.averageScore}%`).join('\n')}

Strong areas: ${data.strongAreas.join(', ') || 'Still building'}
Needs improvement: ${data.improvementAreas.join(', ') || 'Doing great overall'}

Return a JSON object:
{
  "summary": "3-4 paragraph report summary with specific observations and encouragement",
  "highlights": ["achievement 1", "achievement 2"],
  "recommendations": ["specific recommendation 1", "recommendation 2"]
}

Return ONLY the JSON object.`,
  };
}
