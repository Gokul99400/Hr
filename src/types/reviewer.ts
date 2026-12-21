export type ReviewerRecommendation =
  | 'Strongly Recommended'
  | 'Recommended'
  | 'Further Evaluation Required';

export interface ReviewerAssessmentItem {
  id: string;
  candidateName: string;
  jobRole: string;
  assessmentTitle: string;
  submissionDate: string;
  status: 'Pending Review' | 'Reviewed';
  sampleScore: number;
  answers: Array<{ question: string; candidateAnswer: string }>;
  ratings: {
    problemSolving: number;
    fundamentals: number;
    technicalKnowledge: number;
    codeQuality: number;
    communication: number;
  };
  reviewerFeedback: string;
}

export interface ReviewerInterviewItem {
  id: string;
  candidateName: string;
  jobRole: string;
  interviewDate: string;
  interviewType: string;
  profileSummary: string;
  technicalQuestions: string[];
  observations: string;
  strengths: string;
  improvements: string;
  skillsScore: number;
  overallFeedback: string;
  recommendation: ReviewerRecommendation;
}

export interface ReviewerFeedbackRecord {
  id: string;
  candidateName: string;
  jobRole: string;
  status: 'Pending' | 'Draft' | 'Submitted';
  rating: number;
  comments: string;
  updatedAt: string;
}
