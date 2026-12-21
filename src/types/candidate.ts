import type { StatusType } from '../components/ui';

export type StageState = 'completed' | 'current' | 'pending';

export interface ApplicationStageStep {
  id: number;
  label: string;
  state: StageState;
  updatedAt?: string;
}

export interface CandidateApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: StatusType;
  recruiterFeedback: string;
  stages: ApplicationStageStep[];
}

export interface ResumeAnalysisData {
  targetRole: string;
  matchPercentage: number;
  experienceRelevance: number;
  educationRelevance: number;
  summary: string;
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface CandidateAssessment {
  id: string;
  title: string;
  type: string;
  dueDate: string;
  duration: string;
  status: 'pending' | 'completed';
  score?: number;
  questions: AssessmentQuestion[];
}

export interface CandidateOffer {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  offerDate: string;
  joiningDate: string;
  status: 'pending' | 'accepted' | 'declined';
  baseSalary: string;
  bonus: string;
  benefits: string[];
  summary: string;
}

export interface OnboardingTask {
  id: string;
  title: string;
  category: string;
  completed: boolean;
  details: string;
}

export interface CandidateProfile {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  education: string;
  experience: string;
  skills: string[];
  resumeName: string;
  resumeUpdatedAt: string;
}
