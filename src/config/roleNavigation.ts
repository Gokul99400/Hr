import {
  Activity,
  BarChart3,
  Briefcase,
  CalendarClock,
  CheckSquare,
  ClipboardCheck,
  FileCheck,
  FileText,
  Gift,
  LayoutDashboard,
  Settings,
  Shield,
  Sparkles,
  User,
  UserCheck,
  Users,
} from 'lucide-react';
import type { RoleConfig, UserRole } from '../types/roles';

/**
 * Role-based navigation configuration for all five YOGYATA user roles.
 * In Stage 2, all items point to /dashboard-preview or placeholder routes
 * until individual role pages are built in Stages 3-7.
 */
export const ROLE_CONFIGS: Record<UserRole, RoleConfig> = {
  candidate: {
    id: 'candidate',
    label: 'Applicant / Candidate',
    shortLabel: 'Candidate',
    sampleUserName: 'Aarav Sharma',
    sampleEmail: 'aarav.sharma@example.com',
    navItems: [
      { id: 'overview', label: 'Overview', to: '/candidate/dashboard', icon: LayoutDashboard },
      { id: 'jobs', label: 'Find Jobs', to: '/jobs', icon: Briefcase },
      { id: 'applications', label: 'My Applications', to: '/candidate/applications', icon: FileText, badge: '3' },
      { id: 'resume-analysis', label: 'Resume Analysis', to: '/candidate/resume-analysis', icon: Sparkles },
      { id: 'assessments', label: 'Assessments', to: '/candidate/assessments', icon: ClipboardCheck, badge: '1' },
      { id: 'offers', label: 'Offers', to: '/candidate/offers', icon: Gift, badge: '1' },
      { id: 'onboarding', label: 'Onboarding', to: '/candidate/onboarding', icon: CheckSquare },
      { id: 'profile', label: 'My Profile', to: '/candidate/profile', icon: User },
    ],
  },
  recruiter: {
    id: 'recruiter',
    label: 'Recruiter / Administrator',
    shortLabel: 'Recruiter',
    sampleUserName: 'Priya Nair',
    sampleEmail: 'priya.nair@yogyata.ai',
    navItems: [
      { id: 'overview', label: 'Overview', to: '/recruiter/dashboard', icon: LayoutDashboard },
      { id: 'jobs', label: 'Job Management', to: '/recruiter/jobs', icon: Briefcase, badge: '3' },
      { id: 'candidates', label: 'Candidates', to: '/recruiter/candidates', icon: Users, badge: '6' },
      { id: 'ai-screening', label: 'AI Screening', to: '/recruiter/ai-screening', icon: Sparkles },
      { id: 'reviews', label: 'Reviews', to: '/recruiter/reviews', icon: UserCheck },
      { id: 'interviews', label: 'Interviews', to: '/recruiter/interviews', icon: CalendarClock, badge: '2' },
      { id: 'analytics', label: 'Analytics', to: '/recruiter/analytics', icon: BarChart3 },
    ],
  },
  reviewer: {
    id: 'reviewer',
    label: 'Technical Reviewer',
    shortLabel: 'Reviewer',
    sampleUserName: 'Rohan Verma',
    sampleEmail: 'rohan.verma@yogyata.ai',
    navItems: [
      { id: 'overview', label: 'Overview', to: '/reviewer/dashboard', icon: LayoutDashboard },
      { id: 'assessments', label: 'Assigned Assessments', to: '/reviewer/assessments', icon: ClipboardCheck, badge: '1' },
      { id: 'interviews', label: 'Interview Evaluation', to: '/reviewer/interviews', icon: CalendarClock },
      { id: 'feedback', label: 'Feedback History', to: '/reviewer/feedback', icon: FileCheck },
    ],
  },
  hr: {
    id: 'hr',
    label: 'HR / Onboarding Officer',
    shortLabel: 'HR Officer',
    sampleUserName: 'Meera Kapoor',
    sampleEmail: 'meera.kapoor@yogyata.ai',
    navItems: [
      { id: 'overview', label: 'Overview', to: '/hr/dashboard', icon: LayoutDashboard },
      { id: 'candidates', label: 'Selected Candidates', to: '/hr/candidates', icon: UserCheck },
      { id: 'offers', label: 'Offer Management', to: '/hr/offers', icon: Gift, badge: '3' },
      { id: 'onboarding', label: 'Onboarding', to: '/hr/onboarding', icon: CheckSquare, badge: '2' },
      { id: 'documents', label: 'Document Verification', to: '/hr/documents', icon: FileText, badge: '2' },
      { id: 'analytics', label: 'HR Analytics', to: '/hr/analytics', icon: BarChart3 },
    ],
  },
  admin: {
    id: 'admin',
    label: 'System Administrator',
    shortLabel: 'Sys Admin',
    sampleUserName: 'Vikram Joshi',
    sampleEmail: 'vikram.joshi@yogyata.ai',
    navItems: [
      { id: 'overview', label: 'Dashboard', to: '/dashboard-preview', icon: LayoutDashboard },
      { id: 'users', label: 'Users & Roles', to: '/dashboard-preview#users', icon: Shield },
      { id: 'settings', label: 'Platform Settings', to: '/dashboard-preview#settings', icon: Settings },
      { id: 'logs', label: 'Audit Logs', to: '/dashboard-preview#logs', icon: Activity },
    ],
  },
};
