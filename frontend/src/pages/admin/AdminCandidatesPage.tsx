import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileText,
  Filter,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  Send,
  Sparkles,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { Button, Card } from '../../components/ui';
import { useJobs } from '../../context/JobsContext';
import {
  askAiUniqueProject,
  runBulkAtsCheck,
  type AiAgentResponse,
  type AtsStatus,
  type CandidateRow,
  type JobStatus,
} from '../../services/admin';
import { cn } from '../../utils/cn';

type JobFilterTab = 'all' | JobStatus;
type AtsFilterOption = 'all' | AtsStatus;

interface BulkAtsSummaryBanner {
  checkedCount: number;
  shortlisted: number;
  review: number;
  rejected: number;
  criteria: string;
}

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

const ATS_STATUS_META: Record<
  AtsStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  not_checked: {
    label: 'Not Checked',
    badgeClass: 'bg-slate-100 text-graphite border-slate-200',
    dotClass: 'bg-slate-400',
  },
  shortlisted: {
    label: 'Shortlisted',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-500',
  },
  review: {
    label: 'Review',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-500',
  },
  rejected: {
    label: 'Rejected',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    dotClass: 'bg-rose-500',
  },
};

const QUICK_AI_PROMPTS: string[] = [
  'What is their most unique project?',
  'Assess scalability & architecture',
  'Identify interview probes or gaps',
];

const SELECT_CLASS =
  'h-9 rounded-xl border border-[#DEDCE0] bg-white px-3 text-xs font-medium text-midnight transition-colors focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20';

/**
 * Two-level HR Admin Candidates page connected to JobsContext and AI/ATS services.
 * Level 1 lists jobs; Level 2 shows a job's candidate table, bulk ATS check, and AI drawer.
 */
