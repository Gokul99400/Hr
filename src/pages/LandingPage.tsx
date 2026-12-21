import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { Badge, Button, Card } from '../components/ui';
import { MOCK_JOBS } from '../data/mockJobs';

const platformStats = [
  { label: 'Candidates Matched (Sample)', value: '2,400+' },
  { label: 'AI Evidence Accuracy (Sample)', value: '94%' },
  { label: 'Faster Shortlisting (Sample)', value: '3.2x' },
  { label: 'Dedicated Role Portals', value: '5 Roles' },
];

const howItWorksSteps = [
  {
    step: '01',
    icon: Briefcase,
    title: 'Publish & Discover Roles',
    description:
      'Recruiters publish structured jobs while candidates search and apply with a single resume upload.',
  },
  {
    step: '02',
    icon: FileSearch,
    title: 'AI Resume Evidence',
    description:
      'AI extracts skills and explains match scores with clear resume evidence—never a black box.',
  },
  {
    step: '03',
    icon: ClipboardCheck,
    title: 'Assess & Technical Review',
    description:
      'Shortlisted applicants complete assessments and receive structured human technical evaluations.',
  },
  {
    step: '04',
    icon: Users,
    title: 'Offer & Guided Onboarding',
    description:
      'HR issues transparent offers and guides new hires through an interactive onboarding checklist.',
  },
];

const whyChooseItems = [
  {
    icon: BrainCircuit,
    title: 'Explainable AI Insights',
    description:
      'Every AI score shows matched skills, missing skills, and resume evidence so teams make confident decisions.',
  },
  {
    icon: ShieldCheck,
    title: 'Human-Controlled Hiring',
    description:
      'AI assists with screening and organization, while Recruiters, Reviewers, and HR retain 100% final control.',
  },
  {
    icon: Zap,
    title: 'Unified 12-Step Ecosystem',
    description:
      'One consistent platform connecting Candidates, Recruiters, Technical Reviewers, HR Officers, and Admins.',
  },
];

/**
 * Stage 3 Public Landing Page for YOGYATA.
 */
