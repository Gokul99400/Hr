import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Edit3,
  MapPin,
  Plus,
  Power,
  Search,
  Users,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  StatusBadge,
} from '../../components/ui';
import { MOCK_RECRUITER_JOBS } from '../../data/mockRecruiterJobs';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { RecruiterJob, RecruiterJobStatus } from '../../types/recruiter';

/**
 * Recruiter Job Management Page (Stage 5).
 */
export function RecruiterJobsPage() {
  const [jobs, setJobs] = useState<RecruiterJob[]>(MOCK_RECRUITER_JOBS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | RecruiterJobStatus>('All');

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || job.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [jobs, searchQuery, statusFilter]);

  const toggleJobStatus = (id: string) => {
    setJobs((prev) =>
      prev.map((job) => {
        if (job.id !== id) return job;
        const nextStatus: RecruiterJobStatus =
          job.status === 'Active' ? 'Paused' : 'Active';
        return { ...job, status: nextStatus };
      })
    );
  };

  return (
    <DashboardLayout
      title="Job Management"
      description="Create, edit, activate, or pause job openings. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'Recruiter Portal', to: '/recruiter/dashboard' },
        { label: 'Job Management' },
      ]}
      activeRole="recruiter"
      actions={
        <Link to="/recruiter/jobs/new">
          <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
            Create New Job
          </Button>
        </Link>
      }
    >
      {/* Search & Status Filter */}
      <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search jobs by title, department, or location..."
            aria-label="Search recruiter jobs"
            className="h-10 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Active', 'Paused', 'Closed'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={
                statusFilter === status
                  ? 'rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer'
                  : 'rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer'
              }
            >
              {status}
            </button>
          ))}
        </div>
      </Card>

      {/* Jobs List */}
      {filteredJobs.length === 0 ? (
        <EmptyState
          title="No job postings match your filter"
          description="Try clearing your search or status filter."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchQuery('');
            setStatusFilter('All');
          }}
        />
      ) : (
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <Card key={job.id} hoverable className="p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      status={
                        job.status === 'Active'
                          ? 'active'
                          : job.status === 'Paused'
                          ? 'pending'
                          : 'closed'
                      }
                      label={job.status}
                    />
                    <Badge variant="violet">{job.department}</Badge>
                    <Badge variant="cyan">{job.employmentType}</Badge>
                  </div>

                  <h2 className="text-lg font-bold text-navy-900">{job.title}</h2>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-cyan-600" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-violet-600" />
                      Posted {job.postedDate}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono font-semibold text-navy-900">
                      <Users className="h-3.5 w-3.5 text-emerald-600" />
                      {job.applicantsCount} Applications
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Link to={`/recruiter/candidates?job=${job.id}`}>
                    <Button variant="outline" size="sm">
                      View Applications
                    </Button>
                  </Link>
                  <Link to={`/recruiter/jobs/${job.id}/edit`}>
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Edit3 className="h-3.5 w-3.5" />}
                    >
                      Edit Job
                    </Button>
                  </Link>
                  {job.status !== 'Closed' && (
                    <Button
                      variant={job.status === 'Active' ? 'ghost' : 'primary'}
                      size="sm"
                      onClick={() => toggleJobStatus(job.id)}
                      leftIcon={<Power className="h-3.5 w-3.5" />}
                    >
                      {job.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
