/**
 * Zod validation schemas used across client and backend.
 */
import { z } from 'zod';

// ─── Auth Schemas ────────────────────────────────────────────

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .trim(),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(128, 'Password must be less than 128 characters'),
  confirmPassword: z
    .string()
    .min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export type SignupInput = z.infer<typeof signupSchema>;

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

// ─── Role Selection ──────────────────────────────────────────

export const roleSelectSchema = z.object({
  role: z.enum(['student', 'teacher', 'admin'], {
    message: 'Please select a role',
  }),
  subjects: z
    .array(z.string())
    .min(1, 'Please select at least one subject'),
});

export type RoleSelectInput = z.infer<typeof roleSelectSchema>;

// ─── Lesson Schemas ──────────────────────────────────────────

export const lessonSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title must be less than 200 characters')
    .trim(),
  subject: z
    .string()
    .min(1, 'Subject is required'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  content: z
    .string()
    .min(50, 'Content must be at least 50 characters'),
  tags: z
    .array(z.string())
    .default([]),
  estimatedMinutes: z
    .number()
    .min(1, 'Estimated time must be at least 1 minute')
    .max(300, 'Estimated time must be less than 300 minutes'),
  isPublished: z.boolean().default(false),
});

export type LessonFormInput = z.infer<typeof lessonSchema>;

// ─── Quiz Schemas ────────────────────────────────────────────

export const quizGenerationSchema = z.object({
  subject: z
    .string()
    .min(1, 'Subject is required'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  count: z
    .number()
    .min(5, 'Minimum 5 questions')
    .max(20, 'Maximum 20 questions')
    .default(10),
});

export type QuizGenerationInput = z.infer<typeof quizGenerationSchema>;

export const quizQuestionSchema = z.object({
  id: z.string(),
  question: z.string().min(10),
  options: z.object({
    A: z.string().min(1),
    B: z.string().min(1),
    C: z.string().min(1),
    D: z.string().min(1),
  }),
  correctAnswer: z.enum(['A', 'B', 'C', 'D']),
  explanation: z.string().min(10),
  topic: z.string().min(1),
});

export const quizResponseSchema = z.array(quizQuestionSchema).min(1);

// ─── Study Buddy Schemas ─────────────────────────────────────

export const studyInterestsSchema = z.object({
  subjects: z
    .array(z.string())
    .min(1, 'Select at least one subject'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  availability: z
    .string()
    .min(1, 'Please select your availability'),
  bio: z
    .string()
    .max(500, 'Bio must be less than 500 characters')
    .default(''),
});

export type StudyInterestsInput = z.infer<typeof studyInterestsSchema>;

// ─── Chat Schema ─────────────────────────────────────────────

export const chatMessageSchema = z.object({
  text: z
    .string()
    .min(1, 'Message cannot be empty')
    .max(1000, 'Message must be less than 1000 characters')
    .trim(),
});

export type ChatMessageInput = z.infer<typeof chatMessageSchema>;

// ─── Profile Schema ──────────────────────────────────────────

export const profileUpdateSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .trim(),
  subjects: z
    .array(z.string())
    .min(1, 'Select at least one subject'),
});

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;
