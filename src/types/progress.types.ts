/**
 * Progress tracking TypeScript types
 */
import { Timestamp } from 'firebase/firestore';
import { DifficultyLevel } from './lesson.types';

export interface SubjectProgress {
  subject: string;
  mastery: number; // 0-100
  lastUpdated: Timestamp;
  lessonsCompleted: string[];
  quizzesTaken: number;
  averageScore: number;
  trend: number[]; // Last 10 scores
  recommendedDifficulty: DifficultyLevel;
}

export interface StudyPathNode {
  id: string;
  topic: string;
  subject: string;
  estimatedMinutes: number;
  reason: string;
  lessonId: string | null;
  priority: 'high' | 'medium' | 'low';
  status: 'locked' | 'current' | 'completed';
  order: number;
}

export interface StudyPath {
  id: string;
  userId: string;
  nodes: StudyPathNode[];
  generatedAt: Timestamp;
  estimatedTotalMinutes: number;
}

export interface OverallProgress {
  totalQuizzes: number;
  totalLessons: number;
  averageScore: number;
  strongSubjects: string[];
  weakSubjects: string[];
  currentStreak: number;
  totalXP: number;
}
