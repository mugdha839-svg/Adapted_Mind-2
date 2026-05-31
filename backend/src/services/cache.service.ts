/**
 * Cache Service — Firestore-based AI response caching
 *
 * Stores AI responses with TTL to avoid redundant API calls.
 * Uses SHA-256 hashing for cache keys.
 */
import crypto from 'crypto';
import { adminDb } from '../utils/firebaseAdmin';

const CACHE_COLLECTION = 'aiCache';
const DEFAULT_TTL_DAYS = 7;

interface CacheEntry<T> {
  promptHash: string;
  response: T;
  createdAt: FirebaseFirestore.Timestamp;
  expiresAt: FirebaseFirestore.Timestamp;
  tokenCount: number;
}

/**
 * Generate a deterministic cache key from input parameters.
 */
function generateCacheKey(...parts: string[]): string {
  return crypto
    .createHash('sha256')
    .update(parts.join(':'))
    .digest('hex')
    .substring(0, 20);
}

/**
 * Get a cached response by key.
 * Returns null if cache miss or expired.
 */
async function get<T>(key: string): Promise<T | null> {
  try {
    const cacheKey = key.length <= 20 ? key : generateCacheKey(key);
    const doc = await adminDb.collection(CACHE_COLLECTION).doc(cacheKey).get();

    if (!doc.exists) return null;

    const data = doc.data() as CacheEntry<T>;
    const now = new Date();
    const expiresAt = data.expiresAt.toDate();

    if (now > expiresAt) {
      // Expired — delete and return null
      await adminDb.collection(CACHE_COLLECTION).doc(cacheKey).delete();
      return null;
    }

    return data.response;
  } catch (error) {
    console.error('Cache get error:', error);
    return null;
  }
}

/**
 * Store a response in the cache.
 */
async function set<T>(
  key: string,
  response: T,
  tokenCount = 0,
  ttlDays = DEFAULT_TTL_DAYS
): Promise<void> {
  try {
    const cacheKey = key.length <= 20 ? key : generateCacheKey(key);
    const now = new Date();
    const expiresAt = new Date(now.getTime() + ttlDays * 24 * 60 * 60 * 1000);

    const entry: CacheEntry<T> = {
      promptHash: cacheKey,
      response,
      createdAt: FirebaseFirestore.Timestamp.fromDate(now),
      expiresAt: FirebaseFirestore.Timestamp.fromDate(expiresAt),
      tokenCount,
    };

    await adminDb.collection(CACHE_COLLECTION).doc(cacheKey).set(entry);
  } catch (error) {
    // Cache write failure is non-critical — log and continue
    console.error('Cache set error:', error);
  }
}

/**
 * Build a cache key from quiz generation parameters.
 */
function quizCacheKey(subject: string, difficulty: string, count: number): string {
  return generateCacheKey(subject.toLowerCase(), difficulty, count.toString());
}

/**
 * Build a cache key for gap analysis.
 */
function gapAnalysisCacheKey(userId: string, subject: string): string {
  return generateCacheKey('gap', userId, subject.toLowerCase());
}

/**
 * Build a cache key for study path.
 */
function studyPathCacheKey(userId: string): string {
  return generateCacheKey('path', userId);
}

// Need to import Timestamp from firebase-admin
import { Timestamp as FirebaseFirestore } from 'firebase-admin/firestore';

export const cacheService = {
  get,
  set,
  generateCacheKey,
  quizCacheKey,
  gapAnalysisCacheKey,
  studyPathCacheKey,
};
