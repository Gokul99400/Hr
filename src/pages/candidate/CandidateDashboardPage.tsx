import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckSquare,
  ClipboardCheck,
  Clock,
  FileText,
  Gift,
  Sparkles,
  User,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  StatCard,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { MOCK_APPLICATIONS } from '../../data/mockApplications';
import { MOCK_ASSESSMENTS } from '../../data/mockAssessments';
import { MOCK_JOBS } from '../../data/mockJobs';
import { DashboardLayout } from '../../layouts/DashboardLayout';

/**
 * Candidate Dashboard Overview (Stage 4).
 */
export function CandidateDashboardPage() {
  const { user } = useAuth();
  const candidateName = user?.name || 'Aarav Sharma';

  const totalApplications = MOCK_APPLICATIONS.length;
  const underReview = MOCK_APPLICATIONS.filter(
    (app) => app.status === 'in_review' || app.status === 'assessment'
  ).length;
  const pendingAssessments = MOCK_ASSESSMENTS.filter(
    (a) => a.status === 'pending'
  ).length;
  const offersReceived = 1;
  const profileCompletion = 85;

  const recommendedJobs = MOCK_JOBS.slice(0, 3);

  return (
    <DashboardLayout
      title={`Welcome back, ${candidateName}`}
      description="Track your applications, complete assessments, and manage your onboarding in one place. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'Candidate Portal', to: '/candidate/dashboard' },
        { label: 'Overview' },
      ]}
      activeRole="candidate"
      actions={
        <>
          <Link to="/jobs">
            <Button variant="outline" size="sm" leftIcon={<Briefcase className="h-4 w-4" />}>
              Find Jobs
            </Button>
          </Link>
          <Link to="/candidate/assessments">
            <Button variant="primary" size="sm" leftIcon={<ClipboardCheck className="h-4 w-4" />}>
              Pending Assessment
            </Button>
          </Link>
        </>
      }
    >
      {/* Profile Completion Banner */}
      <Card variant="glass" className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Badge
                variant="cyan"
                className="border-cyan-400/30 bg-cyan-500/20 text-cyan-300"
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Candidate Profile · {profileCompletion}% Complete
              </Badge>
            </div>
            <p className="text-sm text-slate-200">
              Your resume and core skills are saved. Review your profile details to keep
              AI matching accurate.
            </p>
            <div className="h-2 w-full max-w-md overflow-hidden rounded-full bg-navy-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>
          </div>

          <Link to="/candidate/profile" className="shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="border-slate-500 bg-navy-800 text-white hover:bg-navy-700"
              leftIcon={<User className="h-4 w-4" />}
            >
              View / Edit Profile
            </Button>
          </Link>
        </div>
      </Card>

      {/* 4 KPI Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={totalApplications}
          icon={FileText}
          trend="Active"
          subtitle="Sample applications"
          tone="violet"
        />
        <StatCard
          title="Under Review"
          value={underReview}
          icon={Clock}
          trend="In progress"
          subtitle="Human & AI review"
          tone="cyan"
        />
        <StatCard
          title="Assessments Pending"
          value={pendingAssessments}
          icon={ClipboardCheck}
          trend="Due Dec 22"
          trendUp={false}
          subtitle="Action required"
          tone="navy"
        />
        <StatCard
          title="Offers Received"
          value={offersReceived}
          icon={Gift}
          trend="1 pending"
          subtitle="Review offer details"
          tone="emerald"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Application Activity */}
        <div className="lg:col-span-7">
          <Card className="p-0 overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-base font-semibold text-navy-900">
                  Recent Application Activity (Demo)
                </h2>
                <p className="text-xs text-slate-500">
                  Latest updates on your submitted job applications
                </p>
              </div>
              <Link
                to="/candidate/applications"
                className="text-xs font-semibold text-violet-600 hover:underline"
              >
                View All
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {MOCK_APPLICATIONS.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col gap-3 px-6 py-4 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-navy-900">
                      {app.jobTitle}
                    </p>
                    <p className="text-xs text-slate-500">
                      {app.company} · Applied {app.appliedDate}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <StatusBadge status={app.status} />
                    <Link to="/candidate/applications">
                      <Button variant="ghost" size="sm">
                        Track
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Quick Actions & Recommended Jobs */}
        <div className="space-y-6 lg:col-span-5">
          <Card className="space-y-3">
            <h2 className="text-base font-semibold text-navy-900">Quick Actions</h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <Link
                to="/candidate/resume-analysis"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-bg p-3 text-left transition-colors hover:border-violet-300 hover:bg-violet-50/40"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-violet-600 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-navy-900">
                      View AI Resume Analysis
                    </p>
                    <p className="text-xs text-slate-500">Sample skill match insights</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>

              <Link
                to="/candidate/offers"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-bg p-3 text-left transition-colors hover:border-cyan-300 hover:bg-cyan-50/40"
              >
                <div className="flex items-center gap-3">
                  <Gift className="h-4 w-4 text-cyan-600 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-navy-900">
                      Review Pending Offer
                    </p>
                    <p className="text-xs text-slate-500">Frontend Engineering Intern</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>

              <Link
                to="/candidate/onboarding"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-bg p-3 text-left transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
              >
                <div className="flex items-center gap-3">
                  <CheckSquare className="h-4 w-4 text-emerald-600 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-navy-900">
                      Onboarding Checklist
                    </p>
                    <p className="text-xs text-slate-500">3 of 7 tasks completed (Demo)</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            </div>
          </Card>

          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-navy-900">
                Recommended Jobs (Sample)
              </h2>
              <Link to="/jobs" className="text-xs font-semibold text-violet-600 hover:underline">
                Browse All
              </Link>
            </div>

            <div className="space-y-2.5">
              {recommendedJobs.map((job) => (
                <Link
                  key={job.id}
                  to={`/jobs/${job.id}`}
                  className="block rounded-xl border border-slate-200 p-3 transition-colors hover:border-violet-300 hover:bg-slate-50"
                >
                  <p className="text-sm font-semibold text-navy-900">{job.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {job.company} · {job.location}
                  </p>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
