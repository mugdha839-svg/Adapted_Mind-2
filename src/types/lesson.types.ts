/**
 * Lesson-related TypeScript types
 */
import { Timestamp } from 'firebase/firestore';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface Lesson {
  id: string;
  title: string;
  subject: string;
  difficulty: DifficultyLevel;
  content: string;
  tags: string[];
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  isPublished: boolean;
  estimatedMinutes: number;
  order: number;
}

export interface LessonInput {
  title: string;
  subject: string;
  difficulty: DifficultyLevel;
  content: string;
  tags: string[];
  estimatedMinutes: number;
  isPublished: boolean;
}

export interface LessonWithProgress extends Lesson {
  isCompleted: boolean;
  scoreAchieved: number | null;
}
