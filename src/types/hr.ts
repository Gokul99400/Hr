export interface HRSelectedCandidate {
  id: string;
  name: string;
  jobRole: string;
  recruiterRecommendation: string;
  reviewerRecommendation: string;
  selectionStatus: 'Ready for Offer' | 'Offer Sent' | 'Offer Accepted';
  expectedJoiningDate: string;
  historySummary: string;
}

export interface HROfferRecord {
  id: string;
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  offerDate: string;
  joiningDate: string;
  compensation: string;
  bonus: string;
  status: 'Draft' | 'Sent' | 'Accepted' | 'Declined';
  summary: string;
}

export interface HROnboardingEmployee {
  id: string;
  name: string;
  jobRole: string;
  joiningDate: string;
  status: 'In Progress' | 'Completed';
  checklist: {
    personalInfo: boolean;
    educationVerification: boolean;
    identityVerification: boolean;
    policyAcknowledgement: boolean;
    emergencyContact: boolean;
    orientationSchedule: boolean;
  };
}

export interface HRDocumentItem {
  id: string;
  candidateName: string;
  category: string;
  submissionStatus: 'Submitted' | 'Not Submitted';
  verificationStatus: 'Pending' | 'Verified' | 'Resubmission Requested';
  placeholderName: string;
}
