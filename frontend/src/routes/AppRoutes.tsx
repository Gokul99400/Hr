import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '../components/auth/ProtectedRoute';
import { MainLayout } from '../layouts/MainLayout';
import { CandidateApplicationsPage } from '../pages/candidate/CandidateApplicationsPage';
import { CandidateAssessmentPage } from '../pages/candidate/CandidateAssessmentPage';
import { CandidateDashboardPage } from '../pages/candidate/CandidateDashboardPage';
import { CandidateOfferPage } from '../pages/candidate/CandidateOfferPage';
import { CandidateOnboardingPage } from '../pages/candidate/CandidateOnboardingPage';
import { CandidateProfilePage } from '../pages/candidate/CandidateProfilePage';
import { AIResumeScreeningPage } from '../pages/recruiter/AIResumeScreeningPage';
import { CreateJobPage } from '../pages/recruiter/CreateJobPage';
import { RecruiterAnalyticsPage } from '../pages/recruiter/RecruiterAnalyticsPage';
import { RecruiterCandidateDetailsPage } from '../pages/recruiter/RecruiterCandidateDetailsPage';
import { RecruiterCandidatesPage } from '../pages/recruiter/RecruiterCandidatesPage';
import { RecruiterDashboardPage } from '../pages/recruiter/RecruiterDashboardPage';
import { RecruiterInterviewsPage } from '../pages/recruiter/RecruiterInterviewsPage';
import { RecruiterJobsPage } from '../pages/recruiter/RecruiterJobsPage';
import { RecruiterReviewPage } from '../pages/recruiter/RecruiterReviewPage';
import { HRAnalyticsPage } from '../pages/hr/HRAnalyticsPage';
import { HRDashboardPage } from '../pages/hr/HRDashboardPage';
import { HRDocumentVerificationPage } from '../pages/hr/HRDocumentVerificationPage';
import { HROfferManagementPage } from '../pages/hr/HROfferManagementPage';
import { HROnboardingManagementPage } from '../pages/hr/HROnboardingManagementPage';
import { HRSelectedCandidatesPage } from '../pages/hr/HRSelectedCandidatesPage';
import { ReviewerFeedbackPage } from '../pages/reviewer/ReviewerFeedbackPage';
import { TechnicalAssessmentReviewPage } from '../pages/reviewer/TechnicalAssessmentReviewPage';
import { TechnicalInterviewEvaluationPage } from '../pages/reviewer/TechnicalInterviewEvaluationPage';
import { TechnicalReviewerDashboardPage } from '../pages/reviewer/TechnicalReviewerDashboardPage';
import { DashboardPreviewPage } from '../pages/DashboardPreviewPage';
import { JobBoardPage } from '../pages/JobBoardPage';
import { JobDetailsPage } from '../pages/JobDetailsPage';
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { RegisterPage } from '../pages/RegisterPage';
import { UiPreviewPage } from '../pages/UiPreviewPage';
import { AdminCandidatesPage } from '../pages/admin/AdminCandidatesPage';
import { AdminOverviewPage } from '../pages/admin/AdminOverviewPage';
import { JobManagementPage } from '../pages/admin/JobManagementPage';
import { CandidateProfilePage as ApplicantCandidateProfilePage } from '../pages/applicant/CandidateProfilePage';

