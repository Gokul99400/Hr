import type { StatusType } from '../components/ui';

export type RecruiterJobStatus = 'Active' | 'Paused' | 'Closed';

export interface RecruiterJob {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  experienceLevel: 'Entry Level' | 'Mid Level' | 'Senior Level' | 'Lead';
  status: RecruiterJobStatus;
  postedDate: string;
  deadline: string;
  openings: number;
  applicantsCount: number;
  description: string;
  responsibilities: string[];
  requiredSkills: string[];
  qualifications: string[];
}

export interface RecruiterCandidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  appliedJobId: string;
  appliedJobTitle: string;
  experience: string;
  experienceBand: 'Entry (0–2 yrs)' | 'Mid (2–5 yrs)' | 'Senior (5+ yrs)';
  education: string;
  skills: string[];
  aiMatchScore: number;
  experienceRelevance: number;
  educationRelevance: number;
  matchedSkills: string[];
  missingSkills: string[];
  aiSummary: string;
  status: StatusType;
  appliedDate: string;
  resumeFileName: string;
  resumeSnippet: string;
  timeline: Array<{ step: string; date: string; done: boolean }>;
  recruiterNotes: string;
}

export type InterviewType = 'Technical' | 'Behavioral' | 'System Design' | 'HR';
export type InterviewStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface InterviewRecord {
  id: string;
  candidateName: string;
  jobTitle: string;
  date: string;
  time: string;
  type: InterviewType;
  status: InterviewStatus;
  notes: string;
}
