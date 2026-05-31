/**
 * Notification TypeScript types
 */
import { Timestamp } from 'firebase/firestore';

export type NotificationType =
  | 'quiz_result'
  | 'buddy_request'
  | 'report_ready'
  | 'streak'
  | 'system';

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: Timestamp;
  data: NotificationData | null;
}

export interface NotificationData {
  screenRoute?: string;
  entityId?: string;
}
