/**
 * Backend Zod Validation Schemas
 */
import { z } from 'zod';

// ─── Quiz Generation Request ─────────────────
export const quizGenerationSchema = z.object({
  subject: z.string().min(1, 'Subject is required'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  count: z.number().min(5).max(20).default(10),
});

// ─── Quiz Response Validation ────────────────
export const quizQuestionSchema = z.object({
  id: z.string(),
  question: z.string().min(5),
  options: z.object({
    A: z.string().min(1),
    B: z.string().min(1),
    C: z.string().min(1),
    D: z.string().min(1),
  }),
  correctAnswer: z.enum(['A', 'B', 'C', 'D']),
  explanation: z.string().min(5),
  topic: z.string().min(1),
});

export const quizResponseSchema = z.array(quizQuestionSchema).min(1);

// ─── Gap Analysis Request ────────────────────
export const gapAnalysisRequestSchema = z.object({
  subject: z.string().min(1),
  answers: z.array(
    z.object({
      question: z.string(),
      selectedOption: z.string().nullable(),
      correctOption: z.string(),
      isCorrect: z.boolean(),
      topic: z.string(),
    })
  ).min(1),
});

// ─── Gap Analysis Response Validation ─────────
export const gapAnalysisResponseSchema = z.object({
  weakTopics: z.array(z.string()),
  suggestions: z.array(z.string()),
  masteryDelta: z.number().min(-10).max(10),
  overallAssessment: z.string(),
});

// ─── Study Path Request ──────────────────────
export const studyPathRequestSchema = z.object({
  subjectMasteries: z.array(
    z.object({
      subject: z.string(),
      mastery: z.number().min(0).max(100),
      averageScore: z.number().min(0).max(100),
      weakTopics: z.array(z.string()),
    })
  ),
});

// ─── Study Path Response Validation ──────────
export const studyPathNodeSchema = z.object({
  topic: z.string(),
  subject: z.string(),
  estimatedMinutes: z.number(),
  reason: z.string(),
  lessonId: z.string().nullable(),
  priority: z.enum(['high', 'medium', 'low']),
});

export const studyPathResponseSchema = z.object({
  orderedTopics: z.array(studyPathNodeSchema).min(1),
  estimatedTotalMinutes: z.number(),
});

// ─── Report Generation Request ───────────────
export const reportGenerationSchema = z.object({
  userId: z.string().min(1),
  type: z.enum(['weekly', 'monthly', 'gap', 'subject']),
  subjects: z.array(z.string()).optional(),
});

// ─── Report Summary Response Validation ──────
export const reportSummaryResponseSchema = z.object({
  summary: z.string().min(50),
  highlights: z.array(z.string()),
  recommendations: z.array(z.string()),
});
