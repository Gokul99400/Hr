import { BarChart3, CheckCircle2, ClipboardCheck, Sparkles, TrendingUp } from 'lucide-react';
import { Badge, Card, StatCard } from '../../components/ui';
import { MOCK_RECRUITER_ANALYTICS } from '../../data/mockRecruiterAnalytics';
import { DashboardLayout } from '../../layouts/DashboardLayout';

/**
 * Recruiter Analytics Dashboard (Stage 5).
 * All statistics and charts are clearly labelled sample demo data.
 */
export function RecruiterAnalyticsPage() {
  const analytics = MOCK_RECRUITER_ANALYTICS;
  const maxMonthly = Math.max(
    ...analytics.applicationsOverTime.map((d) => d.count)
  );
  const maxJobApps = Math.max(
    ...analytics.jobWiseApplications.map((d) => d.count)
  );

  return (
    <DashboardLayout
      title="Recruitment Analytics"
      description="Visual overview of applications, pipeline health, assessment completion, and hiring progress. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'Recruiter Portal', to: '/recruiter/dashboard' },
        { label: 'Analytics' },
      ]}
      activeRole="recruiter"
    >
      {/* Demo Banner */}
      <Card variant="glass" className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge
            variant="cyan"
            className="border-cyan-400/30 bg-cyan-500/20 text-cyan-300"
          >
            <Sparkles className="h-3 w-3" />
            Sample Analytics · Demonstration Data Only
          </Badge>
          <span className="text-xs text-slate-300">
            Live metrics will connect via FastAPI in later integration stages.
          </span>
        </div>
      </Card>

      {/* Top KPI Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Assessment Completion"
          value={`${analytics.assessmentCompletionRate}%`}
          icon={ClipboardCheck}
          trend="+6% vs Nov"
          subtitle="Sample completion rate"
          tone="violet"
        />
        <StatCard
          title="Hiring Target Progress"
          value={`${analytics.hiringTargetProgress}%`}
          icon={TrendingUp}
          trend="11 of 15 roles"
          subtitle="Q4 sample goal"
          tone="cyan"
        />
        <StatCard
          title="December Applications"
          value={199}
          icon={BarChart3}
          trend="+48%"
          subtitle="Peak monthly volume"
          tone="emerald"
        />
      </div>

      {/* Charts Row 1: Applications Over Time + Pipeline Funnel */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-4 lg:col-span-6">
          <div>
            <h2 className="text-base font-bold text-navy-900">
              Applications Over Time (Sample)
            </h2>
            <p className="text-xs text-slate-500">Monthly application volume (Jul – Dec)</p>
          </div>

          <div className="flex h-52 items-end justify-between gap-3 rounded-2xl border border-slate-100 bg-surface-bg px-5 pt-6 pb-4">
            {analytics.applicationsOverTime.map((item) => {
              const heightPct = Math.round((item.count / maxMonthly) * 100);
              return (
                <div
                  key={item.month}
                  className="flex flex-1 flex-col items-center gap-2 h-full justify-end"
                >
                  <span className="font-mono text-xs font-bold text-navy-900">
                    {item.count}
                  </span>
                  <div
                    className="w-full max-w-[38px] rounded-t-lg bg-gradient-to-t from-violet-600 to-cyan-400 transition-all duration-300"
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-xs font-medium text-slate-500">
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="space-y-4 lg:col-span-6">
          <div>
            <h2 className="text-base font-bold text-navy-900">
              Recruitment Pipeline (Sample)
            </h2>
            <p className="text-xs text-slate-500">Conversion across hiring stages</p>
          </div>

          <div className="space-y-3">
            {analytics.pipelineStages.map((stage) => (
              <div key={stage.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-700">{stage.label}</span>
                  <span className="font-mono font-bold text-navy-900">
                    {stage.count} ({stage.percent}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500"
                    style={{ width: `${stage.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Charts Row 2: Job-wise Applications + Status Distribution */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-4 lg:col-span-7">
          <h2 className="text-base font-bold text-navy-900">
            Job-Wise Applications (Sample)
          </h2>
          <div className="space-y-3">
            {analytics.jobWiseApplications.map((item) => (
              <div key={item.job} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-700">{item.job}</span>
                  <span className="font-mono font-bold text-navy-900">
                    {item.count}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-navy-900"
                    style={{
                      width: `${Math.round((item.count / maxJobApps) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4 lg:col-span-5">
          <h2 className="text-base font-bold text-navy-900">
            Candidate Status Distribution (Sample)
          </h2>
          <div className="space-y-3">
            {analytics.statusDistribution.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-bg px-4 py-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`h-3 w-3 rounded-full ${item.colorClass}`} />
                  <span className="text-sm font-medium text-navy-900">
                    {item.label}
                  </span>
                </div>
                <span className="font-mono text-sm font-bold text-navy-900">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
          <p className="flex items-center gap-1.5 text-xs text-slate-500 pt-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            All hiring selections are human-verified.
          </p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
