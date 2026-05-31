/**
 * AI Routes — /api/ai/*
 *
 * Handles quiz generation, gap analysis, and study path endpoints.
 */
import { Router, Response, NextFunction } from 'express';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.middleware';
import { aiRateLimiter } from '../middleware/rateLimiter.middleware';
import { validateBody } from '../middleware/validation.middleware';
import {
  quizGenerationSchema,
  gapAnalysisRequestSchema,
  studyPathRequestSchema,
  quizResponseSchema,
  gapAnalysisResponseSchema,
  studyPathResponseSchema,
} from '../utils/validators';
import { generateWithFallback } from '../services/ai.service';
import { cacheService } from '../services/cache.service';
import { buildQuizPrompt } from '../prompts/quizGeneration.prompt';
import { buildGapAnalysisPrompt } from '../prompts/gapAnalysis.prompt';
import { buildStudyPathPrompt } from '../prompts/studyPath.prompt';
import { adminDb } from '../utils/firebaseAdmin';

const router = Router();

// Apply auth + rate limiting to all AI routes
router.use(authMiddleware as any);
router.use(aiRateLimiter);

// ─── Generate Quiz ────────────────────────────────────────
router.post(
  '/generate-quiz',
  validateBody(quizGenerationSchema),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { subject, difficulty, count } = req.body;
      const cacheKey = cacheService.quizCacheKey(subject, difficulty, count);

      const prompt = buildQuizPrompt(subject, difficulty, count);

      const result = await generateWithFallback(
        cacheKey,
        {
          systemPrompt: prompt.system,
          userPrompt: prompt.user,
          maxTokens: 3000,
          temperature: 0.8,
        },
        quizResponseSchema,
        async () => {
          // Fallback: return pre-stored questions from Firestore
          const fallbackQuestions = await getFallbackQuestions(subject, difficulty, count);
          return fallbackQuestions;
        }
      );

      res.json({
        success: true,
        data: result.data,
        meta: {
          cached: result.cached,
          provider: result.provider,
          subject,
          difficulty,
          count: result.data.length,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

// ─── Analyze Learning Gaps ────────────────────────────────
router.post(
  '/analyze-gaps',
  validateBody(gapAnalysisRequestSchema),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { subject, answers } = req.body;
      const userId = req.user?.uid ?? 'unknown';
      const cacheKey = cacheService.gapAnalysisCacheKey(userId, subject);

      const prompt = buildGapAnalysisPrompt(subject, answers);

      const result = await generateWithFallback(
        cacheKey,
        {
          systemPrompt: prompt.system,
          userPrompt: prompt.user,
          maxTokens: 1000,
          temperature: 0.5,
        },
        gapAnalysisResponseSchema,
        async () => ({
          weakTopics: answers
            .filter((a: { isCorrect: boolean }) => !a.isCorrect)
            .map((a: { topic: string }) => a.topic)
            .filter((t: string, i: number, arr: string[]) => arr.indexOf(t) === i),
          suggestions: ['Review the topics you missed and try again.'],
          masteryDelta: -2,
          overallAssessment: 'Keep practicing to improve your understanding.',
        })
      );

      res.json({
        success: true,
        data: result.data,
        meta: {
          cached: result.cached,
          provider: result.provider,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

// ─── Generate Study Path ──────────────────────────────────
router.post(
  '/study-path',
  validateBody(studyPathRequestSchema),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { subjectMasteries } = req.body;
      const userId = req.user?.uid ?? 'unknown';
      const cacheKey = cacheService.studyPathCacheKey(userId);

      // Fetch available lessons
      const lessonsSnap = await adminDb
        .collection('lessons')
        .where('isPublished', '==', true)
        .get();

      const availableLessons = lessonsSnap.docs.map((doc) => ({
        id: doc.id,
        title: doc.data().title as string,
        subject: doc.data().subject as string,
        difficulty: doc.data().difficulty as string,
        estimatedMinutes: doc.data().estimatedMinutes as number,
      }));

      const prompt = buildStudyPathPrompt(subjectMasteries, availableLessons);

      const result = await generateWithFallback(
        cacheKey,
        {
          systemPrompt: prompt.system,
          userPrompt: prompt.user,
          maxTokens: 2000,
          temperature: 0.6,
        },
        studyPathResponseSchema,
        async () => ({
          orderedTopics: subjectMasteries
            .sort((a: { mastery: number }, b: { mastery: number }) => a.mastery - b.mastery)
            .slice(0, 5)
            .map((s: { subject: string; mastery: number }, i: number) => ({
              topic: `Review ${s.subject} fundamentals`,
              subject: s.subject,
              estimatedMinutes: 30,
              reason: `Current mastery is ${s.mastery}%`,
              lessonId: null,
              priority: s.mastery < 40 ? 'high' as const : 'medium' as const,
            })),
          estimatedTotalMinutes: 150,
        })
      );

      res.json({
        success: true,
        data: result.data,
        meta: {
          cached: result.cached,
          provider: result.provider,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * Fallback: Fetch pre-stored questions from Firestore.
 */
async function getFallbackQuestions(
  subject: string,
  difficulty: string,
  count: number
): Promise<Array<{
  id: string;
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  topic: string;
}>> {
  // Try to find cached quiz questions from previous generations
  const snapshot = await adminDb
    .collection('aiCache')
    .limit(5)
    .get();

  // If we have cached quizzes, return a random selection
  for (const doc of snapshot.docs) {
    const data = doc.data();
    if (Array.isArray(data.response) && data.response.length >= count) {
      return data.response.slice(0, count);
    }
  }

  // Ultimate fallback: return a minimal set of placeholder questions
  return Array.from({ length: Math.min(count, 5) }, (_, i) => ({
    id: `fallback_${i + 1}`,
    question: `Sample ${subject} question ${i + 1} (${difficulty} level). The AI service is temporarily unavailable. Please try again later.`,
    options: {
      A: 'Option A',
      B: 'Option B',
      C: 'Option C',
      D: 'Option D',
    },
    correctAnswer: 'A' as const,
    explanation: 'This is a placeholder question. Please regenerate when the AI service is available.',
    topic: subject,
  }));
}

export { router as aiRoutes };
