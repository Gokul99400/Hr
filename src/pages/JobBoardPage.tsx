import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Briefcase, MapPin, Search, SlidersHorizontal, X } from 'lucide-react';
import { Badge, Button, Card, EmptyState } from '../components/ui';
import { MOCK_JOBS } from '../data/mockJobs';

/**
 * Public Job Board page with live search and multi-criteria filtering (mock data).
 */
export function JobBoardPage() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [locationFilter, setLocationFilter] = useState(
    searchParams.get('location') || 'All'
  );
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [experienceFilter, setExperienceFilter] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(MOCK_JOBS.map((j) => j.category)))],
    []
  );
  const locations = useMemo(
    () => ['All', ...Array.from(new Set(MOCK_JOBS.map((j) => j.location)))],
    []
  );
  const employmentTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Internship'];
  const experienceLevels = ['All', 'Entry Level', 'Mid Level', 'Senior Level', 'Lead'];

  const filteredJobs = useMemo(() => {
    return MOCK_JOBS.filter((job) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.shortDescription.toLowerCase().includes(q) ||
        job.requiredSkills.some((s) => s.toLowerCase().includes(q));

      const matchesCategory =
        categoryFilter === 'All' || job.category === categoryFilter;

      const matchesLocation =
        locationFilter === 'All' ||
        job.location.toLowerCase().includes(locationFilter.toLowerCase());

      const matchesType =
        typeFilter === 'All' || job.employmentType === typeFilter;

      const matchesExperience =
        experienceFilter === 'All' || job.experienceLevel === experienceFilter;

      return (
        matchesQuery &&
        matchesCategory &&
        matchesLocation &&
        matchesType &&
        matchesExperience
      );
    });
  }, [searchQuery, categoryFilter, locationFilter, typeFilter, experienceFilter]);

  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setLocationFilter('All');
    setTypeFilter('All');
    setExperienceFilter('All');
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    categoryFilter !== 'All' ||
    locationFilter !== 'All' ||
    typeFilter !== 'All' ||
    experienceFilter !== 'All';

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <Badge variant="violet">Open Positions · Sample Data</Badge>         <h1 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-midnight sm:text-5xl lg:text-6xl">
            Find Your Next Opportunity
          </h1>
<p className="max-w-2xl text-sm leading-7 text-graphite sm:text-base">            Browse open roles and apply with your resume to start your AI-assisted journey.
          </p>
        </div>
<p className="font-mono text-xs font-semibold text-graphite">          Showing {filteredJobs.length} of {MOCK_JOBS.length} roles
        </p>
      </div>

      {/* Search & Filters Card */}
<Card className="space-y-6 border border-[#E5E0D8] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8">        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by job title, company, or skill (e.g., React, FastAPI)..."
              aria-label="Search jobs"
className="h-12 w-full rounded-lg border border-[#DED9D1] bg-[#FAF9F6] pl-11 pr-4 text-sm text-midnight placeholder:text-graphite/60 transition-all duration-200 focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/15"            />
          </div>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="md"
              onClick={clearFilters}
              leftIcon={<X className="h-4 w-4" />}
            >
              Clear Filters
            </Button>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
              className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Location
            </label>
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              aria-label="Filter by location"
className="h-11 w-full rounded-lg border border-[#DED9D1] bg-[#FAF9F6] px-3 text-sm text-midnight transition-all duration-200 focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/15"            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
              {locationFilter !== 'All' && !locations.includes(locationFilter) && (
                <option value={locationFilter}>{locationFilter}</option>
              )}
            </select>
          </div>

          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              Employment Type
            </label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label="Filter by employment type"
              className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
            >
              {employmentTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600">
              Experience Level
            </label>
            <select
              value={experienceFilter}
              onChange={(e) => setExperienceFilter(e.target.value)}
              aria-label="Filter by experience level"
              className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
            >
              {experienceLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Results Grid */}
      {filteredJobs.length === 0 ? (
        <EmptyState
          title="No matching jobs found"
          description="Try adjusting your search keywords or clearing one of the filters."
          actionLabel="Reset All Filters"
          onAction={clearFilters}
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
<Card
  key={job.id}
  hoverable
  className="group flex flex-col justify-between space-y-6 border border-[#E5E0D8] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-coral/50 hover:shadow-xl"
>              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="violet">{job.category}</Badge>
                    <Badge variant="cyan">{job.employmentType}</Badge>
                  </div>
                  <span className="text-xs text-slate-400">{job.postedAt}</span>
                </div>

                <div>
<h2 className="text-xl font-semibold leading-snug tracking-tight text-midnight transition-colors duration-200 group-hover:text-coral">
  {job.title}
</h2>                  <p className="mt-2 text-xs font-medium tracking-wide text-graphite">
  {job.company} · {job.location}
</p>
                </div>

                <p className="text-sm leading-relaxed text-slate-600">
                  {job.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {job.requiredSkills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
className="rounded-md border border-[#E5E0D8] bg-[#F7F4EF] px-3 py-1.5 text-xs font-medium text-graphite transition-all duration-200 hover:border-coral hover:text-coral"                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-100 pt-4">
<div className="flex items-center justify-between text-xs font-medium text-graphite">                  <span>{job.experienceLevel}</span>
<span className="font-mono text-sm font-semibold text-midnight">                    {job.salaryRange}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Link to={`/jobs/${job.id}`} className="flex-1">
                   <Button variant="outline" size="sm" className="w-full transition-all duration-200 hover:border-coral hover:text-coral">
  View Details
</Button>
                  </Link>
                  <Link to={`/jobs/${job.id}#apply`} className="flex-1">
                    <Button variant="primary" size="sm" className="w-full shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
  Apply Now
</Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
