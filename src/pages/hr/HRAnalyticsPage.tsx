import { CheckSquare, Clock, Gift, Sparkles, TrendingUp, XCircle } from 'lucide-react';
import { Badge, Card, StatCard } from '../../components/ui';
import { MOCK_HR_ANALYTICS } from '../../data/mockHRData';
import { DashboardLayout } from '../../layouts/DashboardLayout';

/**
 * HR & Onboarding Analytics Page (Stage 6).
 * All metrics and charts are clearly labelled sample demo data.
 */
export function HRAnalyticsPage() {
  const data = MOCK_HR_ANALYTICS;
  const maxTrend = Math.max(...data.monthlyJoiningTrends.map((t) => t.count));

  return (
    <DashboardLayout
      title="HR Analytics"
      description="Track offer acceptance, onboarding completion, and monthly joining trends. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'HR & Onboarding', to: '/hr/dashboard' },
        { label: 'HR Analytics' },
      ]}
      activeRole="hr"
    >
      <Card variant="glass" className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge
            variant="cyan"
            className="border-cyan-400/30 bg-cyan-500/20 text-cyan-300"
          >
            <Sparkles className="h-3 w-3" />
            Sample HR Metrics · Demonstration Data Only
          </Badge>
          <span className="text-xs text-slate-300">
            Frontend demo visualization without live backend connection.
          </span>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Offers Sent"
          value={data.offersSent}
          icon={Gift}
          tone="violet"
        />
        <StatCard
          title="Offers Accepted"
          value={data.offersAccepted}
          icon={TrendingUp}
          tone="emerald"
        />
        <StatCard
          title="Offers Declined"
          value={data.offersDeclined}
          icon={XCircle}
          tone="navy"
        />
        <StatCard
          title="Onboarding Rate"
          value={`${data.onboardingCompletionRate}%`}
          icon={CheckSquare}
          tone="cyan"
        />
        <StatCard
          title="Pending Verification"
          value={data.pendingVerificationCount}
          icon={Clock}
          tone="violet"
        />
      </div>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-navy-900">
            Monthly Joining Trends (Sample)
          </h2>
          <p className="text-xs text-slate-500">
            New employees joining per month (Sep – Jan)
          </p>
        </div>

        <div className="flex h-56 items-end justify-between gap-4 rounded-2xl border border-slate-100 bg-surface-bg px-6 pt-8 pb-4">
          {data.monthlyJoiningTrends.map((item) => {
            const heightPct = Math.round((item.count / maxTrend) * 100);
            return (
              <div
                key={item.month}
                className="flex flex-1 flex-col items-center justify-end gap-2 h-full"
              >
                <span className="font-mono text-xs font-bold text-navy-900">
                  {item.count}
                </span>
                <div
                  className="w-full max-w-[44px] rounded-t-lg bg-gradient-to-t from-violet-600 to-cyan-400"
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-xs font-medium text-slate-600">
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </DashboardLayout>
  );
}
