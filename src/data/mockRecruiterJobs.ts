import type { RecruiterJob } from '../types/recruiter';

/**
 * Sample recruiter job postings for Stage 5 (frontend demo only).
 */
export const MOCK_RECRUITER_JOBS: RecruiterJob[] = [
  {
    id: 'rjob-1',
    title: 'Senior Frontend Engineer (React & TypeScript)',
    department: 'Engineering',
    location: 'Bengaluru, India (Hybrid)',
    employmentType: 'Full-time',
    experienceLevel: 'Senior Level',
    status: 'Active',
    postedDate: 'Dec 10, 2026',
    deadline: 'Jan 15, 2027',
    openings: 2,
    applicantsCount: 48,
    description:
      'Lead frontend architecture for YOGYATA’s enterprise recruitment dashboards and AI evaluation workflows.',
    responsibilities: [
      'Architect reusable React + TypeScript components with Tailwind CSS.',
      'Partner with UX designers on accessible, clutter-free dashboards.',
      'Mentor junior frontend engineers and conduct code reviews.',
    ],
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'REST APIs'],
    qualifications: [
      'B.Tech/B.E. in Computer Science or equivalent experience.',
      '4+ years building modern web applications.',
    ],
  },
  {
    id: 'rjob-2',
    title: 'Backend Engineer (FastAPI & AI Pipelines)',
    department: 'Engineering',
    location: 'Remote (India)',
    employmentType: 'Full-time',
    experienceLevel: 'Mid Level',
    status: 'Active',
    postedDate: 'Dec 08, 2026',
    deadline: 'Jan 10, 2027',
    openings: 3,
    applicantsCount: 39,
    description:
      'Build scalable Python/FastAPI APIs powering resume parsing, assessments, and onboarding workflows.',
    responsibilities: [
      'Design clean REST endpoints with FastAPI and Pydantic.',
      'Optimize PostgreSQL queries and async background jobs.',
    ],
    requiredSkills: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'REST APIs'],
    qualifications: ['2–5 years in Python backend development.'],
  },
  {
    id: 'rjob-3',
    title: 'Product Designer (UI/UX & Design Systems)',
    department: 'Design',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    experienceLevel: 'Mid Level',
    status: 'Active',
    postedDate: 'Dec 05, 2026',
    deadline: 'Jan 05, 2027',
    openings: 1,
    applicantsCount: 27,
    description:
      'Design intuitive, human-centered enterprise workflows across all five YOGYATA user roles.',
    responsibilities: [
      'Evolve the YOGYATA Design System in Figma.',
      'Conduct usability tests with recruiters and candidates.',
    ],
    requiredSkills: ['Figma', 'Design Systems', 'UX Research', 'Accessibility'],
    qualifications: ['3+ years designing B2B SaaS products.'],
  },
  {
    id: 'rjob-4',
    title: 'AI / NLP Data Scientist',
    department: 'AI & Data',
    location: 'Hyderabad, India (Hybrid)',
    employmentType: 'Full-time',
    experienceLevel: 'Senior Level',
    status: 'Paused',
    postedDate: 'Nov 28, 2026',
    deadline: 'Dec 30, 2026',
    openings: 1,
    applicantsCount: 21,
    description:
      'Build explainable NLP models for skill extraction and evidence-based resume matching.',
    responsibilities: [
      'Develop transparent skill-matching pipelines.',
      'Audit model fairness and reduce bias.',
    ],
    requiredSkills: ['Python', 'NLP', 'LLMs', 'Scikit-Learn'],
    qualifications: ['4+ years in applied NLP / ML.'],
  },
  {
    id: 'rjob-5',
    title: 'Frontend Engineering Intern',
    department: 'Engineering',
    location: 'Remote (India)',
    employmentType: 'Internship',
    experienceLevel: 'Entry Level',
    status: 'Closed',
    postedDate: 'Nov 15, 2026',
    deadline: 'Dec 10, 2026',
    openings: 2,
    applicantsCount: 64,
    description:
      'Entry-level internship for aspiring React and TypeScript developers.',
    responsibilities: ['Build UI components and fix responsive layout bugs.'],
    requiredSkills: ['HTML/CSS', 'JavaScript', 'React Basics', 'Git'],
    qualifications: ['Pursuing or completed CS degree.'],
  },
];
