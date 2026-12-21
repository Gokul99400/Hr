import type {
  HRDocumentItem,
  HROfferRecord,
  HROnboardingEmployee,
  HRSelectedCandidate,
} from '../types/hr';

/**
 * Sample data for Stage 6 HR / Onboarding Officer Portal (frontend demo only).
 */
export const MOCK_HR_SELECTED_CANDIDATES: HRSelectedCandidate[] = [
  {
    id: 'hr-cand-1',
    name: 'Aarav Sharma',
    jobRole: 'Frontend Engineering Intern',
    recruiterRecommendation: 'Shortlisted · High Cultural Fit',
    reviewerRecommendation: 'Recommended (4/5 Technical)',
    selectionStatus: 'Offer Sent',
    expectedJoiningDate: 'Jan 12, 2027',
    historySummary: 'Applied Nov 25 → Assessment 90% → Technical Review Dec 04 → Offer Sent Dec 15',
  },
  {
    id: 'hr-cand-2',
    name: 'Ananya Deshmukh',
    jobRole: 'Senior Frontend Engineer (React & TypeScript)',
    recruiterRecommendation: 'Shortlisted · 94% AI Match',
    reviewerRecommendation: 'Strongly Recommended (5/5)',
    selectionStatus: 'Ready for Offer',
    expectedJoiningDate: 'Jan 25, 2027',
    historySummary: 'Applied Dec 14 → AI Match 94% → Reviewer Strongly Recommended',
  },
  {
    id: 'hr-cand-3',
    name: 'Riya Sen',
    jobRole: 'Product Designer (UI/UX)',
    recruiterRecommendation: 'Shortlisted · Strong Portfolio',
    reviewerRecommendation: 'Recommended (4.5/5)',
    selectionStatus: 'Offer Accepted',
    expectedJoiningDate: 'Jan 06, 2027',
    historySummary: 'Offer accepted Dec 10 → Onboarding in progress',
  },
];

export const MOCK_HR_OFFERS: HROfferRecord[] = [
  {
    id: 'hroffer-1',
    candidateName: 'Aarav Sharma',
    candidateEmail: 'aarav.sharma@example.com',
    jobTitle: 'Frontend Engineering Intern',
    offerDate: 'Dec 15, 2026',
    joiningDate: 'Jan 12, 2027',
    compensation: '₹30,000 / month (Sample)',
    bonus: 'Full-time conversion review (Sample)',
    status: 'Sent',
    summary: 'Sample internship offer awaiting candidate response.',
  },
  {
    id: 'hroffer-2',
    candidateName: 'Ananya Deshmukh',
    candidateEmail: 'ananya.d@example.com',
    jobTitle: 'Senior Frontend Engineer (React & TypeScript)',
    offerDate: 'Dec 19, 2026',
    joiningDate: 'Jan 25, 2027',
    compensation: '₹28,00,000 / yr (Sample)',
    bonus: '10% Annual Performance Bonus (Sample)',
    status: 'Draft',
    summary: 'Draft offer ready for HR review and demo send.',
  },
  {
    id: 'hroffer-3',
    candidateName: 'Riya Sen',
    candidateEmail: 'riya.sen@example.com',
    jobTitle: 'Product Designer (UI/UX)',
    offerDate: 'Dec 08, 2026',
    joiningDate: 'Jan 06, 2027',
    compensation: '₹18,00,000 / yr (Sample)',
    bonus: 'Signing & Relocation Support (Sample)',
    status: 'Accepted',
    summary: 'Accepted offer; transitioned to employee onboarding.',
  },
];

export const MOCK_HR_ONBOARDING: HROnboardingEmployee[] = [
  {
    id: 'hronb-1',
    name: 'Riya Sen',
    jobRole: 'Product Designer (UI/UX)',
    joiningDate: 'Jan 06, 2027',
    status: 'In Progress',
    checklist: {
      personalInfo: true,
      educationVerification: true,
      identityVerification: true,
      policyAcknowledgement: false,
      emergencyContact: true,
      orientationSchedule: false,
    },
  },
  {
    id: 'hronb-2',
    name: 'Siddharth Rao',
    jobRole: 'Backend Engineer',
    joiningDate: 'Dec 28, 2026',
    status: 'Completed',
    checklist: {
      personalInfo: true,
      educationVerification: true,
      identityVerification: true,
      policyAcknowledgement: true,
      emergencyContact: true,
      orientationSchedule: true,
    },
  },
];

export const MOCK_HR_DOCUMENTS: HRDocumentItem[] = [
  {
    id: 'doc-1',
    candidateName: 'Riya Sen',
    category: 'Identity Document (Demo Placeholder)',
    submissionStatus: 'Submitted',
    verificationStatus: 'Verified',
    placeholderName: 'ID_Verification_Placeholder.pdf',
  },
  {
    id: 'doc-2',
    candidateName: 'Riya Sen',
    category: 'Education Certificate (Demo Placeholder)',
    submissionStatus: 'Submitted',
    verificationStatus: 'Pending',
    placeholderName: 'Degree_Certificate_Placeholder.pdf',
  },
  {
    id: 'doc-3',
    candidateName: 'Aarav Sharma',
    category: 'Academic Transcript (Demo Placeholder)',
    submissionStatus: 'Submitted',
    verificationStatus: 'Pending',
    placeholderName: 'Transcript_Placeholder.pdf',
  },
];

export const MOCK_HR_ANALYTICS = {
  offersSent: 14,
  offersAccepted: 11,
  offersDeclined: 2,
  onboardingCompletionRate: 83,
  pendingVerificationCount: 2,
  monthlyJoiningTrends: [
    { month: 'Sep', count: 3 },
    { month: 'Oct', count: 5 },
    { month: 'Nov', count: 4 },
    { month: 'Dec', count: 6 },
    { month: 'Jan', count: 8 },
  ],
};