export function LandingPage() {
  const navigate = useNavigate();
  const [titleQuery, setTitleQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');

  const featuredJobs = MOCK_JOBS.filter((job) => job.featured).slice(0, 3);

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (titleQuery.trim()) params.set('q', titleQuery.trim());
    if (locationQuery.trim()) params.set('location', locationQuery.trim());
    const queryString = params.toString();
    navigate(queryString ? `/jobs?${queryString}` : '/jobs');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <Badge
              variant="cyan"
              className="border-cyan-400/30 bg-cyan-500/15 text-cyan-300"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              INTELLIGENT TALENT ECOSYSTEM
            </Badge>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              Hire Smarter with{' '}
              <span className="text-cyan-400">Explainable AI</span> &amp; Human
              Precision
            </h1>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              YOGYATA unifies job discovery, AI-assisted resume screening,
              technical assessments, offer management, and employee onboarding—while
              keeping every final hiring decision in human hands.
            </p>

            {/* Job Search Bar */}
            <form
              onSubmit={handleHeroSearch}
              className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 rounded-2xl border border-slate-700/80 bg-navy-800/80 p-3 shadow-2xl backdrop-blur-md sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={titleQuery}
                  onChange={(e) => setTitleQuery(e.target.value)}
                  placeholder="Job title, skill, or keyword..."
                  aria-label="Search job title or skill"
                  className="h-11 w-full rounded-xl bg-navy-900/90 pl-10 pr-3 text-sm text-white placeholder:text-slate-400 border border-slate-700 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="relative flex-1 sm:max-w-[220px]">
                <MapPin
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  placeholder="Location or Remote"
                  aria-label="Filter by location"
                  className="h-11 w-full rounded-xl bg-navy-900/90 pl-10 pr-3 text-sm text-white placeholder:text-slate-400 border border-slate-700 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <Button type="submit" size="lg" variant="primary" className="sm:shrink-0">
                Find Jobs
              </Button>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs text-slate-300">
              <span>Popular:</span>
              <Link to="/jobs?q=React" className="text-cyan-400 hover:underline">
                React Engineer
              </Link>
              <Link to="/jobs?q=FastAPI" className="text-cyan-400 hover:underline">
                FastAPI
              </Link>
              <Link to="/jobs?location=Remote" className="text-cyan-400 hover:underline">
                Remote Roles
              </Link>
            </div>
          </div>

          {/* Sample Platform Statistics */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {platformStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-700/70 bg-navy-800/60 px-5 py-4 text-center backdrop-blur-sm"
              >
                <p className="font-mono text-2xl font-bold text-cyan-400 sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <Badge variant="violet">Featured Opportunities (Sample Data)</Badge>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Explore Open Roles
            </h2>
            <p className="text-sm text-slate-600">
              Discover active positions across engineering, design, AI, and people operations.
            </p>
          </div>
          <Link to="/jobs">
            <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
              View All Jobs
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredJobs.map((job) => (
            <Card key={job.id} hoverable className="flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="cyan">{job.employmentType}</Badge>
                  <span className="text-xs text-slate-400">{job.postedAt}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-navy-900">{job.title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {job.company} · {job.location}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-600">
                  {job.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {job.requiredSkills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5 border-t border-slate-100 pt-4">
                <Link to={`/jobs/${job.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    View Details
                  </Button>
                </Link>
                <Link to={`/jobs/${job.id}#apply`} className="flex-1">
                  <Button variant="primary" size="sm" className="w-full">
                    Apply Now
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* How YOGYATA Works */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center space-y-2">
            <Badge variant="cyan">12-Step Recruitment Lifecycle</Badge>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              How YOGYATA Works
            </h2>
            <p className="text-sm text-slate-600 sm:text-base">
              A structured, transparent journey from job posting to day-one onboarding.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.step} className="relative space-y-3 bg-surface-bg">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-cyan-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-sm font-bold text-violet-600">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-navy-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI-Powered Recruitment Explanation */}
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="space-y-5 lg:col-span-6">
            <Badge
              variant="cyan"
              className="border-cyan-400/30 bg-cyan-500/15 text-cyan-300"
            >
              Human-in-the-Loop AI
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              AI That Explains Its Reasoning—Never Replaces Human Judgment
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Traditional hiring tools hide behind opaque scores. YOGYATA highlights
              exact skills found in a candidate&apos;s resume, flags missing requirements,
              and summarizes automated assessments so Recruiters and Technical Reviewers
              always make the final call.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>Evidence-based resume match breakdowns</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>Human overrides &amp; structured technical scorecards</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>Full auditability across all hiring stages</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <Card variant="glass" className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Sample AI Resume Evidence Card
                </span>
                <Badge variant="success">Demo Preview</Badge>
              </div>
              <div className="flex items-baseline justify-between border-b border-slate-700/70 pb-3">
                <div>
                  <p className="text-base font-bold text-white">Senior Frontend Role</p>
                  <p className="text-xs text-slate-300">Candidate Match Analysis</p>
                </div>
                <span className="font-mono text-2xl font-bold text-cyan-400">91%</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-xl bg-navy-950/60 p-3">
                  <p className="font-semibold text-emerald-400">Matched Skills</p>
                  <p className="mt-1 text-slate-300">React, TypeScript, Tailwind CSS, REST APIs</p>
                </div>
                <div className="rounded-xl bg-navy-950/60 p-3">
                  <p className="font-semibold text-amber-300">Human Review Note</p>
                  <p className="mt-1 text-slate-300">Verify system design depth in Technical Review</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose YOGYATA (About Anchor) */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <Badge variant="violet">Why Choose YOGYATA</Badge>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Designed for Every Role in Your Hiring Journey
            </h2>
          </div>
          <div className="flex gap-3">
            <Link to="/register">
              <Button variant="primary">Create Candidate Account</Button>
            </Link>
            <Link to="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {whyChooseItems.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} hoverable className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
