import type { LucideIcon } from 'lucide-react';
import { Card } from './Card';
import { cn } from '../../utils/cn';

type StatTone = 'violet' | 'cyan' | 'navy' | 'emerald';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  subtitle?: string;
  tone?: StatTone;
}

const toneClasses: Record<StatTone, string> = {
  violet: 'bg-violet-100 text-violet-600',
  cyan: 'bg-cyan-100 text-cyan-700',
  navy: 'bg-navy-900 text-cyan-400',
  emerald: 'bg-emerald-50 text-emerald-600',
};

/**
 * Reusable KPI / metric card for all five YOGYATA role dashboards.
 */
export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendUp = true,
  subtitle,
  tone = 'violet',
}: StatCardProps) {
  return (
    <Card hoverable className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <p className="font-mono text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            {value}
          </p>
        </div>

        <div
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
            toneClasses[tone]
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      {(trend || subtitle) && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-xs">
          {trend && (
            <span
              className={cn(
                'font-semibold',
                trendUp ? 'text-emerald-600' : 'text-amber-600'
              )}
            >
              {trend}
            </span>
          )}
          {subtitle && <span className="text-slate-500">{subtitle}</span>}
        </div>
      )}
    </Card>
  );
}