/**
 * Central React Router configuration for Stage 4.
 * Public pages use MainLayout; protected role routes use ProtectedRoute.
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/"
        element={
          <MainLayout>
            <LandingPage />
          </MainLayout>
        }
      />
      <Route
        path="/jobs"
        element={
          <MainLayout>
            <JobBoardPage />
          </MainLayout>
        }
      />
      <Route
        path="/jobs/:id"
        element={
          <MainLayout>
            <JobDetailsPage />
          </MainLayout>
        }
      />
      <Route
        path="/login"
        element={
          <MainLayout>
            <LoginPage />
          </MainLayout>
        }
      />
      <Route
        path="/register"
        element={
          <MainLayout>
            <RegisterPage />
          </MainLayout>
        }
      />
      <Route
        path="/design-system"
        element={
          <MainLayout>
            <UiPreviewPage />
          </MainLayout>
        }
      />

      {/* Stage 1 Applicant Profile & Admin Placeholder Routes */}
      <Route
        path="/applicant/dashboard"
        element={
          <MainLayout>
            <ApplicantCandidateProfilePage />
          </MainLayout>
        }
      />
      {/* HR Admin Portal Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <MainLayout>
            <AdminOverviewPage />
          </MainLayout>
        }
      />
      <Route
        path="/admin/jobs"
        element={
          <MainLayout>
            <JobManagementPage />
          </MainLayout>
        }
      />
      <Route
        path="/admin/candidates"
        element={
          <MainLayout>
            <AdminCandidatesPage />
          </MainLayout>
        }
      />

      {/* Candidate Portal Routes (Stage 4) */}
      <Route
        path="/candidate/dashboard"
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <CandidateDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/candidate/applications"
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <CandidateApplicationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/candidate/resume-analysis"
        element={<Navigate to="/candidate/dashboard" replace />}
      />
      <Route
        path="/candidate/assessments"
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <CandidateAssessmentPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/candidate/offers"
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <CandidateOfferPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/candidate/onboarding"
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <CandidateOnboardingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/candidate/profile"
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <CandidateProfilePage />
          </ProtectedRoute>
        }
      />

      {/* Recruiter Portal Routes (Stage 5) */}
      <Route
        path="/recruiter/dashboard"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <RecruiterDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/jobs"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <RecruiterJobsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/jobs/new"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <CreateJobPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/jobs/:id/edit"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <CreateJobPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/candidates"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <RecruiterCandidatesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/candidates/:id"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <RecruiterCandidateDetailsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/ai-screening"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <AIResumeScreeningPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/reviews"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <RecruiterReviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/interviews"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <RecruiterInterviewsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter/analytics"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <RecruiterAnalyticsPage />
          </ProtectedRoute>
        }
      />

      {/* Technical Reviewer Portal Routes (Stage 6) */}
      <Route
        path="/reviewer/dashboard"
        element={
          <ProtectedRoute allowedRoles={['reviewer']}>
            <TechnicalReviewerDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/reviewer/assessments"
        element={
          <ProtectedRoute allowedRoles={['reviewer']}>
            <TechnicalAssessmentReviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/reviewer/interviews"
        element={
          <ProtectedRoute allowedRoles={['reviewer']}>
            <TechnicalInterviewEvaluationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/reviewer/feedback"
        element={
          <ProtectedRoute allowedRoles={['reviewer']}>
            <ReviewerFeedbackPage />
          </ProtectedRoute>
        }
      />

      {/* HR / Onboarding Officer Portal Routes (Stage 6) */}
      <Route
        path="/hr/dashboard"
        element={
          <ProtectedRoute allowedRoles={['hr']}>
            <HRDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/candidates"
        element={
          <ProtectedRoute allowedRoles={['hr']}>
            <HRSelectedCandidatesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/offers"
        element={
          <ProtectedRoute allowedRoles={['hr']}>
            <HROfferManagementPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/onboarding"
        element={
          <ProtectedRoute allowedRoles={['hr']}>
            <HROnboardingManagementPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/documents"
        element={
          <ProtectedRoute allowedRoles={['hr']}>
            <HRDocumentVerificationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/analytics"
        element={
          <ProtectedRoute allowedRoles={['hr']}>
            <HRAnalyticsPage />
          </ProtectedRoute>
        }
      />

      {/* Shared Dashboard Preview (Stage 2) */}
      <Route
        path="/dashboard-preview"
        element={
          <ProtectedRoute>
            <DashboardPreviewPage />
          </ProtectedRoute>
        }
      />

      {/* 404 Fallback */}
      <Route
        path="*"
        element={
          <MainLayout>
            <NotFoundPage />
          </MainLayout>
        }
      />
    </Routes>
  );
}
