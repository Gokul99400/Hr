import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Mail,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { Button, Card } from '../../components/ui';
import { useJobs } from '../../context/JobsContext';
import type {
  EmailNotificationLog,
  JobPost,
  JobStatus,
  WorkMode,
} from '../../services/admin';
import { cn } from '../../utils/cn';

type FilterTab = 'all' | JobStatus;
type EmploymentTypeOption = 'Full-time' | 'Internship' | 'Contract';

interface JobFormState {
  title: string;
  department: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentTypeOption;
  description: string;
  keySkillsInput: string;
}

interface JobFormErrors {
  title?: string;
  department?: string;
  location?: string;
  description?: string;
}

const EMPTY_FORM: JobFormState = {
  title: '',
  department: '',
  location: '',
  workMode: 'Hybrid',
  employmentType: 'Full-time',
  description: '',
  keySkillsInput: '',
};

const WORK_MODE_OPTIONS: WorkMode[] = ['Remote', 'Hybrid', 'Onsite'];
const EMPLOYMENT_TYPE_OPTIONS: EmploymentTypeOption[] = [
  'Full-time',
  'Internship',
  'Contract',
];

const JOB_STATUS_META: Record<
  JobStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  active: {
    label: 'Active',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-500',
  },
  draft: {
    label: 'Draft',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-500',
  },
  closed: {
    label: 'Closed',
    badgeClass: 'bg-slate-100 text-graphite border-slate-200',
    dotClass: 'bg-graphite',
  },
};

function parseSkills(raw: string): string[] {
  return Array.from(
    new Set(
      raw
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean),
    ),
  );
}

function validateForm(form: JobFormState): JobFormErrors {
  const errors: JobFormErrors = {};
  if (!form.title.trim()) {
    errors.title = 'Job title is required.';
  }
  if (!form.department.trim()) {
    errors.department = 'Department is required.';
  }
  if (!form.location.trim()) {
    errors.location = 'Location is required.';
  }
  if (!form.description.trim()) {
    errors.description = 'Role description is required.';
  }
  return errors;
}

const INPUT_BASE_CLASS =
  'w-full rounded-xl border border-[#DEDCE0] bg-white px-3.5 py-2.5 text-sm text-midnight placeholder:text-graphite/70 transition-colors focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20';

const INPUT_ERROR_CLASS = 'border-rose-400 focus:border-rose-500 focus:ring-rose-200';

/**
 * HR Admin Job Management page connected live to JobsContext.
 */
