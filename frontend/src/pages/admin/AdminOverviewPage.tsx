import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Bell,
  Briefcase,
  Building2,
  Clock,
  MailCheck,
  MapPin,
  Plus,
  UserCheck,
  Users,
} from 'lucide-react';
import { Card } from '../../components/ui';
import { useJobs } from '../../context/JobsContext';
import type { JobStatus } from '../../services/admin';
import { cn } from '../../utils/cn';

const JOB_STATUS_META: Record<
  JobStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  active: {
    label: 'Active',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-500',
  },
  closed: {
    label: 'Closed',
    badgeClass: 'bg-slate-100 text-graphite border-slate-200',
    dotClass: 'bg-graphite',
  },
  draft: {
    label: 'Draft',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-500',
  },
};

const timestampFormatter = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return timestampFormatter.format(date);
}

/**
 * Executive HR Admin Overview page connected live to JobsContext.
 */
export function AdminOverviewPage() {
  const { jobs, candidates, subscribers, emailLogs } = useJobs();

  const kpis = useMemo(() => {
    const activeOpenings = jobs.filter((job) => job.status === 'active').length;
    const totalApplicants = candidates.length;
    const totalSubscribers = subscribers.length;
    const shortlistedCount = candidates.filter(
      (candidate) => candidate.atsStatus === 'shortlisted',
    ).length;

    return [
      {
        id: 'active-openings',
        label: 'Active Openings',
        value: activeOpenings,
        caption: `${jobs.length} total job posts`,
        icon: Briefcase,
        iconBg: 'bg-coral/12 text-coral',
      },
      {
        id: 'total-applicants',
        label: 'Total Applicants',
        value: totalApplicants,
        caption: 'Across all tracked roles',
        icon: Users,
        iconBg: 'bg-midnight/8 text-midnight',
      },
      {
        id: 'subscribers',
        label: 'Subscribers',
        value: totalSubscribers,
        caption: 'Opted into job alerts',
        icon: Bell,
        iconBg: 'bg-ivory text-midnight border border-[#EAE6E0]',
      },
      {
        id: 'shortlisted',
        label: 'Shortlisted',
        value: shortlistedCount,
        caption: 'Passed ATS screening',
        icon: UserCheck,
        iconBg: 'bg-emerald-50 text-emerald-700',
      },
    ];
  }, [jobs, candidates, subscribers]);

  const recentJobs = useMemo(() => {
    return [...jobs]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .slice(0, 5);
  }, [jobs]);

  const orderedEmailLogs = useMemo(() => {
    return [...emailLogs].sort(
      (a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime(),
    );
  }, [emailLogs]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="space-y-8">
        {/* Header */}
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral">
              Yogyata HR Admin
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-midnight sm:text-[2rem]">
              HR Overview
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-graphite">
              Track live hiring openings, applicant pipelines, shortlisted talent,
              and subscriber alert activity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/admin/candidates"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#DEDCE0] bg-white px-4 text-sm font-semibold text-midnight transition-colors hover:border-graphite hover:bg-ivory"
            >
              <Users className="h-4 w-4 text-graphite" aria-hidden="true" />
              <span>View Candidates</span>
            </Link>
            <Link
              to="/admin/jobs"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-coral px-4 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#D95845] hover:shadow-[var(--shadow-coral)]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Create Job Post</span>
            </Link>
          </div>
        </header>

        {/* 4-Card KPI Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.id}
                hoverable
                className="flex flex-col justify-between gap-4 p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-sm font-medium text-graphite">
                    {item.label}
                  </span>
                  <div
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                      item.iconBg,
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-3xl font-bold tracking-tight text-midnight tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-xs text-graphite">{item.caption}</p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Two-Column Lower Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Recent Job Posts */}
          <Card className="overflow-hidden p-0 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE6E0] px-6 py-5">
              <div>
                <h2 className="text-base font-bold text-midnight">
                  Recent Job Posts
                </h2>
                <p className="mt-0.5 text-xs text-graphite">
                  Latest 5 openings ordered by publish date
                </p>
              </div>
              <Link
                to="/admin/jobs"
                className="inline-flex items-center gap-1 text-xs font-semibold text-coral transition-colors hover:text-[#D95845]"
              >
                Manage Jobs
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {recentJobs.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ivory text-graphite">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm font-semibold text-midnight">
                  No job posts yet
                </p>
                <p className="mt-1 max-w-xs text-xs text-graphite">
                  Publish your first opening to start receiving applications and
                  notifying subscribers.
                </p>
                <Link
                  to="/admin/jobs"
                  className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-coral px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#D95845]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Create Job Post
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-[#EAE6E0]">
                {recentJobs.map((job) => {
                  const statusMeta = JOB_STATUS_META[job.status];
                  return (
                    <li
                      key={job.id}
                      className="flex flex-col gap-3 px-6 py-4 transition-colors hover:bg-ivory/60 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate text-sm font-semibold text-midnight">
                            {job.title}
                          </h3>
                          <span
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                              statusMeta.badgeClass,
                            )}
                          >
                            <span
                              className={cn(
                                'h-1.5 w-1.5 rounded-full',
                                statusMeta.dotClass,
                              )}
                              aria-hidden="true"
                            />
                            {statusMeta.label}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-graphite">
                          <span className="inline-flex items-center gap-1">
                            <Building2
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            {job.department}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            {job.location}
                          </span>
                          <span className="rounded-md bg-ivory px-2 py-0.5 font-medium text-midnight">
                            {job.workMode}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-1">
                        <span className="text-xs font-medium text-graphite tabular-nums">
                          <strong className="font-semibold text-midnight">
                            {job.applicantCount}
                          </strong>{' '}
                          {job.applicantCount === 1 ? 'applicant' : 'applicants'}
                        </span>
                        <Link
                          to={`/admin/candidates?jobId=${encodeURIComponent(job.id)}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-midnight transition-colors hover:text-coral"
                        >
                          View candidates
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          {/* Right: Subscriber Email Notification Log */}
          <Card className="overflow-hidden p-0 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#EAE6E0] px-6 py-5">
              <div>
                <h2 className="text-base font-bold text-midnight">
                  Subscriber Email Log
                </h2>
                <p className="mt-0.5 text-xs text-graphite">
                  Alerts triggered when jobs are published active
                </p>
              </div>
              <span className="inline-flex h-7 items-center rounded-full bg-ivory px-2.5 text-xs font-semibold text-midnight tabular-nums">
                {orderedEmailLogs.length}
              </span>
            </div>

            {orderedEmailLogs.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ivory text-graphite">
                  <MailCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm font-semibold text-midnight">
                  No email alerts sent yet
                </p>
                <p className="mt-1 max-w-xs text-xs leading-5 text-graphite">
                  When a new job post is published as Active, subscriber
                  notification logs will appear here automatically.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#EAE6E0]">
                {orderedEmailLogs.map((log) => (
                  <li key={log.id} className="space-y-2 px-6 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-2.5">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-coral/12 text-coral">
                          <MailCheck className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-midnight">
                            {log.jobTitle}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-graphite">
                            {log.subject}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#EAE6E0] bg-ivory px-2.5 py-0.5 text-[11px] font-semibold text-midnight tabular-nums">
                        {log.recipientCount}{' '}
                        {log.recipientCount === 1 ? 'recipient' : 'recipients'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 pl-10 text-[11px] text-graphite">
                      <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <time dateTime={log.sentAt}>
                        {formatTimestamp(log.sentAt)}
                      </time>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
