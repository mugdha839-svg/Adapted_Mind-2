/**
 * User-related TypeScript types
 */
import { Timestamp } from 'firebase/firestore';

export type UserRole = 'student' | 'teacher' | 'admin';

export interface StudyInterests {
  subjects: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  availability: string; // e.g., "weekdays-evening", "weekends"
  bio: string;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string | null;
  subjects: string[];
  createdAt: Timestamp;
  lastLogin: Timestamp;
  streak: number;
  totalPoints: number;
  badges: string[];
  studyInterests: StudyInterests | null;
}

export interface UserProfileInput {
  name: string;
  email: string;
  role: UserRole;
  subjects: string[];
}

export interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