export function JobManagementPage() {
  const { jobs, subscribers, createJobPost, updateJobStatus, removeJobPost } =
    useJobs();

  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [form, setForm] = useState<JobFormState>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<JobFormErrors>({});

  const [alertLog, setAlertLog] = useState<EmailNotificationLog | null>(null);
  const [isAlertPreviewOpen, setIsAlertPreviewOpen] = useState(false);
  const [draftNoticeTitle, setDraftNoticeTitle] = useState<string | null>(null);

  const [jobToRemove, setJobToRemove] = useState<JobPost | null>(null);

  const parsedSkillsPreview = useMemo(
    () => parseSkills(form.keySkillsInput),
    [form.keySkillsInput],
  );

  // Close open modals with Escape key.
  useEffect(() => {
    if (!isCreateModalOpen && !jobToRemove) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (jobToRemove) {
          setJobToRemove(null);
        } else if (isCreateModalOpen) {
          setIsCreateModalOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCreateModalOpen, jobToRemove]);

  const tabCounts = useMemo(() => {
    const active = jobs.filter((job) => job.status === 'active').length;
    const draft = jobs.filter((job) => job.status === 'draft').length;
    const closed = jobs.filter((job) => job.status === 'closed').length;
    return {
      all: jobs.length,
      active,
      draft,
      closed,
    };
  }, [jobs]);

  const tabs: Array<{ id: FilterTab; label: string; count: number }> = [
    { id: 'all', label: 'All', count: tabCounts.all },
    { id: 'active', label: 'Active', count: tabCounts.active },
    { id: 'draft', label: 'Draft', count: tabCounts.draft },
    { id: 'closed', label: 'Closed', count: tabCounts.closed },
  ];

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return [...jobs]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .filter((job) => {
        if (activeTab !== 'all' && job.status !== activeTab) {
          return false;
        }
        if (!query) return true;
        return (
          job.title.toLowerCase().includes(query) ||
          job.department.toLowerCase().includes(query) ||
          job.location.toLowerCase().includes(query)
        );
      });
  }, [jobs, activeTab, searchQuery]);

  const openCreateModal = () => {
    setForm(EMPTY_FORM);
    setFormErrors({});
    setIsCreateModalOpen(true);
  };

  const closeCreateModal = () => {
    setIsCreateModalOpen(false);
    setFormErrors({});
  };

  const handleFieldChange = <K extends keyof JobFormState>(
    field: K,
    value: JobFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in formErrors) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof JobFormErrors];
        return next;
      });
    }
  };

  const submitJob = (status: Extract<JobStatus, 'active' | 'draft'>) => {
    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const log = createJobPost({
      title: form.title,
      department: form.department,
      location: form.location,
      workMode: form.workMode,
      employmentType: form.employmentType,
      description: form.description,
      keySkills: parseSkills(form.keySkillsInput),
      status,
    });

    if (status === 'active' && log) {
      setAlertLog(log);
      setIsAlertPreviewOpen(false);
      setDraftNoticeTitle(null);
    } else {
      setDraftNoticeTitle(form.title.trim());
      setAlertLog(null);
      setIsAlertPreviewOpen(false);
    }

    setIsCreateModalOpen(false);
    setForm(EMPTY_FORM);
    setFormErrors({});
  };

  const handlePublishSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitJob('active');
  };

  const handleConfirmRemove = () => {
    if (!jobToRemove) return;
    removeJobPost(jobToRemove.id);
    setJobToRemove(null);
  };

  const renderStatusAction = (job: JobPost) => {
    if (job.status === 'draft') {
      return (
        <button
          type="button"
          onClick={() => updateJobStatus(job.id, 'active')}
          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          Publish
        </button>
      );
    }
    if (job.status === 'active') {
      return (
        <button
          type="button"
          onClick={() => updateJobStatus(job.id, 'closed')}
          className="inline-flex h-8 cursor-pointer items-center rounded-lg border border-[#DEDCE0] bg-white px-2.5 text-xs font-semibold text-midnight transition-colors hover:border-graphite hover:bg-ivory"
        >
          Close
        </button>
      );
    }
    return (
      <button
        type="button"
        onClick={() => updateJobStatus(job.id, 'active')}
        className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-midnight/20 bg-ivory px-2.5 text-xs font-semibold text-midnight transition-colors hover:border-midnight"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reopen
      </button>
    );
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="space-y-6">
        {/* Header */}
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral">
              Yogyata HR Admin
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-midnight sm:text-[2rem]">
              Job Management
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-graphite">
              Create, publish, close, and manage open roles while keeping career
              alert subscribers notified.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/admin/dashboard"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#DEDCE0] bg-white px-4 text-sm font-semibold text-midnight transition-colors hover:border-graphite hover:bg-ivory"
            >
              <ArrowLeft className="h-4 w-4 text-graphite" aria-hidden="true" />
              <span>Back to Overview</span>
            </Link>
            <Button
              variant="primary"
              size="md"
              leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}
              onClick={openCreateModal}
            >
              Post New Job
            </Button>
          </div>
        </header>

        {/* Subscriber Alert Success Banner */}
        {alertLog && (
          <div
            role="status"
            aria-live="polite"
            className="overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50 shadow-sm"
          >
            <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-emerald-950">
                    Job published: {alertLog.jobTitle}
                  </p>
                  <p className="text-xs text-emerald-800">
                    Email alert queued for{' '}
                    <strong className="font-semibold tabular-nums">
                      {alertLog.recipientCount}{' '}
                      {alertLog.recipientCount === 1
                        ? 'subscriber'
                        : 'subscribers'}
                    </strong>
                    .
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsAlertPreviewOpen((prev) => !prev)}
                  aria-expanded={isAlertPreviewOpen}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isAlertPreviewOpen ? 'Hide Preview' : 'Preview Alert'}
                  </span>
                  {isAlertPreviewOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setAlertLog(null)}
                  aria-label="Dismiss notification banner"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-emerald-700 transition-colors hover:bg-emerald-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {isAlertPreviewOpen && (
              <div className="border-t border-emerald-200 bg-white/80 px-5 py-4">
                <div className="space-y-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                      Email Subject
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-midnight">
                      {alertLog.subject}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                      Recipients ({subscribers.length})
                    </p>
                    {subscribers.length === 0 ? (
                      <p className="mt-1 text-xs text-graphite">
                        No subscribers are currently opted in.
                      </p>
                    ) : (
                      <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                        {subscribers.map((subscriber) => (
                          <li
                            key={subscriber.id}
                            className="rounded-xl border border-emerald-100 bg-white px-3 py-2"
                          >
                            <p className="truncate text-xs font-semibold text-midnight">
                              {subscriber.name}
                            </p>
                            <p className="truncate text-[11px] text-graphite">
                              {subscriber.email}
                            </p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Draft Saved Confirmation */}
        {draftNoticeTitle && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3.5 text-xs text-amber-900"
          >
            <p>
              Saved <strong className="font-semibold">{draftNoticeTitle}</strong>{' '}
              as a draft. No subscriber email alerts were queued.
            </p>
            <button
              type="button"
              onClick={() => setDraftNoticeTitle(null)}
              aria-label="Dismiss draft confirmation"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-amber-700 transition-colors hover:bg-amber-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Main Card: Filter Tabs, Search & Responsive Table/Cards */}
        <Card className="overflow-hidden p-0">
          {/* Toolbar */}
          <div className="flex flex-col gap-4 border-b border-[#EAE6E0] px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter jobs by status"
              className="flex flex-wrap items-center gap-1.5"
            >
              {tabs.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl px-3.5 text-xs font-semibold transition-colors',
                      isSelected
                        ? 'bg-midnight text-white shadow-sm'
                        : 'bg-ivory text-graphite hover:text-midnight',
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        'inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
                        isSelected
                          ? 'bg-white/18 text-white'
                          : 'bg-white text-midnight',
                      )}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search title, department, or location"
                aria-label="Search jobs by title, department, or location"
                className="h-9 w-full rounded-xl border border-[#DEDCE0] bg-white pl-9 pr-8 text-xs text-midnight placeholder:text-graphite/70 transition-colors focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-graphite hover:bg-ivory hover:text-midnight"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Empty State */}
          {filteredJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ivory text-graphite">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm font-semibold text-midnight">
                No matching job posts
              </p>
              <p className="mt-1 max-w-sm text-xs leading-5 text-graphite">
                {searchQuery || activeTab !== 'all'
                  ? 'Try switching status tabs or clearing your search query.'
                  : 'Create your first job post to start collecting applications.'}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                {(searchQuery || activeTab !== 'all') && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setActiveTab('all');
                      setSearchQuery('');
                    }}
                  >
                    Reset Filters
                  </Button>
                )}
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}
                  onClick={openCreateModal}
                >
                  Post New Job
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[780px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#EAE6E0] bg-ivory/60 text-[11px] font-semibold uppercase tracking-wider text-graphite">
                      <th className="px-6 py-3.5">Job Title</th>
                      <th className="px-4 py-3.5">Department</th>
                      <th className="px-4 py-3.5">Location &amp; Mode</th>
                      <th className="px-4 py-3.5">Type</th>
                      <th className="px-4 py-3.5">Applicants</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-6 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE6E0]">
                    {filteredJobs.map((job) => {
                      const statusMeta = JOB_STATUS_META[job.status];
                      return (
                        <tr
                          key={job.id}
                          className="transition-colors hover:bg-ivory/45"
                        >
                          <td className="px-6 py-4">
                            <p className="text-sm font-semibold text-midnight">
                              {job.title}
                            </p>
                            {job.keySkills.length > 0 && (
                              <p className="mt-0.5 truncate max-w-[260px] text-[11px] text-graphite">
                                {job.keySkills.slice(0, 3).join(' · ')}
                                {job.keySkills.length > 3
                                  ? ` +${job.keySkills.length - 3}`
                                  : ''}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-4 text-xs font-medium text-midnight">
                            {job.department}
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex flex-col gap-1">
                              <span className="text-xs text-midnight">
                                {job.location}
                              </span>
                              <span className="w-fit rounded-md bg-ivory px-2 py-0.5 text-[11px] font-medium text-graphite">
                                {job.workMode}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-xs text-graphite">
                            {job.employmentType}
                          </td>
                          <td className="px-4 py-4">
                            <Link
                              to={`/admin/candidates?jobId=${encodeURIComponent(job.id)}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-midnight tabular-nums transition-colors hover:text-coral"
                            >
                              {job.applicantCount}{' '}
                              {job.applicantCount === 1
                                ? 'applicant'
                                : 'applicants'}
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </td>
                          <td className="px-4 py-4">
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
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-2">
                              {renderStatusAction(job)}
                              <button
                                type="button"
                                onClick={() => setJobToRemove(job)}
                                aria-label={`Remove ${job.title}`}
                                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
                              >
                                <Trash2
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                Remove
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <ul className="divide-y divide-[#EAE6E0] md:hidden">
                {filteredJobs.map((job) => {
                  const statusMeta = JOB_STATUS_META[job.status];
                  return (
                    <li key={job.id} className="space-y-3 px-5 py-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-midnight">
                            {job.title}
                          </h3>
                          <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-graphite">
                            <Building2
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            {job.department} · {job.employmentType}
                          </p>
                        </div>
                        <span
                          className={cn(
                            'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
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

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-graphite">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {job.location}
                        </span>
                        <span className="rounded-md bg-ivory px-2 py-0.5 font-medium text-midnight">
                          {job.workMode}
                        </span>
                        <Link
                          to={`/admin/candidates?jobId=${encodeURIComponent(job.id)}`}
                          className="inline-flex items-center gap-1 font-semibold text-midnight tabular-nums hover:text-coral"
                        >
                          {job.applicantCount}{' '}
                          {job.applicantCount === 1 ? 'applicant' : 'applicants'}
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {renderStatusAction(job)}
                        <button
                          type="button"
                          onClick={() => setJobToRemove(job)}
                          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </Card>
      </div>

      {/* Post New Job Modal */}
      {isCreateModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/50 p-4 backdrop-blur-xs"
          onClick={closeCreateModal}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="post-job-modal-title"
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#EAE6E0] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EAE6E0] bg-ivory/60 px-6 py-5">
              <div>
                <h2
                  id="post-job-modal-title"
                  className="text-lg font-bold text-midnight"
                >
                  Post New Job
                </h2>
                <p className="mt-0.5 text-xs text-graphite">
                  Publishing as Active immediately queues email alerts for{' '}
                  {subscribers.length}{' '}
                  {subscribers.length === 1 ? 'subscriber' : 'subscribers'}.
                </p>
              </div>
              <button
                type="button"
                onClick={closeCreateModal}
                aria-label="Close post job modal"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-graphite transition-colors hover:bg-white hover:text-midnight"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={handlePublishSubmit}
              noValidate
              className="flex flex-1 flex-col overflow-hidden"
            >
              <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label
                      htmlFor="job-title"
                      className="text-xs font-semibold text-midnight"
                    >
                      Title <span className="text-coral">*</span>
                    </label>
                    <input
                      id="job-title"
                      type="text"
                      value={form.title}
                      onChange={(event) =>
                        handleFieldChange('title', event.target.value)
                      }
                      placeholder="e.g., Senior Full-Stack Engineer"
                      aria-invalid={Boolean(formErrors.title)}
                      className={cn(
                        INPUT_BASE_CLASS,
                        formErrors.title && INPUT_ERROR_CLASS,
                      )}
                    />
                    {formErrors.title && (
                      <p role="alert" className="text-xs text-rose-600">
                        {formErrors.title}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="job-department"
                      className="text-xs font-semibold text-midnight"
                    >
                      Department <span className="text-coral">*</span>
                    </label>
                    <input
                      id="job-department"
                      type="text"
                      value={form.department}
                      onChange={(event) =>
                        handleFieldChange('department', event.target.value)
                      }
                      placeholder="e.g., Engineering"
                      aria-invalid={Boolean(formErrors.department)}
                      className={cn(
                        INPUT_BASE_CLASS,
                        formErrors.department && INPUT_ERROR_CLASS,
                      )}
                    />
                    {formErrors.department && (
                      <p role="alert" className="text-xs text-rose-600">
                        {formErrors.department}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="job-location"
                      className="text-xs font-semibold text-midnight"
                    >
                      Location <span className="text-coral">*</span>
                    </label>
                    <input
                      id="job-location"
                      type="text"
                      value={form.location}
                      onChange={(event) =>
                        handleFieldChange('location', event.target.value)
                      }
                      placeholder="e.g., Bengaluru, India"
                      aria-invalid={Boolean(formErrors.location)}
                      className={cn(
                        INPUT_BASE_CLASS,
                        formErrors.location && INPUT_ERROR_CLASS,
                      )}
                    />
                    {formErrors.location && (
                      <p role="alert" className="text-xs text-rose-600">
                        {formErrors.location}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="job-work-mode"
                      className="text-xs font-semibold text-midnight"
                    >
                      Work Mode
                    </label>
                    <select
                      id="job-work-mode"
                      value={form.workMode}
                      onChange={(event) =>
                        handleFieldChange(
                          'workMode',
                          event.target.value as WorkMode,
                        )
                      }
                      className={INPUT_BASE_CLASS}
                    >
                      {WORK_MODE_OPTIONS.map((mode) => (
                        <option key={mode} value={mode}>
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="job-employment-type"
                      className="text-xs font-semibold text-midnight"
                    >
                      Employment Type
                    </label>
                    <select
                      id="job-employment-type"
                      value={form.employmentType}
                      onChange={(event) =>
                        handleFieldChange(
                          'employmentType',
                          event.target.value as EmploymentTypeOption,
                        )
                      }
                      className={INPUT_BASE_CLASS}
                    >
                      {EMPLOYMENT_TYPE_OPTIONS.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label
                      htmlFor="job-description"
                      className="text-xs font-semibold text-midnight"
                    >
                      Description <span className="text-coral">*</span>
                    </label>
                    <textarea
                      id="job-description"
                      rows={4}
                      value={form.description}
                      onChange={(event) =>
                        handleFieldChange('description', event.target.value)
                      }
                      placeholder="Summarize key responsibilities, outcomes, and team context."
                      aria-invalid={Boolean(formErrors.description)}
                      className={cn(
                        INPUT_BASE_CLASS,
                        'resize-y',
                        formErrors.description && INPUT_ERROR_CLASS,
                      )}
                    />
                    {formErrors.description && (
                      <p role="alert" className="text-xs text-rose-600">
                        {formErrors.description}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label
                      htmlFor="job-skills"
                      className="text-xs font-semibold text-midnight"
                    >
                      Key Skills{' '}
                      <span className="font-normal text-graphite">
                        (comma-separated)
                      </span>
                    </label>
                    <input
                      id="job-skills"
                      type="text"
                      value={form.keySkillsInput}
                      onChange={(event) =>
                        handleFieldChange('keySkillsInput', event.target.value)
                      }
                      placeholder="e.g., React, TypeScript, FastAPI, PostgreSQL"
                      className={INPUT_BASE_CLASS}
                    />
                    {parsedSkillsPreview.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {parsedSkillsPreview.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-ivory px-2 py-0.5 text-[11px] font-medium text-midnight"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE6E0] bg-ivory/40 px-6 py-4">
                <Button variant="ghost" size="sm" onClick={closeCreateModal}>
                  Cancel
                </Button>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => submitJob('draft')}
                  >
                    Save as Draft
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    leftIcon={<Send className="h-4 w-4" aria-hidden="true" />}
                  >
                    Publish Job
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Remove Confirmation Modal */}
      {jobToRemove && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/50 p-4 backdrop-blur-xs"
          onClick={() => setJobToRemove(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-job-modal-title"
            className="w-full max-w-md rounded-2xl border border-[#EAE6E0] bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2
                  id="remove-job-modal-title"
                  className="text-base font-bold text-midnight"
                >
                  Remove Job Post
                </h2>
                <p className="text-sm leading-6 text-graphite">
                  Are you sure you want to remove{' '}
                  <strong className="font-semibold text-midnight">
                    {jobToRemove.title}
                  </strong>
                  ? This will also clear applicants linked to this role from the
                  current session.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setJobToRemove(null)}
              >
                Cancel
              </Button>
              <button
                type="button"
                onClick={handleConfirmRemove}
                className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-rose-600 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Remove Job
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
