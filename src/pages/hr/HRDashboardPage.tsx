import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Clock,
  FileText,
  Gift,
  UserCheck,
} from 'lucide-react';
import { Badge, Button, Card, StatCard, StatusBadge } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import {
  MOCK_HR_DOCUMENTS,
  MOCK_HR_OFFERS,
  MOCK_HR_ONBOARDING,
  MOCK_HR_SELECTED_CANDIDATES,
} from '../../data/mockHRData';
import { DashboardLayout } from '../../layouts/DashboardLayout';

/**
 * HR & Onboarding Officer Dashboard Overview (Stage 6).
 */
export function HRDashboardPage() {
  const { user } = useAuth();
  const hrName = user?.name || 'Meera Kapoor';

  const totalSelected = MOCK_HR_SELECTED_CANDIDATES.length;
  const pendingOffers = MOCK_HR_OFFERS.filter(
    (o) => o.status === 'Draft' || o.status === 'Sent'
  ).length;
  const acceptedOffers = MOCK_HR_OFFERS.filter(
    (o) => o.status === 'Accepted'
  ).length;
  const employeesOnboarding = MOCK_HR_ONBOARDING.filter(
    (e) => e.status === 'In Progress'
  ).length;
  const pendingVerification = MOCK_HR_DOCUMENTS.filter(
    (d) => d.verificationStatus === 'Pending'
  ).length;

  const recentHRActivities = [
    'Riya Sen accepted offer for Product Designer (Sample)',
    'Draft offer prepared for Ananya Deshmukh (Senior Frontend Engineer)',
    'Identity placeholder verified for Riya Sen',
    'New joining orientation scheduled for Jan 06, 2027 (Demo)',
  ];

  return (
    <DashboardLayout
      title={`Welcome back, ${hrName}`}
      description="Manage selected candidates, issue sample offers, verify documents, and track onboarding. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'HR & Onboarding', to: '/hr/dashboard' },
        { label: 'Overview' },
      ]}
      activeRole="hr"
      actions={
        <>
          <Link to="/hr/documents">
            <Button variant="outline" size="sm" leftIcon={<FileText className="h-4 w-4" />}>
              Verify Documents
            </Button>
          </Link>
          <Link to="/hr/offers">
            <Button variant="primary" size="sm" leftIcon={<Gift className="h-4 w-4" />}>
              Manage Offers
            </Button>
          </Link>
        </>
      }
    >
      {/* 5 KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          title="Selected Candidates"
          value={totalSelected}
          icon={UserCheck}
          subtitle="Approved for offer"
          tone="violet"
        />
        <StatCard
          title="Pending Offers"
          value={pendingOffers}
          icon={Clock}
          subtitle="Draft or Sent"
          tone="navy"
        />
        <StatCard
          title="Accepted Offers"
          value={acceptedOffers}
          icon={Gift}
          subtitle="Ready for onboarding"
          tone="emerald"
        />
        <StatCard
          title="Onboarding Active"
          value={employeesOnboarding}
          icon={CheckSquare}
          subtitle="New hires in progress"
          tone="cyan"
        />
        <StatCard
          title="Pending Docs"
          value={pendingVerification}
          icon={FileText}
          trend="Review needed"
          trendUp={false}
          subtitle="Verification queue"
          tone="violet"
        />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Upcoming Joining Dates */}
        <Card className="p-0 overflow-hidden lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="text-base font-bold text-navy-900">
                Upcoming Joining Dates (Demo)
              </h2>
              <p className="text-xs text-slate-500">
                Selected candidates and new hires scheduled to join
              </p>
            </div>
            <Link
              to="/hr/onboarding"
              className="text-xs font-semibold text-violet-600 hover:underline"
            >
              Onboarding Tracker
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {MOCK_HR_SELECTED_CANDIDATES.map((cand) => (
              <div
                key={cand.id}
                className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-navy-900">{cand.name}</p>
                  <p className="text-xs text-slate-500">{cand.jobRole}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="flex items-center gap-1.5 font-mono text-xs text-navy-900">
                    <Calendar className="h-3.5 w-3.5 text-cyan-600" />
                    {cand.expectedJoiningDate}
                  </span>
                  <StatusBadge
                    status={
                      cand.selectionStatus === 'Offer Accepted'
                        ? 'accepted'
                        : cand.selectionStatus === 'Offer Sent'
                        ? 'assessment'
                        : 'shortlisted'
                    }
                    label={cand.selectionStatus}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent HR Activities & Quick Actions */}
        <div className="space-y-6 lg:col-span-5">
          <Card className="space-y-3">
            <h2 className="text-base font-bold text-navy-900">
              Recent HR Activities
            </h2>
            <ul className="space-y-2.5 text-xs text-slate-600">
              {recentHRActivities.map((act) => (
                <li key={act} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="space-y-2.5">
            <h2 className="text-base font-bold text-navy-900">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                to="/hr/candidates"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-bg p-3 text-sm font-semibold text-navy-900 hover:border-violet-300"
              >
                <span>Review Selected Candidates</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
              <Link
                to="/hr/analytics"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-bg p-3 text-sm font-semibold text-navy-900 hover:border-cyan-300"
              >
                <span className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-cyan-600" />
                  View HR Analytics
                </span>
                <Badge variant="neutral">Demo</Badge>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
