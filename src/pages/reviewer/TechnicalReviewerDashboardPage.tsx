import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck,
  Users,
} from 'lucide-react';
import { Badge, Button, Card, StatCard, StatusBadge } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import {
  MOCK_REVIEWER_ASSESSMENTS,
  MOCK_REVIEWER_FEEDBACK,
  MOCK_REVIEWER_INTERVIEWS,
} from '../../data/mockReviewerData';
import { DashboardLayout } from '../../layouts/DashboardLayout';

/**
 * Technical Reviewer Dashboard Overview (Stage 6).
 */
export function TechnicalReviewerDashboardPage() {
  const { user } = useAuth();
  const reviewerName = user?.name || 'Rohan Verma';

  const pendingReviews = MOCK_REVIEWER_ASSESSMENTS.filter(
    (a) => a.status === 'Pending Review'
  ).length;
  const completedAssessments = MOCK_REVIEWER_ASSESSMENTS.filter(
    (a) => a.status === 'Reviewed'
  ).length;
  const reviewsCompleted = MOCK_REVIEWER_FEEDBACK.filter(
    (f) => f.status === 'Submitted'
  ).length;

  return (
    <DashboardLayout
      title={`Welcome back, ${reviewerName}`}
      description="Review technical assessments, record interview observations, and submit structured scorecards. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'Technical Reviewer', to: '/reviewer/dashboard' },
        { label: 'Overview' },
      ]}
      activeRole="reviewer"
      actions={
        <>
          <Link to="/reviewer/interviews">
            <Button variant="outline" size="sm" leftIcon={<CalendarClock className="h-4 w-4" />}>
              Interview Evaluation
            </Button>
          </Link>
          <Link to="/reviewer/assessments">
            <Button variant="primary" size="sm" leftIcon={<ClipboardCheck className="h-4 w-4" />}>
              Pending Assessments
            </Button>
          </Link>
        </>
      }
    >
      {/* 4 KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Assigned Candidates"
          value={MOCK_REVIEWER_FEEDBACK.length}
          icon={Users}
          subtitle="Active technical queue"
          tone="violet"
        />
        <StatCard
          title="Pending Reviews"
          value={pendingReviews}
          icon={Clock}
          trend="Action needed"
          trendUp={false}
          subtitle="Awaiting evaluation"
          tone="navy"
        />
        <StatCard
          title="Completed Assessments"
          value={completedAssessments}
          icon={ClipboardCheck}
          subtitle="Scored (Sample)"
          tone="cyan"
        />
        <StatCard
          title="Reviews Completed"
          value={reviewsCompleted}
          icon={FileCheck}
          subtitle="Submitted scorecards"
          tone="emerald"
        />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Pending Review Queue & Recent Submissions */}
        <Card className="p-0 overflow-hidden lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="text-base font-bold text-navy-900">
                Pending Review Queue &amp; Submissions (Demo)
              </h2>
              <p className="text-xs text-slate-500">
                Candidates assigned for technical assessment evaluation
              </p>
            </div>
            <Link
              to="/reviewer/assessments"
              className="text-xs font-semibold text-violet-600 hover:underline"
            >
              Open Queue
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {MOCK_REVIEWER_ASSESSMENTS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 px-6 py-4 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-navy-900">
                      {item.candidateName}
                    </p>
                    <Badge variant="cyan">{item.sampleScore}% Auto Score (Sample)</Badge>
                  </div>
                  <p className="text-xs text-slate-500">
                    {item.jobRole} · Submitted {item.submissionDate}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <StatusBadge
                    status={item.status === 'Reviewed' ? 'completed' : 'pending'}
                    label={item.status}
                  />
                  <Link to="/reviewer/assessments">
                    <Button variant="outline" size="sm">
                      Evaluate
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Right Column: Upcoming Interviews & Quick Actions */}
        <div className="space-y-6 lg:col-span-5">
          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-navy-900">
                Upcoming Technical Interviews (Demo)
              </h2>
              <Link
                to="/reviewer/interviews"
                className="text-xs font-semibold text-violet-600 hover:underline"
              >
                Evaluate
              </Link>
            </div>
            <div className="space-y-2.5">
              {MOCK_REVIEWER_INTERVIEWS.map((interview) => (
                <div
                  key={interview.id}
                  className="rounded-xl border border-slate-200 bg-surface-bg p-3.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-navy-900">
                      {interview.candidateName}
                    </p>
                    <Badge variant="violet">{interview.interviewType}</Badge>
                  </div>
                  <p className="text-xs text-slate-500">{interview.jobRole}</p>
                  <p className="font-mono text-[11px] font-medium text-cyan-700">
                    {interview.interviewDate}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-2.5">
            <h2 className="text-base font-bold text-navy-900">Quick Actions</h2>
            <Link
              to="/reviewer/feedback"
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-bg p-3.5 transition-colors hover:border-violet-300"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span className="text-sm font-semibold text-navy-900">
                  Submit Pending Feedback
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