export function AdminCandidatesPage() {
  const { jobs, candidates, applyBulkAtsResults } = useJobs();
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedJobId = searchParams.get('jobId');
  const selectedJob = useMemo(
    () =>
      selectedJobId
        ? jobs.find((job) => job.id === selectedJobId) ?? null
        : null,
    [jobs, selectedJobId],
  );

  // Level 1 state
  const [jobTab, setJobTab] = useState<JobFilterTab>('all');

  // Level 2 filter & selection state
  const [candidateSearch, setCandidateSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [atsFilter, setAtsFilter] = useState<AtsFilterOption>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Bulk ATS modal state
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [atsCriteria, setAtsCriteria] = useState('');
  const [isRunningBulkAts, setIsRunningBulkAts] = useState(false);
  const [bulkAtsError, setBulkAtsError] = useState<string | null>(null);
  const [bulkBanner, setBulkBanner] = useState<BulkAtsSummaryBanner | null>(
    null,
  );

  // AI Agent side drawer state
  const [drawerCandidateId, setDrawerCandidateId] = useState<string | null>(
    null,
  );
  const [aiQuestion, setAiQuestion] = useState('');
  const [isAskingAi, setIsAskingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiHistoryByCandidate, setAiHistoryByCandidate] = useState<
    Record<string, AiAgentResponse[]>
  >({});

  const selectAllRef = useRef<HTMLInputElement | null>(null);
  const drawerScrollRef = useRef<HTMLDivElement | null>(null);

  const drawerCandidate: CandidateRow | null = useMemo(() => {
    if (!drawerCandidateId) return null;
    return candidates.find((c) => c.id === drawerCandidateId) ?? null;
  }, [candidates, drawerCandidateId]);

  const drawerHistory = drawerCandidate
    ? aiHistoryByCandidate[drawerCandidate.id] ?? []
    : [];

  // Map live candidate counts per job for Level 1.
  const candidateStatsByJob = useMemo(() => {
    const map = new Map<string, { total: number; shortlisted: number }>();
    for (const candidate of candidates) {
      const current = map.get(candidate.jobId) ?? { total: 0, shortlisted: 0 };
      current.total += 1;
      if (candidate.atsStatus === 'shortlisted') {
        current.shortlisted += 1;
      }
      map.set(candidate.jobId, current);
    }
    return map;
  }, [candidates]);

  const jobTabCounts = useMemo(
    () => ({
      all: jobs.length,
      active: jobs.filter((job) => job.status === 'active').length,
      closed: jobs.filter((job) => job.status === 'closed').length,
      draft: jobs.filter((job) => job.status === 'draft').length,
    }),
    [jobs],
  );

  const filteredJobs = useMemo(() => {
    return [...jobs]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .filter((job) => (jobTab === 'all' ? true : job.status === jobTab));
  }, [jobs, jobTab]);

  // Candidates belonging to the active job (Level 2)
  const jobCandidates = useMemo(() => {
    if (!selectedJob) return [];
    return candidates.filter((candidate) => candidate.jobId === selectedJob.id);
  }, [candidates, selectedJob]);

  const availableLocations = useMemo(() => {
    return Array.from(
      new Set(jobCandidates.map((candidate) => candidate.location)),
    ).sort((a, b) => a.localeCompare(b));
  }, [jobCandidates]);

  const filteredCandidates = useMemo(() => {
    const query = candidateSearch.trim().toLowerCase();
    return jobCandidates.filter((candidate) => {
      if (locationFilter !== 'all' && candidate.location !== locationFilter) {
        return false;
      }
      if (atsFilter !== 'all' && candidate.atsStatus !== atsFilter) {
        return false;
      }
      if (!query) return true;
      return (
        candidate.fullName.toLowerCase().includes(query) ||
        candidate.email.toLowerCase().includes(query) ||
        candidate.currentCompany.toLowerCase().includes(query) ||
        candidate.currentTitle.toLowerCase().includes(query)
      );
    });
  }, [jobCandidates, candidateSearch, locationFilter, atsFilter]);

  const filteredIds = useMemo(
    () => filteredCandidates.map((candidate) => candidate.id),
    [filteredCandidates],
  );

  const selectedVisibleCount = useMemo(() => {
    const selectedSet = new Set(selectedIds);
    return filteredIds.filter((id) => selectedSet.has(id)).length;
  }, [filteredIds, selectedIds]);

  const allVisibleSelected =
    filteredIds.length > 0 && selectedVisibleCount === filteredIds.length;
  const someVisibleSelected =
    selectedVisibleCount > 0 && selectedVisibleCount < filteredIds.length;

  // Keep select-all checkbox indeterminate state in sync.
  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = someVisibleSelected;
    }
  }, [someVisibleSelected]);

  // Track previous jobId so browser back/forward also resets Level 2 state cleanly.
  const [prevJobId, setPrevJobId] = useState<string | null>(selectedJobId);
  if (prevJobId !== selectedJobId) {
    setPrevJobId(selectedJobId);
    setCandidateSearch('');
    setLocationFilter('all');
    setAtsFilter('all');
    setSelectedIds([]);
    setAtsCriteria('');
    setBulkBanner(null);
    setBulkAtsError(null);
    setIsBulkModalOpen(false);
    setDrawerCandidateId(null);
    setAiQuestion('');
    setAiError(null);
  }

  // Close topmost modal or drawer on Escape.
  useEffect(() => {
    if (!isBulkModalOpen && !drawerCandidateId) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (isBulkModalOpen && !isRunningBulkAts) {
        setIsBulkModalOpen(false);
      } else if (drawerCandidateId) {
        setDrawerCandidateId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBulkModalOpen, isRunningBulkAts, drawerCandidateId]);

  // Auto-scroll drawer chat history on new responses.
  useEffect(() => {
    if (!drawerScrollRef.current) return;
    drawerScrollRef.current.scrollTo({
      top: drawerScrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [drawerHistory.length, isAskingAi]);

  const openJob = (jobId: string) => {
    setSearchParams({ jobId });
  };

  const backToJobList = () => {
    setSearchParams({});
  };

  const toggleSelectAllVisible = () => {
    if (allVisibleSelected) {
      const visibleSet = new Set(filteredIds);
      setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...filteredIds])));
    }
  };

  const toggleCandidateSelection = (candidateId: string) => {
    setSelectedIds((prev) =>
      prev.includes(candidateId)
        ? prev.filter((id) => id !== candidateId)
        : [...prev, candidateId],
    );
  };

  const openBulkAtsModal = () => {
    setBulkAtsError(null);
    if (!atsCriteria.trim() && selectedJob && selectedJob.keySkills.length > 0) {
      setAtsCriteria(selectedJob.keySkills.join(', '));
    }
    setIsBulkModalOpen(true);
  };

  const handleRunBulkAts = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selectedIds.length === 0 || isRunningBulkAts) return;

    const criteria = atsCriteria.trim();
    if (!criteria) {
      setBulkAtsError('Enter at least one skill, keyword, or rubric criterion.');
      return;
    }

    setBulkAtsError(null);
    setIsRunningBulkAts(true);

    try {
      const results = await runBulkAtsCheck(selectedIds, criteria);
      applyBulkAtsResults(results);

      const shortlisted = results.filter(
        (item) => item.atsStatus === 'shortlisted',
      ).length;
      const review = results.filter(
        (item) => item.atsStatus === 'review',
      ).length;
      const rejected = results.filter(
        (item) => item.atsStatus === 'rejected',
      ).length;

      setBulkBanner({
        checkedCount: results.length,
        shortlisted,
        review,
        rejected,
        criteria,
      });
      setSelectedIds([]);
      setIsBulkModalOpen(false);
    } catch {
      setBulkAtsError('Unable to run bulk ATS check right now. Please try again.');
    } finally {
      setIsRunningBulkAts(false);
    }
  };

  const openAiDrawer = (candidate: CandidateRow) => {
    setDrawerCandidateId(candidate.id);
    setAiQuestion('');
    setAiError(null);
  };

  const closeAiDrawer = () => {
    setDrawerCandidateId(null);
    setAiError(null);
  };

  const submitAiQuestion = async (rawQuestion: string) => {
    if (!drawerCandidate || isAskingAi) return;
    const trimmed = rawQuestion.trim();
    if (!trimmed) return;

    setAiError(null);
    setIsAskingAi(true);
    setAiQuestion('');

    try {
      const response = await askAiUniqueProject(drawerCandidate, trimmed);
      setAiHistoryByCandidate((prev) => ({
        ...prev,
        [drawerCandidate.id]: [...(prev[drawerCandidate.id] ?? []), response],
      }));
    } catch {
      setAiError('Could not retrieve an AI response. Please try again.');
    } finally {
      setIsAskingAi(false);
    }
  };

  const handleAiFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitAiQuestion(aiQuestion);
  };

  const resetCandidateFilters = () => {
    setCandidateSearch('');
    setLocationFilter('all');
    setAtsFilter('all');
  };

  const hasActiveCandidateFilters =
    Boolean(candidateSearch.trim()) ||
    locationFilter !== 'all' ||
    atsFilter !== 'all';

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {!selectedJob ? (
        /* LEVEL 1 — JOB LIST VIEW */
        <div className="space-y-6">
          <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral">
                Yogyata HR Admin
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-midnight sm:text-[2rem]">
                Candidates
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-graphite">
                Select a job opening to review applicants, run bulk ATS checks,
                and explore standout projects with AI.
              </p>
            </div>

            <Link
              to="/admin/dashboard"
              className="inline-flex h-10 w-fit items-center justify-center gap-2 rounded-xl border border-[#DEDCE0] bg-white px-4 text-sm font-semibold text-midnight transition-colors hover:border-graphite hover:bg-ivory"
            >
              <ArrowLeft className="h-4 w-4 text-graphite" aria-hidden="true" />
              <span>Back to Overview</span>
            </Link>
          </header>

          {selectedJobId && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3.5 text-xs text-amber-900"
            >
              <span>
                The requested job opening was not found. Select an available job
                below to inspect candidates.
              </span>
              <button
                type="button"
                onClick={backToJobList}
                className="cursor-pointer font-semibold underline hover:text-amber-950"
              >
                Clear selection
              </button>
            </div>
          )}

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter jobs by status"
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { id: 'all', label: 'All', count: jobTabCounts.all },
                { id: 'active', label: 'Active', count: jobTabCounts.active },
                { id: 'closed', label: 'Closed', count: jobTabCounts.closed },
                { id: 'draft', label: 'Draft', count: jobTabCounts.draft },
              ] as Array<{ id: JobFilterTab; label: string; count: number }>
            ).map((tab) => {
              const isSelected = jobTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setJobTab(tab.id)}
                  className={cn(
                    'inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors',
                    isSelected
                      ? 'border-midnight bg-midnight text-white shadow-sm'
                      : 'border-[#EAE6E0] bg-white text-graphite hover:text-midnight',
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      'inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
                      isSelected
                        ? 'bg-white/18 text-white'
                        : 'bg-ivory text-midnight',
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Job Cards Grid */}
          {filteredJobs.length === 0 ? (
            <Card className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ivory text-graphite">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm font-semibold text-midnight">
                No jobs in this category
              </p>
              <p className="mt-1 max-w-sm text-xs text-graphite">
                Switch filter tabs or publish a new opening from Job Management.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                {jobTab !== 'all' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setJobTab('all')}
                  >
                    Show All Jobs
                  </Button>
                )}
                <Link
                  to="/admin/jobs"
                  className="inline-flex h-9 items-center rounded-lg bg-coral px-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#D95845]"
                >
                  Go to Job Management
                </Link>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredJobs.map((job) => {
                const statusMeta = JOB_STATUS_META[job.status];
                const stats = candidateStatsByJob.get(job.id) ?? {
                  total: 0,
                  shortlisted: 0,
                };
                return (
                  <button
                    key={job.id}
                    type="button"
                    onClick={() => openJob(job.id)}
                    className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-[#EAE6E0] bg-white p-5 text-left shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-coral/40 hover:shadow-[var(--shadow-card-hover)] sm:p-6"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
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
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-ivory text-graphite transition-colors group-hover:bg-coral/12 group-hover:text-coral">
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h2 className="text-base font-bold text-midnight transition-colors group-hover:text-coral">
                          {job.title}
                        </h2>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-graphite">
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
                        </div>
                        <span className="inline-flex rounded-md bg-ivory px-2 py-0.5 text-[11px] font-medium text-midnight">
                          {job.workMode}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#EAE6E0] pt-4">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-midnight tabular-nums">
                        <Users
                          className="h-4 w-4 text-graphite"
                          aria-hidden="true"
                        />
                        {stats.total}{' '}
                        <span className="text-xs font-medium text-graphite">
                          {stats.total === 1 ? 'candidate' : 'candidates'}
                        </span>
                      </span>

                      {stats.shortlisted > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 tabular-nums">
                          <UserCheck className="h-3 w-3" aria-hidden="true" />
                          {stats.shortlisted} shortlisted
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* LEVEL 2 — CANDIDATE TABLE VIEW */
        <div className="space-y-6">
          {/* Breadcrumb & Header */}
          <header className="space-y-3">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-graphite"
            >
              <button
                type="button"
                onClick={backToJobList}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold text-midnight transition-colors hover:text-coral"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Candidates
              </button>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-graphite">{selectedJob.title}</span>
            </nav>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-bold tracking-tight text-midnight sm:text-3xl">
                    {selectedJob.title}
                  </h1>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                      JOB_STATUS_META[selectedJob.status].badgeClass,
                    )}
                  >
                    <span
                      className={cn(
                        'h-1.5 w-1.5 rounded-full',
                        JOB_STATUS_META[selectedJob.status].dotClass,
                      )}
                      aria-hidden="true"
                    />
                    {JOB_STATUS_META[selectedJob.status].label}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-graphite">
                  <span className="inline-flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {selectedJob.department}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {selectedJob.location} · {selectedJob.workMode}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    {jobCandidates.length}{' '}
                    {jobCandidates.length === 1 ? 'applicant' : 'applicants'}
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                onClick={backToJobList}
              >
                All Jobs
              </Button>
            </div>
          </header>

          {/* Bulk ATS Completion Summary Banner */}
          {bulkBanner && (
            <div
              role="status"
              aria-live="polite"
              className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-emerald-950">
                    Bulk ATS check complete for {bulkBanner.checkedCount}{' '}
                    {bulkBanner.checkedCount === 1 ? 'candidate' : 'candidates'}
                  </p>
                  <p className="text-xs text-emerald-800">
                    <strong className="font-semibold tabular-nums">
                      {bulkBanner.shortlisted} shortlisted
                    </strong>{' '}
                    ·{' '}
                    <strong className="font-semibold tabular-nums">
                      {bulkBanner.review} review
                    </strong>{' '}
                    ·{' '}
                    <strong className="font-semibold tabular-nums">
                      {bulkBanner.rejected} rejected
                    </strong>{' '}
                    against &ldquo;{bulkBanner.criteria}&rdquo;.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBulkBanner(null)}
                aria-label="Dismiss bulk ATS summary"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-emerald-700 transition-colors hover:bg-emerald-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Bulk ATS Action Bar (visible when 1+ candidates selected) */}
          {selectedIds.length > 0 && (
            <div className="flex flex-col gap-3 rounded-2xl border border-midnight/15 bg-midnight px-5 py-3.5 text-white shadow-md sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-full bg-coral px-2 text-xs font-bold tabular-nums">
                  {selectedIds.length}
                </span>
                <p className="text-sm font-semibold">
                  {selectedIds.length}{' '}
                  {selectedIds.length === 1 ? 'candidate' : 'candidates'}{' '}
                  selected for ATS screening
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="inline-flex h-9 cursor-pointer items-center rounded-lg border border-white/20 px-3 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  Clear selection
                </button>
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
                  onClick={openBulkAtsModal}
                >
                  Run Bulk ATS Check
                </Button>
              </div>
            </div>
          )}

          {/* Main Candidate Table Card */}
          <Card className="overflow-hidden p-0">
            {/* Filter Bar */}
            <div className="flex flex-col gap-3 border-b border-[#EAE6E0] px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={candidateSearch}
                  onChange={(event) => setCandidateSearch(event.target.value)}
                  placeholder="Search name, email, company, or title"
                  aria-label="Search candidates"
                  className="h-9 w-full rounded-xl border border-[#DEDCE0] bg-white pl-9 pr-8 text-xs text-midnight placeholder:text-graphite/70 transition-colors focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
                />
                {candidateSearch && (
                  <button
                    type="button"
                    onClick={() => setCandidateSearch('')}
                    aria-label="Clear candidate search"
                    className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-graphite hover:bg-ivory hover:text-midnight"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-graphite">
                  <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Filters:</span>
                </div>

                <select
                  value={locationFilter}
                  onChange={(event) => setLocationFilter(event.target.value)}
                  aria-label="Filter by location"
                  className={SELECT_CLASS}
                >
                  <option value="all">All Locations</option>
                  {availableLocations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>

                <select
                  value={atsFilter}
                  onChange={(event) =>
                    setAtsFilter(event.target.value as AtsFilterOption)
                  }
                  aria-label="Filter by ATS status"
                  className={SELECT_CLASS}
                >
                  <option value="all">All ATS Statuses</option>
                  <option value="not_checked">Not Checked</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="review">Review</option>
                  <option value="rejected">Rejected</option>
                </select>

                {hasActiveCandidateFilters && (
                  <button
                    type="button"
                    onClick={resetCandidateFilters}
                    className="cursor-pointer text-xs font-semibold text-coral hover:text-[#D95845]"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Empty States */}
            {jobCandidates.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ivory text-graphite">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm font-semibold text-midnight">
                  No applicants for this job yet
                </p>
                <p className="mt-1 max-w-sm text-xs leading-5 text-graphite">
                  Candidates who apply to {selectedJob.title} will appear here
                  for resume review, bulk ATS checks, and AI Q&amp;A.
                </p>
              </div>
            ) : filteredCandidates.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ivory text-graphite">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm font-semibold text-midnight">
                  No candidates match your filters
                </p>
                <p className="mt-1 max-w-sm text-xs leading-5 text-graphite">
                  Adjust the search term, location, or ATS status filter to see
                  more applicants.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={resetCandidateFilters}
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden overflow-x-auto lg:block">
                  <table className="w-full min-w-[940px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#EAE6E0] bg-ivory/60 text-[11px] font-semibold uppercase tracking-wider text-graphite">
                        <th className="w-12 py-3.5 pl-6 pr-2">
                          <input
                            ref={selectAllRef}
                            type="checkbox"
                            checked={allVisibleSelected}
                            onChange={toggleSelectAllVisible}
                            aria-label="Select all visible candidates"
                            className="h-4 w-4 cursor-pointer rounded border-[#CFCBD2] accent-coral"
                          />
                        </th>
                        <th className="px-4 py-3.5">Candidate</th>
                        <th className="px-4 py-3.5">Contact &amp; Location</th>
                        <th className="px-4 py-3.5">Current Role</th>
                        <th className="px-4 py-3.5">Resume</th>
                        <th className="px-4 py-3.5">ATS Status</th>
                        <th className="px-6 py-3.5 text-right">AI Agent</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAE6E0]">
                      {filteredCandidates.map((candidate) => {
                        const isChecked = selectedIds.includes(candidate.id);
                        const atsMeta = ATS_STATUS_META[candidate.atsStatus];
                        return (
                          <tr
                            key={candidate.id}
                            className={cn(
                              'transition-colors',
                              isChecked ? 'bg-coral/[0.04]' : 'hover:bg-ivory/45',
                            )}
                          >
                            <td className="py-4 pl-6 pr-2 align-top">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() =>
                                  toggleCandidateSelection(candidate.id)
                                }
                                aria-label={`Select ${candidate.fullName}`}
                                className="mt-1 h-4 w-4 cursor-pointer rounded border-[#CFCBD2] accent-coral"
                              />
                            </td>

                            <td className="px-4 py-4 align-top">
                              <p className="text-sm font-semibold text-midnight">
                                {candidate.fullName}
                              </p>
                              <p className="mt-0.5 text-xs text-graphite">
                                {candidate.email}
                              </p>
                            </td>

                            <td className="px-4 py-4 align-top">
                              <div className="space-y-1 text-xs">
                                <p className="inline-flex items-center gap-1.5 text-midnight">
                                  <Phone
                                    className="h-3 w-3 text-graphite"
                                    aria-hidden="true"
                                  />
                                  {candidate.phone}
                                </p>
                                <p className="flex items-center gap-1.5 text-graphite">
                                  <MapPin
                                    className="h-3 w-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                  {candidate.location}
                                </p>
                              </div>
                            </td>

                            <td className="px-4 py-4 align-top">
                              <p className="text-xs font-semibold text-midnight">
                                {candidate.currentTitle}
                              </p>
                              <p className="mt-0.5 text-xs text-graphite">
                                {candidate.currentCompany} ·{' '}
                                <span className="tabular-nums">
                                  {candidate.experienceYears} yrs
                                </span>
                              </p>
                            </td>

                            <td className="px-4 py-4 align-top">
                              <a
                                href={candidate.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#DEDCE0] bg-white px-2.5 text-xs font-semibold text-midnight transition-colors hover:border-coral hover:text-coral"
                              >
                                <FileText
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                Resume
                                <ExternalLink
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                              </a>
                            </td>

                            <td className="max-w-[230px] px-4 py-4 align-top">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span
                                  className={cn(
                                    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                                    atsMeta.badgeClass,
                                  )}
                                >
                                  <span
                                    className={cn(
                                      'h-1.5 w-1.5 rounded-full',
                                      atsMeta.dotClass,
                                    )}
                                    aria-hidden="true"
                                  />
                                  {atsMeta.label}
                                </span>
                                {candidate.atsScore !== null && (
                                  <span className="rounded-md bg-ivory px-1.5 py-0.5 text-[11px] font-bold text-midnight tabular-nums">
                                    {candidate.atsScore}/100
                                  </span>
                                )}
                              </div>
                              {candidate.atsSummary && (
                                <p
                                  title={candidate.atsSummary}
                                  className="mt-1 line-clamp-2 text-[11px] leading-4 text-graphite"
                                >
                                  {candidate.atsSummary}
                                </p>
                              )}
                            </td>

                            <td className="px-6 py-4 text-right align-top">
                              <button
                                type="button"
                                onClick={() => openAiDrawer(candidate)}
                                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-midnight px-3 text-xs font-semibold text-white transition-colors hover:bg-[#303044]"
                              >
                                <Sparkles
                                  className="h-3.5 w-3.5 text-coral"
                                  aria-hidden="true"
                                />
                                Ask AI
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile & Tablet Card List */}
                <div className="lg:hidden">
                  <div className="flex items-center justify-between border-b border-[#EAE6E0] bg-ivory/60 px-5 py-2.5">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-midnight">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={toggleSelectAllVisible}
                        className="h-4 w-4 cursor-pointer rounded border-[#CFCBD2] accent-coral"
                      />
                      Select all visible ({filteredCandidates.length})
                    </label>
                  </div>

                  <ul className="divide-y divide-[#EAE6E0]">
                    {filteredCandidates.map((candidate) => {
                      const isChecked = selectedIds.includes(candidate.id);
                      const atsMeta = ATS_STATUS_META[candidate.atsStatus];
                      return (
                        <li
                          key={candidate.id}
                          className={cn(
                            'space-y-3 px-5 py-4 transition-colors',
                            isChecked && 'bg-coral/[0.04]',
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() =>
                                toggleCandidateSelection(candidate.id)
                              }
                              aria-label={`Select ${candidate.fullName}`}
                              className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-[#CFCBD2] accent-coral"
                            />
                            <div className="min-w-0 flex-1 space-y-2">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-midnight">
                                    {candidate.fullName}
                                  </p>
                                  <p className="text-xs text-graphite">
                                    {candidate.currentTitle} @{' '}
                                    {candidate.currentCompany} ·{' '}
                                    {candidate.experienceYears} yrs
                                  </p>
                                </div>

                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={cn(
                                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                                      atsMeta.badgeClass,
                                    )}
                                  >
                                    <span
                                      className={cn(
                                        'h-1.5 w-1.5 rounded-full',
                                        atsMeta.dotClass,
                                      )}
                                      aria-hidden="true"
                                    />
                                    {atsMeta.label}
                                  </span>
                                  {candidate.atsScore !== null && (
                                    <span className="rounded-md bg-ivory px-1.5 py-0.5 text-[11px] font-bold text-midnight tabular-nums">
                                      {candidate.atsScore}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-graphite">
                                <span className="inline-flex items-center gap-1">
                                  <Mail
                                    className="h-3 w-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                  {candidate.email}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Phone
                                    className="h-3 w-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                  {candidate.phone}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <MapPin
                                    className="h-3 w-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                  {candidate.location}
                                </span>
                              </div>

                              {candidate.atsSummary && (
                                <p className="text-[11px] leading-4 text-graphite">
                                  {candidate.atsSummary}
                                </p>
                              )}

                              <div className="flex flex-wrap items-center gap-2 pt-1">
                                <a
                                  href={candidate.resumeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#DEDCE0] bg-white px-2.5 text-xs font-semibold text-midnight transition-colors hover:border-coral hover:text-coral"
                                >
                                  <FileText
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  Resume
                                  <ExternalLink
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                </a>

                                <button
                                  type="button"
                                  onClick={() => openAiDrawer(candidate)}
                                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-midnight px-3 text-xs font-semibold text-white transition-colors hover:bg-[#303044]"
                                >
                                  <Sparkles
                                    className="h-3.5 w-3.5 text-coral"
                                    aria-hidden="true"
                                  />
                                  Ask AI
                                </button>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </>
            )}
          </Card>
        </div>
      )}

      {/* Bulk ATS Check Modal */}
      {isBulkModalOpen && selectedJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/50 p-4 backdrop-blur-xs"
          onClick={() => {
            if (!isRunningBulkAts) setIsBulkModalOpen(false);
          }}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bulk-ats-modal-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#EAE6E0] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EAE6E0] bg-ivory/60 px-6 py-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coral/12 text-coral">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="bulk-ats-modal-title"
                    className="text-base font-bold text-midnight"
                  >
                    Run Bulk ATS Check
                  </h2>
                  <p className="mt-0.5 text-xs text-graphite">
                    Evaluating {selectedIds.length} selected{' '}
                    {selectedIds.length === 1 ? 'candidate' : 'candidates'} for{' '}
                    {selectedJob.title}.
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={isRunningBulkAts}
                onClick={() => setIsBulkModalOpen(false)}
                aria-label="Close bulk ATS modal"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-graphite transition-colors hover:bg-white hover:text-midnight disabled:opacity-40"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleRunBulkAts} className="space-y-4 px-6 py-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="ats-criteria"
                    className="text-xs font-semibold text-midnight"
                  >
                    Screening Criteria &amp; Keywords{' '}
                    <span className="text-coral">*</span>
                  </label>
                  {selectedJob.keySkills.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setAtsCriteria(selectedJob.keySkills.join(', '))
                      }
                      className="cursor-pointer text-[11px] font-semibold text-coral hover:text-[#D95845]"
                    >
                      Use job skills
                    </button>
                  )}
                </div>
                <textarea
                  id="ats-criteria"
                  rows={4}
                  value={atsCriteria}
                  onChange={(event) => {
                    setAtsCriteria(event.target.value);
                    if (bulkAtsError) setBulkAtsError(null);
                  }}
                  placeholder="e.g., React, TypeScript, accessibility, design systems, 5+ years experience"
                  className="w-full resize-y rounded-xl border border-[#DEDCE0] bg-white px-3.5 py-2.5 text-sm text-midnight placeholder:text-graphite/70 transition-colors focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
                />
                {bulkAtsError && (
                  <p role="alert" className="text-xs text-rose-600">
                    {bulkAtsError}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={isRunningBulkAts}
                  onClick={() => setIsBulkModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  isLoading={isRunningBulkAts}
                  leftIcon={
                    !isRunningBulkAts ? (
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    ) : undefined
                  }
                >
                  {isRunningBulkAts ? 'Screening…' : 'Start ATS Screening'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Agent Side Drawer (Unique Projects & Candidate Q&A) */}
      {drawerCandidate && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-midnight/50 backdrop-blur-xs"
          onClick={closeAiDrawer}
          role="presentation"
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-drawer-title"
            className="flex h-full w-full max-w-lg flex-col border-l border-[#EAE6E0] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#EAE6E0] bg-ivory/70 px-6 py-5">
              <div className="min-w-0 space-y-1">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-coral">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  AI Project Assistant
                </p>
                <h2
                  id="ai-drawer-title"
                  className="truncate text-lg font-bold text-midnight"
                >
                  {drawerCandidate.fullName}
                </h2>
                <p className="truncate text-xs text-graphite">
                  {drawerCandidate.currentTitle} at{' '}
                  {drawerCandidate.currentCompany} ·{' '}
                  {drawerCandidate.experienceYears} yrs
                </p>
              </div>

              <button
                type="button"
                onClick={closeAiDrawer}
                aria-label="Close AI assistant drawer"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-graphite transition-colors hover:bg-white hover:text-midnight"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              ref={drawerScrollRef}
              className="flex-1 space-y-5 overflow-y-auto px-6 py-5"
            >
              {/* Unique Project Highlight Card */}
              <div className="rounded-2xl border border-[#EAE6E0] bg-ivory/70 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-graphite">
                  Standout Unique Project
                </p>
                <h3 className="mt-1 text-sm font-bold text-midnight">
                  {drawerCandidate.uniqueProjectTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-graphite">
                  {drawerCandidate.uniqueProjectSummary}
                </p>
              </div>

              {/* Quick Prompt Chips */}
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-graphite">
                  Quick Prompts
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_AI_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={isAskingAi}
                      onClick={() => void submitAiQuestion(prompt)}
                      className="cursor-pointer rounded-full border border-[#DEDCE0] bg-white px-3 py-1.5 text-xs font-medium text-midnight transition-colors hover:border-coral hover:bg-coral/[0.06] hover:text-coral disabled:opacity-50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q&A Conversation History */}
              <div className="space-y-4">
                {drawerHistory.length === 0 && !isAskingAi ? (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#DEDCE0] px-5 py-10 text-center">
                    <MessageSquare
                      className="h-5 w-5 text-graphite"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-xs font-semibold text-midnight">
                      Ask about {drawerCandidate.fullName}&rsquo;s project
                    </p>
                    <p className="mt-1 text-[11px] text-graphite">
                      Select a quick prompt above or type a custom question
                      below.
                    </p>
                  </div>
                ) : (
                  drawerHistory.map((item, idx) => (
                    <div
                      key={`${item.candidateId}-${idx}`}
                      className="space-y-2.5"
                    >
                      {/* Question Bubble */}
                      <div className="flex justify-end">
                        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-midnight px-4 py-2.5 text-xs leading-5 text-white">
                          {item.question}
                        </div>
                      </div>

                      {/* AI Answer Card */}
                      <div className="rounded-2xl rounded-bl-sm border border-[#EAE6E0] bg-white p-4 shadow-xs">
                        <p className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-coral">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          AI Insight
                        </p>
                        <p className="text-xs leading-5 text-midnight">
                          {item.answer}
                        </p>
                        {item.highlights.length > 0 && (
                          <ul className="mt-3 space-y-1.5 border-t border-[#EAE6E0] pt-3">
                            {item.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2 text-[11px] leading-4 text-graphite"
                              >
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral"
                                  aria-hidden="true"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))
                )}

                {isAskingAi && (
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-[#EAE6E0] bg-ivory/70 px-4 py-3 text-xs font-medium text-midnight">
                    <Loader2
                      className="h-4 w-4 animate-spin text-coral"
                      aria-hidden="true"
                    />
                    Analyzing project details…
                  </div>
                )}

                {aiError && (
                  <p role="alert" className="text-xs text-rose-600">
                    {aiError}
                  </p>
                )}
              </div>
            </div>

            {/* Question Input Footer */}
            <form
              onSubmit={handleAiFormSubmit}
              className="border-t border-[#EAE6E0] bg-ivory/50 px-6 py-4"
            >
              <div className="flex items-center gap-2.5">
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={(event) => setAiQuestion(event.target.value)}
                  placeholder="Ask about impact, stack, or interview questions…"
                  aria-label="Ask a question about this candidate's unique project"
                  disabled={isAskingAi}
                  className="h-10 flex-1 rounded-xl border border-[#DEDCE0] bg-white px-3.5 text-xs text-midnight placeholder:text-graphite/70 transition-colors focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20 disabled:opacity-60"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={!aiQuestion.trim() || isAskingAi}
                  isLoading={isAskingAi}
                  rightIcon={
                    !isAskingAi ? (
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : undefined
                  }
                >
                  Ask
                </Button>
              </div>
            </form>
          </aside>
        </div>
      )}
    </section>
  );
}
