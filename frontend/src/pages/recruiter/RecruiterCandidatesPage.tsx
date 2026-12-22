import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpDown, Search, UserCheck } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  StatusBadge,
} from '../../components/ui';
import { useRecruiter } from '../../context/RecruiterContext';
import { MOCK_RECRUITER_JOBS } from '../../data/mockRecruiterJobs';
import { DashboardLayout } from '../../layouts/DashboardLayout';

/**
 * Recruiter Candidate Pipeline List with search, filters, and AI score sorting (Stage 5).
 */
export function RecruiterCandidatesPage() {
  const { candidates } = useRecruiter();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [jobFilter, setJobFilter] = useState(searchParams.get('job') || 'All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [experienceFilter, setExperienceFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  const filteredCandidates = useMemo(() => {
    const filtered = candidates.filter((cand) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        cand.name.toLowerCase().includes(q) ||
        cand.appliedJobTitle.toLowerCase().includes(q) ||
        cand.skills.some((s) => s.toLowerCase().includes(q));

      const matchesJob = jobFilter === 'All' || cand.appliedJobId === jobFilter;
      const matchesStatus = statusFilter === 'All' || cand.status === statusFilter;
      const matchesExp =
        experienceFilter === 'All' || cand.experienceBand === experienceFilter;

      return matchesSearch && matchesJob && matchesStatus && matchesExp;
    });

    return [...filtered].sort((a, b) =>
      sortOrder === 'desc'
        ? b.aiMatchScore - a.aiMatchScore
        : a.aiMatchScore - b.aiMatchScore
    );
  }, [searchQuery, jobFilter, statusFilter, experienceFilter, sortOrder]);

  const resetFilters = () => {
    setSearchQuery('');
    setJobFilter('All');
    setStatusFilter('All');
    setExperienceFilter('All');
  };

  return (
    <DashboardLayout
      title="Candidates"
      description="Search, filter, and review candidates across active openings. AI scores are sample decision-support indicators only."
      breadcrumbs={[
        { label: 'Recruiter Portal', to: '/recruiter/dashboard' },
        { label: 'Candidates' },
      ]}
      activeRole="recruiter"
      actions={
        <Link to="/recruiter/ai-screening">
          <Button variant="primary" size="sm">
            AI Screening View
          </Button>
        </Link>
      }
    >
      {/* Filters */}
      <Card className="space-y-4 p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by candidate name, job title, or skill..."
              aria-label="Search candidates"
              className="h-10 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none"
            />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortOrder((s) => (s === 'desc' ? 'asc' : 'desc'))}
            leftIcon={<ArrowUpDown className="h-4 w-4" />}
          >
            AI Score: {sortOrder === 'desc' ? 'High → Low' : 'Low → High'}
          </Button>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <select
            value={jobFilter}
            onChange={(e) => setJobFilter(e.target.value)}
            aria-label="Filter by job"
            className="h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
          >
            <option value="All">All Jobs</option>
            {MOCK_RECRUITER_JOBS.map((job) => (
              <option key={job.id} value={job.id}>
                {job.title}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="pending">Pending Review</option>
            <option value="in_review">In Review</option>
            <option value="assessment">Assessment Sent</option>
            <option value="shortlisted">Shortlisted</option>
          </select>

          <select
            value={experienceFilter}
            onChange={(e) => setExperienceFilter(e.target.value)}
            aria-label="Filter by experience"
            className="h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
          >
            <option value="All">All Experience Levels</option>
            <option value="Entry (0–2 yrs)">Entry (0–2 yrs)</option>
            <option value="Mid (2–5 yrs)">Mid (2–5 yrs)</option>
            <option value="Senior (5+ yrs)">Senior (5+ yrs)</option>
          </select>
        </div>
      </Card>

      {/* Candidate List */}
      {filteredCandidates.length === 0 ? (
        <EmptyState
          title="No candidates match these filters"
          description="Try resetting your search or selecting a different job or status."
          actionLabel="Reset Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredCandidates.map((cand) => (
            <Card key={cand.id} hoverable className="flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-navy-900">{cand.name}</h2>
                    <p className="text-xs font-medium text-slate-500">
                      {cand.appliedJobTitle}
                    </p>
                  </div>
                  <StatusBadge status={cand.status} />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Badge variant="cyan">
                    {cand.aiMatchScore}% AI Match (Sample)
                  </Badge>
                  <Badge variant="neutral">{cand.experience}</Badge>
                  <span className="text-slate-400">Applied {cand.appliedDate}</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cand.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <Link to={`/recruiter/reviews?candidate=${cand.id}`}>
                  <Button variant="ghost" size="sm" leftIcon={<UserCheck className="h-3.5 w-3.5" />}>
                    Review
                  </Button>
                </Link>
                <Link to={`/recruiter/candidates/${cand.id}`}>
                  <Button variant="primary" size="sm">
                    View Candidate Profile
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
