import type {
  ReviewerAssessmentItem,
  ReviewerFeedbackRecord,
  ReviewerInterviewItem,
} from '../types/reviewer';

/**
 * Sample data for Stage 6 Technical Reviewer Portal (frontend demo only).
 */
export const MOCK_REVIEWER_ASSESSMENTS: ReviewerAssessmentItem[] = [
  {
    id: 'rev-ass-1',
    candidateName: 'Kabir Mehta',
    jobRole: 'Backend Engineer (FastAPI & AI Pipelines)',
    assessmentTitle: 'FastAPI & Async Architecture Assessment',
    submissionDate: 'Dec 16, 2026',
    status: 'Pending Review',
    sampleScore: 88,
    answers: [
      {
        question: 'How do you structure Pydantic validation for nested request payloads?',
        candidateAnswer:
          'Use modular BaseModel schemas with field validators and clear HTTP 422 error responses.',
      },
      {
        question: 'Explain how you avoid blocking the event loop in FastAPI.',
        candidateAnswer:
          'Use async/await for I/O-bound database/HTTP calls and offload CPU-heavy parsing to background workers.',
      },
    ],
    ratings: {
      problemSolving: 4,
      fundamentals: 5,
      technicalKnowledge: 4,
      codeQuality: 4,
      communication: 4,
    },
    reviewerFeedback: '',
  },
  {
    id: 'rev-ass-2',
    candidateName: 'Ananya Deshmukh',
    jobRole: 'Senior Frontend Engineer (React & TypeScript)',
    assessmentTitle: 'React State & TypeScript Architecture',
    submissionDate: 'Dec 14, 2026',
    status: 'Reviewed',
    sampleScore: 94,
    answers: [
      {
        question: 'How do you prevent unnecessary re-renders in large dashboard tables?',
        candidateAnswer:
          'Keep state localized, memoize expensive derived lists with useMemo, and split row components cleanly.',
      },
    ],
    ratings: {
      problemSolving: 5,
      fundamentals: 5,
      technicalKnowledge: 5,
      codeQuality: 5,
      communication: 4,
    },
    reviewerFeedback:
      'Clean TypeScript patterns and strong understanding of component boundaries.',
  },
];

export const MOCK_REVIEWER_INTERVIEWS: ReviewerInterviewItem[] = [
  {
    id: 'rev-int-1',
    candidateName: 'Ananya Deshmukh',
    jobRole: 'Senior Frontend Engineer (React & TypeScript)',
    interviewDate: 'Dec 21, 2026 · 11:00 AM IST',
    interviewType: 'Technical Architecture Round',
    profileSummary:
      '5 years experience building React + TypeScript enterprise dashboards and design systems.',
    technicalQuestions: [
      'Design a role-based navigation shell that scales across 5 user personas.',
      'How would you handle optimistic UI updates with rollback on API failure?',
    ],
    observations:
      'Structured problem decomposition; immediately identified accessibility and separation-of-concerns trade-offs.',
    strengths: 'Strong TypeScript modeling, clear communication, practical UI performance awareness.',
    improvements: 'Could expand on end-to-end Playwright test strategies.',
    skillsScore: 92,
    overallFeedback: 'Great technical depth and collaborative mindset.',
    recommendation: 'Strongly Recommended',
  },
  {
    id: 'rev-int-2',
    candidateName: 'Kabir Mehta',
    jobRole: 'Backend Engineer (FastAPI & AI Pipelines)',
    interviewDate: 'Dec 22, 2026 · 02:30 PM IST',
    interviewType: 'Backend Systems Round',
    profileSummary: '3.5 years Python, FastAPI, PostgreSQL, and Docker experience.',
    technicalQuestions: [
      'Design a retry-safe webhook processor for asynchronous resume analysis.',
      'How do you index JSONB columns in PostgreSQL effectively?',
    ],
    observations: 'Good grasp of FastAPI dependency injection and database indexing.',
    strengths: 'Solid Python fundamentals and practical Docker deployment knowledge.',
    improvements: 'Needs deeper familiarity with distributed tracing.',
    skillsScore: 85,
    overallFeedback: 'Strong mid-level backend candidate.',
    recommendation: 'Recommended',
  },
];

export const MOCK_REVIEWER_FEEDBACK: ReviewerFeedbackRecord[] = [
  {
    id: 'fb-1',
    candidateName: 'Kabir Mehta',
    jobRole: 'Backend Engineer (FastAPI & AI Pipelines)',
    status: 'Pending',
    rating: 4,
    comments: 'Awaiting final notes after reviewing async worker answer.',
    updatedAt: 'Dec 17, 2026',
  },
  {
    id: 'fb-2',
    candidateName: 'Ananya Deshmukh',
    jobRole: 'Senior Frontend Engineer (React & TypeScript)',
    status: 'Submitted',
    rating: 5,
    comments: 'Strongly recommended for Senior Frontend Engineer role.',
    updatedAt: 'Dec 15, 2026',
  },
  {
    id: 'fb-3',
    candidateName: 'Aarav Sharma',
    jobRole: 'Frontend Engineering Intern',
    status: 'Submitted',
    rating: 4,
    comments: 'Solid React basics and clean Tailwind CSS component structure.',
    updatedAt: 'Dec 04, 2026',
  },
];
