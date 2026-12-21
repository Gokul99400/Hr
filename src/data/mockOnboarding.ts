import type {
  CandidateOffer,
  CandidateProfile,
  OnboardingTask,
} from '../types/candidate';

/**
 * Sample offer data for Stage 4 demonstration (not legally binding).
 */
export const MOCK_OFFER: CandidateOffer = {
  id: 'offer-301',
  jobTitle: 'Frontend Engineering Intern',
  company: 'YOGYATA Labs',
  location: 'Bengaluru / Hybrid (Sample)',
  offerDate: 'Dec 15, 2026',
  joiningDate: 'Jan 12, 2027',
  status: 'pending',
  baseSalary: '₹30,000 / month (Sample)',
  bonus: 'Performance & Conversion Review (Sample)',
  benefits: [
    'Mentorship from Senior Frontend Engineers',
    'Flexible hybrid work schedule',
    'Health & wellness stipend (Sample)',
    'Full-time conversion pathway',
  ],
  summary:
    'We are pleased to present this sample offer for the Frontend Engineering Intern role at YOGYATA Labs. Review the terms below and choose Accept or Decline to test the demo workflow.',
};

/**
 * Sample onboarding checklist items (no real sensitive data collected).
 */
export const MOCK_ONBOARDING_TASKS: OnboardingTask[] = [
  {
    id: 'onb-1',
    title: 'Personal information',
    category: 'Profile',
    completed: true,
    details: 'Confirm your legal name, preferred name, and residential address (Demo).',
  },
  {
    id: 'onb-2',
    title: 'Identity document submission',
    category: 'Verification',
    completed: true,
    details: 'Demo placeholder for government-issued photo ID verification.',
  },
  {
    id: 'onb-3',
    title: 'Education document submission',
    category: 'Verification',
    completed: true,
    details: 'Upload degree certificate or latest academic transcript (Demo).',
  },
  {
    id: 'onb-4',
    title: 'Bank details',
    category: 'Payroll',
    completed: false,
    details: 'Demo checklist item for payroll setup—do not enter real bank numbers.',
  },
  {
    id: 'onb-5',
    title: 'Emergency contact',
    category: 'Safety',
    completed: false,
    details: 'Add a family member or trusted contact name and phone number (Demo).',
  },
  {
    id: 'onb-6',
    title: 'Company policies',
    category: 'Compliance',
    completed: false,
    details: 'Review Code of Conduct, AI Ethics, and Workplace Guidelines (Demo).',
  },
  {
    id: 'onb-7',
    title: 'Orientation schedule',
    category: 'Welcome',
    completed: false,
    details: 'Day 1 welcome session at 10:00 AM IST with HR & Engineering (Demo).',
  },
];

export const MOCK_CANDIDATE_PROFILE: CandidateProfile = {
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  phone: '+91 98765 43210',
  location: 'Bengaluru, India',
  education: 'B.Tech in Computer Science (2025)',
  experience: '1.5 years · Frontend Development (React & TypeScript)',
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'Git', 'REST APIs'],
  resumeName: 'Aarav_Sharma_Frontend_Resume.pdf',
  resumeUpdatedAt: 'Dec 12, 2026',
};
