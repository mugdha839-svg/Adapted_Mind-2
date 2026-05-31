/**
 * Study Buddy TypeScript types
 */
import { Timestamp } from 'firebase/firestore';

export type MatchStatus = 'pending' | 'accepted' | 'rejected';

export interface StudyBuddyMatch {
  id: string;
  user1Id: string;
  user2Id: string;
  status: MatchStatus;
  subjects: string[];
  matchScore: number; // 0-100
  createdAt: Timestamp;
}

export interface StudyBuddyProfile {
  userId: string;
  name: string;
  avatar: string | null;
  subjects: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  availability: string;
  bio: string;
  matchScore?: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  createdAt: Timestamp;
  isRead: boolean;
}

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
}
