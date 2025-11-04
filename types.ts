
import { JOB_DESCRIPTIONS } from './constants';

export interface Candidate {
  id: number;
  name: string;
  cv: string;
  fileName?: string;
}

export interface AnalysisResult {
  candidateId: number;
  candidateName: string;
  summary: string;
  extractedSkills: string[];
  matchScore: number;
}

export interface GeminiResponse {
  jobSkills: string[];
  candidatesAnalysis: Omit<AnalysisResult, 'candidateId'>[];
  finalReport: string;
}

export type JobId = keyof typeof JOB_DESCRIPTIONS | 'CUSTOM';
