/**
 * Study Buddy Matching Engine
 *
 * Uses Jaccard similarity on subjects + difficulty match + availability overlap
 * to compute a match score (0-100).
 *
 * Pure function, fully unit-testable.
 */
import { StudyInterests } from '../types/user.types';

interface MatchCandidate {
  userId: string;
  interests: StudyInterests;
}

interface MatchResult {
  userId: string;
  matchScore: number;
  sharedSubjects: string[];
}

/**
 * Calculate Jaccard similarity coefficient between two sets.
 * J(A, B) = |A ∩ B| / |A ∪ B|
 */
function jaccardSimilarity(setA: string[], setB: string[]): number {
  const a = new Set(setA.map((s) => s.toLowerCase()));
  const b = new Set(setB.map((s) => s.toLowerCase()));

  const intersection = new Set([...a].filter((x) => b.has(x)));
  const union = new Set([...a, ...b]);

  if (union.size === 0) return 0;
  return intersection.size / union.size;
}

/**
 * Calculate match score between two users' study interests.
 *
 * Weights:
 * - Subject overlap (Jaccard):   50%
 * - Difficulty match:            30%
 * - Availability match:          20%
 */
export function calculateMatchScore(
  userA: StudyInterests,
  userB: StudyInterests
): number {
  // Subject similarity (50% weight)
  const subjectScore = jaccardSimilarity(userA.subjects, userB.subjects) * 100;

  // Difficulty match (30% weight) — exact match = 100, one step = 50, two steps = 0
  const difficulties = ['easy', 'medium', 'hard'];
  const diffA = difficulties.indexOf(userA.difficulty);
  const diffB = difficulties.indexOf(userB.difficulty);
  const diffDelta = Math.abs(diffA - diffB);
  const difficultyScore = diffDelta === 0 ? 100 : diffDelta === 1 ? 50 : 0;

  // Availability match (20% weight) — exact match = 100, else 0
  const availabilityScore =
    userA.availability.toLowerCase() === userB.availability.toLowerCase()
      ? 100
      : 0;

  // Weighted total
  const total = subjectScore * 0.5 + difficultyScore * 0.3 + availabilityScore * 0.2;

  return Math.round(total);
}

/**
 * Get shared subjects between two users.
 */
export function getSharedSubjects(
  subjectsA: string[],
  subjectsB: string[]
): string[] {
  const setB = new Set(subjectsB.map((s) => s.toLowerCase()));
  return subjectsA.filter((s) => setB.has(s.toLowerCase()));
}

/**
 * Find and rank matches for a user from a pool of candidates.
 * Returns sorted by matchScore descending.
 *
 * @param userInterests - The current user's study interests
 * @param candidates - Pool of potential matches
 * @param minScore - Minimum match score threshold (default: 30)
 * @param maxResults - Maximum number of matches to return (default: 20)
 */
export function findMatches(
  userInterests: StudyInterests,
  candidates: MatchCandidate[],
  minScore = 30,
  maxResults = 20
): MatchResult[] {
  const results: MatchResult[] = candidates
    .map((candidate) => ({
      userId: candidate.userId,
      matchScore: calculateMatchScore(userInterests, candidate.interests),
      sharedSubjects: getSharedSubjects(
        userInterests.subjects,
        candidate.interests.subjects
      ),
    }))
    .filter((result) => result.matchScore >= minScore)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, maxResults);

  return results;
}
