import type { InterviewRecord } from '../types/recruiter';

/**
 * Sample interview schedule data for Stage 5 (frontend-only).
 */
export const MOCK_INTERVIEWS: InterviewRecord[] = [
  {
    id: 'int-1',
    candidateName: 'Ananya Deshmukh',
    jobTitle: 'Senior Frontend Engineer (React & TypeScript)',
    date: 'Dec 21, 2026',
    time: '11:00 AM IST',
    type: 'Technical',
    status: 'Upcoming',
    notes: 'Focus on React component architecture and TypeScript state management.',
  },
  {
    id: 'int-2',
    candidateName: 'Sneha Kulkarni',
    jobTitle: 'Product Designer (UI/UX & Design Systems)',
    date: 'Dec 22, 2026',
    time: '03:00 PM IST',
    type: 'Behavioral',
    status: 'Upcoming',
    notes: 'Portfolio walkthrough and cross-functional collaboration discussion.',
  },
  {
    id: 'int-3',
    candidateName: 'Kabir Mehta',
    jobTitle: 'Backend Engineer (FastAPI & AI Pipelines)',
    date: 'Dec 16, 2026',
    time: '02:00 PM IST',
    type: 'System Design',
    status: 'Completed',
    notes: 'Strong API design fundamentals. Recommended for assessment follow-up.',
  },
  {
    id: 'int-4',
    candidateName: 'Aarav Sharma',
    jobTitle: 'Frontend Engineering Intern',
    date: 'Dec 04, 2026',
    time: '10:30 AM IST',
    type: 'HR',
    status: 'Completed',
    notes: 'Great cultural alignment and communication skills.',
  },
];
