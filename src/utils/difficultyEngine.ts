/**
 * Difficulty Engine — Determines next recommended difficulty.
 *
 * Pure function, fully unit-testable.
 *
 * Algorithm:
 * - Score < 40%  → recommend one level easier
 * - Score 40–75% → same difficulty
 * - Score > 75%  → recommend one level harder
 * - Clamped to [easy, medium, hard]
 */
import { DifficultyLevel } from '../types/lesson.types';
import { DIFFICULTY_THRESHOLDS } from './constants';

const LEVELS: DifficultyLevel[] = ['easy', 'medium', 'hard'];

/**
 * Get the next recommended difficulty based on quiz score.
 */
export function getNextDifficulty(
  currentDifficulty: DifficultyLevel,
  score: number
): DifficultyLevel {
  const currentIndex = LEVELS.indexOf(currentDifficulty);

  if (score < DIFFICULTY_THRESHOLDS.DOWN) {
    // Recommend easier
    return LEVELS[Math.max(0, currentIndex - 1)]!;
  }

  if (score > DIFFICULTY_THRESHOLDS.UP) {
    // Recommend harder
    return LEVELS[Math.min(LEVELS.length - 1, currentIndex + 1)]!;
  }

  // Stay at same level
  return currentDifficulty;
}

/**
 * Get a human-readable label for a difficulty level.
 */
export function getDifficultyLabel(difficulty: DifficultyLevel): string {
  const labels: Record<DifficultyLevel, string> = {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
  };
  return labels[difficulty];
}

/**
 * Get a color key for a difficulty level.
 */
export function getDifficultyColor(
  difficulty: DifficultyLevel
): 'success' | 'warning' | 'error' {
  const colorMap: Record<DifficultyLevel, 'success' | 'warning' | 'error'> = {
    easy: 'success',
    medium: 'warning',
    hard: 'error',
  };
  return colorMap[difficulty];
}

/**
 * Calculate mastery from a list of recent scores.
 * Uses exponential weighted average (recent scores matter more).
 */
export function calculateMastery(scores: number[]): number {
  if (scores.length === 0) return 0;

  let weightedSum = 0;
  let weightTotal = 0;

  scores.forEach((score, index) => {
    const weight = Math.pow(1.5, index); // More recent = higher weight
    weightedSum += score * weight;
    weightTotal += weight;
  });

  return Math.round(weightedSum / weightTotal);
}

/**
 * Determine if a student has mastered a subject (>= 80% mastery).
 */
export function isMastered(mastery: number): boolean {
  return mastery >= 80;
}

/**
 * Get the trend direction from a list of scores.
 */
export function getTrend(scores: number[]): 'up' | 'down' | 'stable' {
  if (scores.length < 2) return 'stable';

  const recent = scores.slice(-3);
  const older = scores.slice(-6, -3);

  if (older.length === 0) return 'stable';

  const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
  const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
  const diff = recentAvg - olderAvg;

  if (diff > 5) return 'up';
  if (diff < -5) return 'down';
  return 'stable';
}
