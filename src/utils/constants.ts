/**
 * AdaptEd Mind — Application Constants
 */

// App Info
export const APP_NAME = 'AdaptEd Mind';
export const APP_TAGLINE = 'AI-Driven Personalized Learning';

// Score Thresholds for Difficulty Adjustment
export const DIFFICULTY_THRESHOLDS = {
  DOWN: 40,   // Below 40% → recommend easier
  SAME: 75,   // 40-75% → stay same level
  UP: 75,     // Above 75% → recommend harder
} as const;

// Difficulty Levels
export const DIFFICULTY_LEVELS = ['easy', 'medium', 'hard'] as const;
export type DifficultyLevel = typeof DIFFICULTY_LEVELS[number];

// User Roles
export const USER_ROLES = ['student', 'teacher', 'admin'] as const;
export type UserRole = typeof USER_ROLES[number];

// Quiz Configuration
export const QUIZ_CONFIG = {
  MIN_QUESTIONS: 10,
  MAX_QUESTIONS: 20,
  DEFAULT_QUESTIONS: 10,
  TIME_PER_QUESTION_SECONDS: 90,
  OPTIONS_COUNT: 4,
} as const;

// Subjects (default set — can be configured by admin)
export const DEFAULT_SUBJECTS = [
  'Mathematics',
  'Physics',
  'Computer Science',
  'Data Structures',
  'Database Management',
  'Operating Systems',
  'Computer Networks',
  'Software Engineering',
  'Web Development',
  'Artificial Intelligence',
] as const;

// Badge Definitions
export const BADGES = {
  FIRST_QUIZ: { id: 'first_quiz', name: 'First Steps', description: 'Completed your first quiz', icon: '🎯' },
  STREAK_3: { id: 'streak_3', name: 'On Fire', description: '3-day login streak', icon: '🔥' },
  STREAK_7: { id: 'streak_7', name: 'Week Warrior', description: '7-day login streak', icon: '⚡' },
  STREAK_30: { id: 'streak_30', name: 'Unstoppable', description: '30-day login streak', icon: '🏆' },
  PERFECT_SCORE: { id: 'perfect_score', name: 'Perfectionist', description: 'Scored 100% on a quiz', icon: '💎' },
  SUBJECT_MASTER: { id: 'subject_master', name: 'Subject Master', description: 'Reached 90% mastery in a subject', icon: '🎓' },
  QUIZ_10: { id: 'quiz_10', name: 'Quiz Pro', description: 'Completed 10 quizzes', icon: '📝' },
  QUIZ_50: { id: 'quiz_50', name: 'Quiz Legend', description: 'Completed 50 quizzes', icon: '🌟' },
  STUDY_BUDDY: { id: 'study_buddy', name: 'Team Player', description: 'Found a study buddy', icon: '🤝' },
  LESSON_25: { id: 'lesson_25', name: 'Bookworm', description: 'Completed 25 lessons', icon: '📚' },
} as const;

// XP Points Configuration
export const XP_REWARDS = {
  QUIZ_COMPLETE: 10,
  QUIZ_PERFECT: 50,
  LESSON_COMPLETE: 5,
  STREAK_DAY: 3,
  FIRST_QUIZ_BONUS: 20,
  STUDY_BUDDY_MATCH: 15,
} as const;

// API Rate Limits (display to user)
export const RATE_LIMITS = {
  AI_REQUESTS_PER_MINUTE: 10,
  QUIZ_GENERATION_COOLDOWN_MS: 5000,
} as const;

// Animation Durations (ms)
export const ANIMATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  SCORE_COUNTUP: 1500,
  SHIMMER_DURATION: 1200,
  PAGE_TRANSITION: 250,
  CONFETTI_DURATION: 3000,
} as const;

// Layout
export const LAYOUT = {
  SCREEN_PADDING: 20,
  CARD_BORDER_RADIUS: 20,
  BUTTON_BORDER_RADIUS: 100,
  INPUT_BORDER_RADIUS: 14,
  PROGRESS_BAR_HEIGHT: 6,
  TAB_BAR_HEIGHT: 70,
  HEADER_HEIGHT: 56,
} as const;

// Report Types
export const REPORT_TYPES = ['weekly', 'monthly', 'gap', 'subject'] as const;
export type ReportType = typeof REPORT_TYPES[number];

// Match Status
export const MATCH_STATUS = ['pending', 'accepted', 'rejected'] as const;
export type MatchStatus = typeof MATCH_STATUS[number];

// Notification Types
export const NOTIFICATION_TYPES = [
  'quiz_result',
  'buddy_request',
  'report_ready',
  'streak',
  'system',
] as const;
export type NotificationType = typeof NOTIFICATION_TYPES[number];
