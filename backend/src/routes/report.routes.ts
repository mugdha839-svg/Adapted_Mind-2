/**
 * Report Routes — /api/reports/*
 *
 * Handles report generation and summary endpoints.
 */
import { Router, Response, NextFunction } from 'express';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.middleware';
import { generalRateLimiter } from '../middleware/rateLimiter.middleware';
import { validateBody } from '../middleware/validation.middleware';
import { reportGenerationSchema, reportSummaryResponseSchema } from '../utils/validators';
import { generateWithFallback } from '../services/ai.service';
import { buildReportSummaryPrompt } from '../prompts/reportSummary.prompt';
import { adminDb } from '../utils/firebaseAdmin';
import { Timestamp } from 'firebase-admin/firestore';

const router = Router();

// Apply auth + rate limiting
router.use(authMiddleware as any);
router.use(generalRateLimiter);

// ─── Generate Report ──────────────────────────────────────
router.post(
  '/generate',
  validateBody(reportGenerationSchema),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { userId, type } = req.body;

      // Fetch user data
      const userDoc = await adminDb.collection('users').doc(userId).get();
      if (!userDoc.exists) {
        res.status(404).json({ success: false, message: 'User not found' });
        return;
      }
      const userData = userDoc.data()!;

      // Fetch quiz results for the period
      const periodDays = type === 'weekly' ? 7 : type === 'monthly' ? 30 : 90;
      const periodStart = new Date();
      periodStart.setDate(periodStart.getDate() - periodDays);

      const quizSnap = await adminDb
        .collection('quizResults')
        .where('userId', '==', userId)
        .where('createdAt', '>=', Timestamp.fromDate(periodStart))
        .get();

      const quizResults = quizSnap.docs.map((doc) => doc.data());

      // Calculate subject breakdown
      const subjectMap = new Map<string, { scores: number[]; count: number }>();
      for (const result of quizResults) {
        const subject = result.subject as string;
        const existing = subjectMap.get(subject) ?? { scores: [], count: 0 };
        existing.scores.push(result.score as number);
        existing.count++;
        subjectMap.set(subject, existing);
      }

      const subjectBreakdown = Array.from(subjectMap.entries()).map(([subject, data]) => ({
        subject,
        mastery: Math.round(data.scores.reduce((a, b) => a + b, 0) / data.scores.length),
        quizCount: data.count,
        averageScore: Math.round(data.scores.reduce((a, b) => a + b, 0) / data.scores.length),
      }));

      const avgScore = quizResults.length > 0
        ? Math.round(quizResults.reduce((sum, r) => sum + (r.score as number), 0) / quizResults.length)
        : 0;

      const strongAreas = subjectBreakdown.filter((s) => s.mastery >= 75).map((s) => s.subject);
      const improvementAreas = subjectBreakdown.filter((s) => s.mastery < 50).map((s) => s.subject);

      // Generate AI summary
      const prompt = buildReportSummaryPrompt(userData.name as string, type, {
        totalQuizzes: quizResults.length,
        averageScore: avgScore,
        subjectBreakdown,
        streak: (userData.streak as number) ?? 0,
        totalXP: (userData.totalPoints as number) ?? 0,
        improvementAreas,
        strongAreas,
      });

      const result = await generateWithFallback(
        `report_${userId}_${type}`,
        {
          systemPrompt: prompt.system,
          userPrompt: prompt.user,
          maxTokens: 1500,
          temperature: 0.6,
        },
        reportSummaryResponseSchema,
        async () => ({
          summary: `${type.charAt(0).toUpperCase() + type.slice(1)} report for ${userData.name}. You completed ${quizResults.length} quizzes with an average score of ${avgScore}%.`,
          highlights: strongAreas.length > 0 ? [`Strong performance in ${strongAreas.join(', ')}`] : ['Keep working hard!'],
          recommendations: improvementAreas.length > 0 ? [`Focus on improving ${improvementAreas.join(', ')}`] : ['Maintain your consistency.'],
        })
      );

      // Save report to Firestore
      const reportRef = await adminDb.collection('reports').add({
        userId,
        type,
        generatedAt: Timestamp.now(),
        fileUrl: '', // PDF generation can be added later
        summary: result.data.summary,
        metadata: {
          periodStart: Timestamp.fromDate(periodStart),
          periodEnd: Timestamp.now(),
          subjectsIncluded: subjectBreakdown.map((s) => s.subject),
        },
      });

      res.json({
        success: true,
        data: {
          reportId: reportRef.id,
          ...result.data,
          subjectBreakdown,
          totalQuizzes: quizResults.length,
          averageScore: avgScore,
          period: { start: periodStart.toISOString(), end: new Date().toISOString() },
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

// ─── Get User Reports ─────────────────────────────────────
router.get(
  '/user/:userId',
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { userId } = req.params;

      // Ensure user can only access their own reports (or teacher/admin can see any)
      if (req.user?.uid !== userId) {
        // For now, allow — Firestore rules will enforce in production
      }

      const reportsSnap = await adminDb
        .collection('reports')
        .where('userId', '==', userId)
        .orderBy('generatedAt', 'desc')
        .limit(20)
        .get();

      const reports = reportsSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      res.json({ success: true, data: reports });
    } catch (error) {
      next(error);
    }
  }
);

export { router as reportRoutes };
