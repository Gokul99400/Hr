import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmModal,
  EmptyState,
  StatCard,
  StatusBadge,
  type StatusType,
} from '../components/ui';
import { ROLE_CONFIGS } from '../config/roleNavigation';
import { useAuth } from '../context/AuthContext';
import { DashboardLayout } from '../layouts/DashboardLayout';
import type { UserRole } from '../types/roles';

interface SampleActivity {
  id: string;
  candidate: string;
  roleTitle: string;
  stage: string;
  status: StatusType;
  matchScore: string;
  time: string;
}

const sampleActivities: SampleActivity[] = [
  {
    id: 'act-1',
    candidate: 'Ananya Deshmukh',
    roleTitle: 'Frontend Developer (React)',
    stage: 'AI Resume Match Complete',
    status: 'ai_matched',
    matchScore: '94%',
    time: '10 mins ago',
  },
  {
    id: 'act-2',
    candidate: 'Kabir Mehta',
    roleTitle: 'Backend Engineer (FastAPI)',
    stage: 'Technical Assessment Assigned',
    status: 'assessment',
    matchScore: '88%',
    time: '45 mins ago',
  },
  {
    id: 'act-3',
    candidate: 'Sneha Kulkarni',
    roleTitle: 'Product Designer',
    stage: 'Recruiter Shortlisted',
    status: 'shortlisted',
    matchScore: '91%',
    time: '2 hours ago',
  },
  {
    id: 'act-4',
    candidate: 'Rahul Verma',
    roleTitle: 'QA Automation Engineer',
    stage: 'Awaiting Technical Review',
    status: 'pending',
    matchScore: '79%',
    time: 'Yesterday',
  },
];

const pipelineStages = [
  { label: 'Applications Received', count: 148, percent: 100 },
  { label: 'AI Screened & Ranked', count: 96, percent: 65 },
  { label: 'Assessment Completed', count: 52, percent: 35 },
  { label: 'Technical Review', count: 24, percent: 16 },
  { label: 'Selected for Offer', count: 9, percent: 6 },
];

/**
 * Stage 2 temporary dashboard preview demonstrating the shared DashboardLayout,
 * role-based sidebar navigation, and reusable UI components using sample data.
 */
