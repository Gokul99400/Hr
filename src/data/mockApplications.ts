import type { CandidateApplication, ResumeAnalysisData } from '../types/candidate';

/**
 * Sample candidate application data for Stage 4 frontend demonstration.
 */
export const MOCK_APPLICATIONS: CandidateApplication[] = [
  {
    id: 'app-201',
    jobId: 'job-101',
    jobTitle: 'Senior Frontend Engineer (React & TypeScript)',
    company: 'YOGYATA Labs',
    appliedDate: 'Dec 12, 2026',
    status: 'assessment',
    recruiterFeedback:
      'Strong React and TypeScript background highlighted during human review. Proceeded to frontend assessment.',
    stages: [
      { id: 1, label: 'Application Submitted', state: 'completed', updatedAt: 'Dec 12' },
      { id: 2, label: 'AI Resume Analysis', state: 'completed', updatedAt: 'Dec 12' },
      { id: 3, label: 'Recruiter Review', state: 'completed', updatedAt: 'Dec 14' },
      { id: 4, label: 'Assessment', state: 'current', updatedAt: 'Due Dec 22' },
      { id: 5, label: 'Technical Review', state: 'pending' },
      { id: 6, label: 'Final Decision', state: 'pending' },
    ],
  },
  {
    id: 'app-202',
    jobId: 'job-103',
    jobTitle: 'Product Designer (UI/UX & Design Systems)',
    company: 'NovaTech Systems',
    appliedDate: 'Dec 08, 2026',
    status: 'in_review',
    recruiterFeedback:
      'Portfolio and design system experience are currently under recruiter review.',
    stages: [
      { id: 1, label: 'Application Submitted', state: 'completed', updatedAt: 'Dec 08' },
      { id: 2, label: 'AI Resume Analysis', state: 'completed', updatedAt: 'Dec 08' },
      { id: 3, label: 'Recruiter Review', state: 'current', updatedAt: 'In progress' },
      { id: 4, label: 'Assessment', state: 'pending' },
      { id: 5, label: 'Technical Review', state: 'pending' },
      { id: 6, label: 'Final Decision', state: 'pending' },
    ],
  },
  {
    id: 'app-203',
    jobId: 'job-106',
    jobTitle: 'Frontend Engineering Intern',
    company: 'YOGYATA Labs',
    appliedDate: 'Nov 25, 2026',
    status: 'shortlisted',
    recruiterFeedback:
      'Completed technical evaluation with positive reviewer notes. Offer stage initiated.',
    stages: [
      { id: 1, label: 'Application Submitted', state: 'completed', updatedAt: 'Nov 25' },
      { id: 2, label: 'AI Resume Analysis', state: 'completed', updatedAt: 'Nov 25' },
      { id: 3, label: 'Recruiter Review', state: 'completed', updatedAt: 'Nov 27' },
      { id: 4, label: 'Assessment', state: 'completed', updatedAt: 'Dec 01' },
      { id: 5, label: 'Technical Review', state: 'completed', updatedAt: 'Dec 04' },
      { id: 6, label: 'Final Decision', state: 'current', updatedAt: 'Offer Sent' },
    ],
  },
];

/**
 * Sample AI-generated resume analysis data (demo only; no live AI connected).
 */
export const MOCK_RESUME_ANALYSIS: ResumeAnalysisData = {
  targetRole: 'Senior Frontend Engineer (React & TypeScript)',
  matchPercentage: 86,
  experienceRelevance: 88,
  educationRelevance: 90,
  summary:
    'Candidate demonstrates solid hands-on experience building modular React and TypeScript interfaces, responsive layouts with Tailwind CSS, and REST API integrations. Adding automated UI testing metrics would further strengthen the profile.',
  matchedSkills: [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'React Router',
    'REST APIs',
    'Git & Code Review',
  ],
  missingSkills: ['Playwright / Vitest', 'GraphQL', 'CI/CD Frontend Pipelines'],
  suggestions: [
    'Highlight measurable performance improvements (e.g., bundle size or load time reductions).',
    'Add 1–2 examples of automated component testing using Vitest or React Testing Library.',
    'Include accessibility (WCAG / keyboard navigation) outcomes in project descriptions.',
  ],
};
