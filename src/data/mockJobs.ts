import type { JobPosting } from '../types/jobs';

/**
 * Clearly labelled mock job data for Stage 3 frontend demonstration.
 * No FastAPI backend is connected yet.
 */
export const MOCK_JOBS: JobPosting[] = [
  {
    id: 'job-101',
    title: 'Senior Frontend Engineer (React & TypeScript)',
    company: 'YOGYATA Labs',
    category: 'Engineering',
    location: 'Bengaluru, India (Hybrid)',
    employmentType: 'Full-time',
    experienceLevel: 'Senior Level',
    salaryRange: '₹24L – ₹34L / yr (Sample)',
    postedAt: '2 days ago',
    shortDescription:
      'Build accessible, high-performance recruitment dashboards and AI-assisted evaluation interfaces using React and TypeScript.',
    description:
      'Join YOGYATA Labs to architect intuitive frontend experiences for our Intelligent Talent Ecosystem. You will collaborate with product designers and backend FastAPI engineers to turn complex AI insights into clear, human-friendly workflows.',
    responsibilities: [
      'Design and build modular React + TypeScript components with Tailwind CSS.',
      'Partner with UX designers to maintain visual consistency across 5 role portals.',
      'Ensure responsive layouts, accessibility, and fast page transitions.',
      'Collaborate with backend teams on clean REST API integrations.',
    ],
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'REST APIs'],
    qualifications: [
      "Bachelor's degree in Computer Science or equivalent practical experience.",
      'Strong portfolio of modern web applications.',
      'Clear communication and code-review skills.',
    ],
    experienceRequirement: '4+ years of professional frontend development experience.',
    featured: true,
  },
  {
    id: 'job-102',
    title: 'Backend Engineer (FastAPI & AI Pipelines)',
    company: 'YOGYATA Labs',
    category: 'Engineering',
    location: 'Remote (India)',
    employmentType: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryRange: '₹18L – ₹26L / yr (Sample)',
    postedAt: '3 days ago',
    shortDescription:
      'Develop scalable Python/FastAPI microservices for resume parsing, assessment scoring, and workflow orchestration.',
    description:
      'We are looking for a Backend Engineer to build reliable APIs that power candidate pipelines, automated evaluations, and human-in-the-loop hiring reviews.',
    responsibilities: [
      'Build and document RESTful endpoints using FastAPI and Pydantic.',
      'Design structured data models for recruitment and onboarding stages.',
      'Implement background task queues for resume analysis and notifications.',
      'Write unit and integration tests for core API workflows.',
    ],
    requiredSkills: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'REST APIs'],
    qualifications: [
      'Experience building production Python web services.',
      'Understanding of database schema design and API security.',
    ],
    experienceRequirement: '2–5 years of backend engineering experience.',
    featured: true,
  },
  {
    id: 'job-103',
    title: 'Product Designer (UI/UX & Design Systems)',
    company: 'NovaTech Systems',
    category: 'Design',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryRange: '₹15L – ₹22L / yr (Sample)',
    postedAt: '5 days ago',
    shortDescription:
      'Craft minimal, high-clarity enterprise dashboards and candidate-facing onboarding journeys.',
    description:
      'Shape how recruiters, technical reviewers, and candidates interact with AI-assisted hiring tools without visual clutter.',
    responsibilities: [
      'Maintain and evolve reusable UI component libraries and design tokens.',
      'Conduct user interviews with recruiters and job applicants.',
      'Create interactive prototypes for multi-step onboarding checklists.',
    ],
    requiredSkills: ['Figma', 'Design Systems', 'UX Research', 'Prototyping', 'Accessibility'],
    qualifications: [
      'Demonstrated experience designing B2B SaaS dashboards.',
      'Strong sense of typography, spacing, and information hierarchy.',
    ],
    experienceRequirement: '3+ years in product or UI/UX design.',
    featured: true,
  },
  {
    id: 'job-104',
    title: 'AI / NLP Data Scientist',
    company: 'Aether Analytics',
    category: 'AI & Data',
    location: 'Hyderabad, India (Hybrid)',
    employmentType: 'Full-time',
    experienceLevel: 'Senior Level',
    salaryRange: '₹26L – ₹38L / yr (Sample)',
    postedAt: '1 week ago',
    shortDescription:
      'Build explainable skill-extraction and resume-matching models with transparent evidence scoring.',
    description:
      'Help organizations make fairer hiring decisions by building interpretable NLP pipelines that always surface clear evidence to human reviewers.',
    responsibilities: [
      'Develop resume parsing and skill-taxonomy matching pipelines.',
      'Evaluate model fairness, bias mitigation, and explanation quality.',
      'Collaborate with product teams to present confidence scores clearly.',
    ],
    requiredSkills: ['Python', 'NLP', 'LLMs', 'Scikit-Learn', 'Evaluation Metrics'],
    qualifications: [
      'Master’s or Bachelor’s in Data Science, CS, or related quantitative field.',
      'Experience deploying NLP models in production.',
    ],
    experienceRequirement: '4+ years in applied machine learning or NLP.',
    featured: false,
  },
  {
    id: 'job-105',
    title: 'Technical Recruiter & Talent Partner',
    company: 'YOGYATA People Ops',
    category: 'HR & Operations',
    location: 'Mumbai, India (Hybrid)',
    employmentType: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryRange: '₹10L – ₹16L / yr (Sample)',
    postedAt: '1 week ago',
    shortDescription:
      'Partner with engineering leads to manage candidate pipelines, assessments, and offer closures.',
    description:
      'Lead full-cycle technical recruiting while using YOGYATA AI insights to spend more time connecting with top candidates.',
    responsibilities: [
      'Manage job postings, candidate screening, and technical reviewer assignments.',
      'Coordinate assessment timelines and ensure a great candidate experience.',
      'Guide selected candidates smoothly into HR offer and onboarding.',
    ],
    requiredSkills: ['Technical Recruiting', 'ATS Management', 'Stakeholder Alignment', 'Interviewing'],
    qualifications: [
      'Proven track record hiring software engineering and product roles.',
      'Strong communication and organizational skills.',
    ],
    experienceRequirement: '2–4 years in technical recruitment.',
    featured: false,
  },
  {
    id: 'job-106',
    title: 'Frontend Engineering Intern',
    company: 'YOGYATA Labs',
    category: 'Engineering',
    location: 'Remote (India)',
    employmentType: 'Internship',
    experienceLevel: 'Entry Level',
    salaryRange: '₹25k – ₹35k / mo (Sample)',
    postedAt: 'Just now',
    shortDescription:
      'Learn modern React, TypeScript, and Tailwind CSS while contributing to real UI components.',
    description:
      'An ideal opportunity for students or recent graduates to build production-quality UI components alongside senior mentors.',
    responsibilities: [
      'Build and test reusable UI components in React and TypeScript.',
      'Fix layout responsiveness issues across desktop and mobile.',
      'Participate in weekly design and code reviews.',
    ],
    requiredSkills: ['HTML/CSS', 'JavaScript', 'React Basics', 'Git'],
    qualifications: [
      'Currently pursuing or recently completed a degree in CS or related field.',
      'Eagerness to learn TypeScript and modern frontend workflows.',
    ],
    experienceRequirement: '0–1 years (academic or personal projects welcome).',
    featured: false,
  },
];
