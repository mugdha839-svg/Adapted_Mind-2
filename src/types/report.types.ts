/**
 * Report TypeScript types
 */
import { Timestamp } from 'firebase/firestore';

export type ReportType = 'weekly' | 'monthly' | 'gap' | 'subject';

export interface Report {
  id: string;
  userId: string;
  type: ReportType;
  generatedAt: Timestamp;
  fileUrl: string;
  summary: string;
  metadata: ReportMetadata;
}

export interface ReportMetadata {
  periodStart: Timestamp;
  periodEnd: Timestamp;
  subjectsIncluded: string[];
}

export interface ReportGenerationRequest {
  userId: string;
  type: ReportType;
  subjects?: string[];
}
