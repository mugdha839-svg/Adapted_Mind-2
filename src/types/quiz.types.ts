/**
 * Quiz-related TypeScript types
 */
import { Timestamp } from 'firebase/firestore';
import { DifficultyLevel } from './lesson.types';

export interface QuizOption {
  A: string;
  B: string;
  C: string;
  D: string;
}

export type OptionKey = keyof QuizOption;

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption;
  correctAnswer: OptionKey;
  explanation: string;
  topic: string;
}

export interface QuizAnswer {
  questionId: string;
  selectedOption: OptionKey | null;
  correctOption: OptionKey;
  isCorrect: boolean;
}

export interface QuizResult {
  id: string;
  userId: string;
  lessonId: string | null;
  subject: string;
  difficulty: DifficultyLevel;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeTaken: number;
  answers: QuizAnswer[];
  weakTopics: string[];
  createdAt: Timestamp;
}

export interface QuizGenerationRequest {
  subject: string;
  difficulty: DifficultyLevel;
  count: number;
}

export interface QuizState {
  questions: QuizQuestion[];
  currentIndex: number;
  answers: QuizAnswer[];
  timeRemaining: number;
  isActive: boolean;
  isLoading: boolean;
  isComplete: boolean;
  error: string | null;
}

export interface GapAnalysis {
  weakTopics: string[];
  suggestions: string[];
  masteryDelta: number;
  overallAssessment: string;
}