export function DashboardPreviewPage() {
  const { user, switchDemoRole } = useAuth();
  const activeRole: UserRole = user?.role ?? 'recruiter';
  const setActiveRole = (role: UserRole) => switchDemoRole(role);
  const [searchQuery, setSearchQuery] = useState('');
  const [showEmptyDemo, setShowEmptyDemo] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const roleConfig = ROLE_CONFIGS[activeRole];

  const filteredActivities = sampleActivities.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.candidate.toLowerCase().includes(q) ||
      item.roleTitle.toLowerCase().includes(q) ||
      item.stage.toLowerCase().includes(q)
    );
  });

  return (
    <DashboardLayout
      title="Dashboard Preview"
      description={`Welcome back, ${roleConfig.sampleUserName}. Previewing the shared layout for ${roleConfig.label}.`}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Dashboard Preview' },
      ]}
      activeRole={activeRole}
      onSelectRole={setActiveRole}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowEmptyDemo((prev) => !prev)}
          >
            {showEmptyDemo ? 'Show Sample Activity' : 'Preview Empty State'}
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setConfirmOpen(true)}
          >
            Test Confirm Modal
          </Button>
        </>
      }
    >
      {/* Demonstration Notice & Role Switcher */}
      <Card variant="glass" className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan" className="bg-cyan-500/20 text-cyan-300 border-cyan-400/30">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Demonstration Mode · Sample Data Only
              </Badge>
            </div>
            <p className="text-sm text-slate-200">
              All numbers below are sample demonstration data (no FastAPI backend connected yet).
              Switch roles below to see how the Deep Navy sidebar adapts for each of the 5 roles:
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(Object.keys(ROLE_CONFIGS) as UserRole[]).map((roleKey) => {
              const cfg = ROLE_CONFIGS[roleKey];
              const selected = roleKey === activeRole;
              return (
                <button
                  key={roleKey}
                  type="button"
                  onClick={() => setActiveRole(roleKey)}
                  className={
                    selected
                      ? 'rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm cursor-pointer'
                      : 'rounded-lg border border-slate-600 bg-navy-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-navy-800 cursor-pointer'
                  }
                >
                  {cfg.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {actionMessage && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {actionMessage}
          </span>
          <button
            type="button"
            onClick={() => setActionMessage(null)}
            className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 4 KPI Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={148}
          icon={FileText}
          trend="+18%"
          subtitle="Sample this month"
          tone="violet"
        />
        <StatCard
          title="Active Jobs"
          value={6}
          icon={Briefcase}
          trend="2 urgent"
          subtitle="Open positions (Demo)"
          tone="cyan"
        />
        <StatCard
          title="Pending Reviews"
          value={12}
          icon={Clock}
          trend="Human review"
          trendUp={false}
          subtitle="Awaiting decision"
          tone="navy"
        />
        <StatCard
          title="Completed Assessments"
          value={52}
          icon={ClipboardCheck}
          trend="84% avg"
          subtitle="Automated + graded"
          tone="emerald"
        />
      </div>

      {/* Main Grid: Recent Activity + Pipeline Overview */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Activity */}
        <div className="lg:col-span-7">
          {showEmptyDemo || filteredActivities.length === 0 ? (
            <EmptyState
              title={
                showEmptyDemo
                  ? 'Empty State Preview'
                  : 'No matching sample activity'
              }
              description={
                showEmptyDemo
                  ? 'This is how YOGYATA displays a friendly message when a list has no items yet.'
                  : 'Try clearing your search filter in the topbar to see all sample activity.'
              }
              actionLabel={showEmptyDemo ? 'Restore Sample Activity' : 'Clear Search'}
              onAction={() => {
                setShowEmptyDemo(false);
                setSearchQuery('');
              }}
            />
          ) : (
            <Card className="p-0 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <div>
                  <h2 className="text-base font-semibold text-navy-900">
                    Recent Activity (Demo)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Latest sample updates across the 12-step hiring lifecycle
                  </p>
                </div>
                <Badge variant="neutral">Sample Data</Badge>
              </div>

              <div className="divide-y divide-slate-100">
                {filteredActivities.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-2 px-6 py-4 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-navy-900">
                          {item.candidate}
                        </p>
                        <span className="font-mono text-xs font-semibold text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded-md">
                          {item.matchScore} AI Match
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        {item.roleTitle} · <span className="text-slate-500">{item.stage}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <StatusBadge status={item.status} />
                      <span className="text-[11px] text-slate-400">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Right Column: Pipeline Funnel + Quick Actions */}
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-navy-900">
                  Pipeline Overview (Demo)
                </h2>
                <p className="text-xs text-slate-500">
                  Visual breakdown of sample candidate progression
                </p>
              </div>
              <Users className="h-5 w-5 text-violet-600" aria-hidden="true" />
            </div>

            <div className="space-y-3.5">
              {pipelineStages.map((stage) => (
                <div key={stage.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700">{stage.label}</span>
                    <span className="font-mono font-semibold text-navy-900">
                      {stage.count}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-300"
                      style={{ width: `${stage.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="mb-3 text-base font-semibold text-navy-900">
              Quick Actions
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-bg p-3.5 text-left transition-colors hover:border-violet-300 hover:bg-violet-50/40 cursor-pointer"
              >
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    Approve Sample Shortlist
                  </p>
                  <p className="text-xs text-slate-500">
                    Opens the reusable ConfirmModal dialog
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-violet-600 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setShowEmptyDemo((prev) => !prev)}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-bg p-3.5 text-left transition-colors hover:border-cyan-300 hover:bg-cyan-50/40 cursor-pointer"
              >
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    Toggle Empty State Component
                  </p>
                  <p className="text-xs text-slate-500">
                    Preview how empty queues look to users
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-cyan-600 shrink-0" />
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Reusable ConfirmModal Demo */}
      <ConfirmModal
        isOpen={confirmOpen}
        title="Confirm Sample Action"
        description="This reusable ConfirmModal protects critical human decisions (like shortlisting, rejecting, or sending an offer) from accidental clicks."
        confirmLabel="Yes, Confirm Demo"
        onConfirm={() => {
          setConfirmOpen(false);
          setActionMessage('Sample confirmation accepted! (No backend changes made.)');
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </DashboardLayout>
  );
}
