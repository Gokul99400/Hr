import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileText,
  Plus,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  StatCard,
  StatusBadge,
} from '../../components/ui';
import { useAuth } from '../../context/useAuth';

import { MOCK_RECRUITER_CANDIDATES } from '../../data/mockRecruiterCandidates';
import { MOCK_RECRUITER_JOBS } from '../../data/mockRecruiterJobs';
import { DashboardLayout } from '../../layouts/DashboardLayout';

import { useRecruiter } from '../../context/RecruiterContext';

import { isInterviewUpcoming } from '../../utils/interviewDate';

/**
 * Recruiter & AI Intelligence Dashboard Overview (Stage 5).
 */
export function RecruiterDashboardPage() {
  const { user } = useAuth();
  const { interviews } = useRecruiter();
  const recruiterName = user?.name || 'Priya Nair';

  const activeJobs = MOCK_RECRUITER_JOBS.filter((j) => j.status === 'Active').length;
  const totalCandidates = MOCK_RECRUITER_CANDIDATES.length;
  const applicationsReceived = MOCK_RECRUITER_JOBS.reduce(
    (sum, j) => sum + j.applicantsCount,
    0
  );
  const shortlistedCount = MOCK_RECRUITER_CANDIDATES.filter(
    (c) => c.status === 'shortlisted'
  ).length;
  const pendingReviews = MOCK_RECRUITER_CANDIDATES.filter(
    (c) => c.status === 'pending' || c.status === 'in_review'
  ).length;

  const upcomingInterviews = interviews.filter(isInterviewUpcoming);

  const recentActivity = [
    'AI Resume Screening completed for Ananya Deshmukh (94% Sample Match)',
    'Priya Nair shortlisted Ananya Deshmukh for Senior Frontend Engineer',
    'Technical Assessment assigned to Kabir Mehta (Backend Engineer)',
    'New application received from Neha Iyer (Frontend Engineer)',
  ];

  return (
    <DashboardLayout
      title={`Welcome back, ${recruiterName}`}
      description="Monitor hiring pipelines, inspect AI-assisted screening insights, and guide human-controlled decisions. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'Recruiter Portal', to: '/recruiter/dashboard' },
        { label: 'Overview' },
      ]}
      activeRole="recruiter"
      actions={
        <>
          <Link to="/recruiter/ai-screening">
            <Button variant="outline" size="sm" leftIcon={<Sparkles className="h-4 w-4" />}>
              AI Screening
            </Button>
          </Link>
          <Link to="/recruiter/jobs/new">
            <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
              Create New Job
            </Button>
          </Link>
        </>
      }
    >
      {/* AI Screening Overview Banner */}
      <Card variant="glass" className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <Badge
              variant="cyan"
              className="border-cyan-400/30 bg-cyan-500/20 text-cyan-300"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              AI Screening Overview · Decision Support Only
            </Badge>
            <p className="text-sm text-slate-200">
              AI has summarized <strong className="text-white">{totalCandidates} sample candidates</strong> across{' '}
              <strong className="text-white">{activeJobs} active openings</strong>. Human recruiters
              review every profile—no candidate is ever auto-rejected.
            </p>
          </div>
          <Link to="/recruiter/ai-screening" className="shrink-0">
            <Button variant="primary" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Open AI Screening
            </Button>
          </Link>
        </div>
      </Card>

      {/* 5 KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          title="Active Openings"
          value={activeJobs}
          icon={Briefcase}
          subtitle="Open job postings"
          tone="violet"
        />
        <StatCard
          title="Total Candidates"
          value={totalCandidates}
          icon={Users}
          subtitle="In sample pipeline"
          tone="cyan"
        />
        <StatCard
          title="Applications"
          value={applicationsReceived}
          icon={FileText}
          trend="+14%"
          subtitle="Total received (Demo)"
          tone="navy"
        />
        <StatCard
          title="Shortlisted"
          value={shortlistedCount}
          icon={UserCheck}
          subtitle="Human approved"
          tone="emerald"
        />
        <StatCard
          title="Pending Reviews"
          value={pendingReviews}
          icon={Clock}
          trend="Action needed"
          trendUp={false}
          subtitle="Awaiting recruiter"
          tone="violet"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Applications */}
        <Card className="p-0 overflow-hidden lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="text-base font-semibold text-navy-900">
                Recent Applications (Demo)
              </h2>
              <p className="text-xs text-slate-500">
                Latest candidates with simulated AI match scores
              </p>
            </div>
            <Link
              to="/recruiter/candidates"
              className="text-xs font-semibold text-violet-600 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {MOCK_RECRUITER_CANDIDATES.slice(0, 4).map((cand) => (
              <div
                key={cand.id}
                className="flex flex-col gap-3 px-6 py-4 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-navy-900">{cand.name}</p>
                    <span className="rounded-md bg-cyan-50 px-2 py-0.5 font-mono text-xs font-semibold text-cyan-700">
                      {cand.aiMatchScore}% AI Match (Demo)
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {cand.appliedJobTitle} · Applied {cand.appliedDate}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <StatusBadge status={cand.status} />
                  <Link to={`/recruiter/candidates/${cand.id}`}>
                    <Button variant="ghost" size="sm">
                      Profile
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Right Column: Upcoming Interviews, Quick Actions & Activity */}
        <div className="space-y-6 lg:col-span-5">
          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-navy-900">
                Upcoming Interviews (Demo)
              </h2>
              <Link
                to="/recruiter/interviews"
                className="text-xs font-semibold text-violet-600 hover:underline"
              >
                Manage
              </Link>
            </div>
            <div className="space-y-2.5">
              {upcomingInterviews.map((intItem) => (
                <div
                  key={intItem.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-surface-bg p-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-navy-900">
                      {intItem.candidateName}
                    </p>
                    <p className="text-xs text-slate-500">{intItem.jobTitle}</p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-violet-700">
                      <CalendarClock className="h-3.5 w-3.5" />
                      {intItem.date} · {intItem.time}
                    </p>
                  </div>
                  <Badge variant="cyan">{intItem.type}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-3">
            <h2 className="text-base font-semibold text-navy-900">
              Recent Recruitment Activity
            </h2>
            <ul className="space-y-2 text-xs text-slate-600">
              {recentActivity.map((act) => (
                <li key={act} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="space-y-2.5">
            <h2 className="text-base font-semibold text-navy-900">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2.5">
              <Link to="/recruiter/reviews">
                <Button variant="outline" size="sm" className="w-full" leftIcon={<UserCheck className="h-4 w-4" />}>
                  Review Queue
                </Button>
              </Link>
              <Link to="/recruiter/analytics">
                <Button variant="outline" size="sm" className="w-full" leftIcon={<BarChart3 className="h-4 w-4" />}>
                  Analytics
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
