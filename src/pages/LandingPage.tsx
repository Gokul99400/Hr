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
  Users,
  Zap,
} from 'lucide-react';
import { Button } from '../components/ui';
import { MOCK_JOBS } from '../data/mockJobs';




const howItWorksSteps = [
  {
    step: '01',
    icon: Briefcase,
    title: 'Discover',
    description:
      'Explore opportunities, discover growing teams and find roles that align with your skills and ambitions.',
  },
  {
    step: '02',
    icon: FileSearch,
    title: 'Apply',
    description:
      'Create your profile, upload your resume and submit applications through one connected platform.',
  },
  {
    step: '03',
    icon: BrainCircuit,
    title: 'AI Insights',
    description:
      'Understand matched skills, missing skills and resume evidence through transparent AI-assisted insights.',
  },
  {
    step: '04',
    icon: ClipboardCheck,
    title: 'Assessment',
    description:
      'Demonstrate your capabilities through structured assessments and practical project submissions.',
  },
  {
    step: '05',
    icon: ShieldCheck,
    title: 'Technical Review',
    description:
      'Receive structured technical evaluation from human reviewers based on demonstrated evidence.',
  },
  {
    step: '06',
    icon: CheckCircle2,
    title: 'Offer',
    description:
      'Move forward with transparent hiring decisions and a clear offer communication process.',
  },
  {
    step: '07',
    icon: Users,
    title: 'Onboarding',
    description:
      'Begin your new role with guided onboarding, organized tasks and a connected employee journey.',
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
            
      {/* Editorial Hero Section */}
      <section className="relative isolate overflow-hidden bg-midnight text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] translate-x-1/3 -translate-y-1/3 rounded-full border border-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-16 top-16 h-[360px] w-[360px] rounded-full border border-coral/10"
        />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12 lg:pb-24 lg:pt-32">
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">

            {/* Editorial Headline */}
            <div className="lg:col-span-8">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-10 bg-coral" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-coral">
                  Intelligent Talent Ecosystem
                </span>
              </div>

              <h1 className="text-[clamp(4rem,10vw,9rem)] font-semibold leading-[0.82] tracking-[-0.075em]">
                Talent
                <span className="block">deserves</span>
                <span className="block text-coral">more.</span>
              </h1>

              <div className="mt-10 grid gap-6 border-t border-white/15 pt-7 sm:grid-cols-2">
                <p className="text-xl font-medium leading-snug text-white sm:text-2xl">
                  More than a job portal.
                </p>

                <p className="max-w-md text-sm leading-7 text-white/60">
                  A smarter ecosystem for discovering talent, making informed
                  hiring decisions and building meaningful careers.
                </p>
              </div>
            </div>

            {/* Editorial Side Panel */}
            <div className="space-y-7 lg:col-span-4 lg:pb-2">
              <div className="border-l-2 border-coral pl-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                  One connected ecosystem
                </p>
                <p className="mt-3 text-lg leading-8 text-white/85">
                  From your first application to your first day at work,
                  every stage has a place.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  size="lg"
                  variant="primary"
                  onClick={() => navigate('/jobs')}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Explore Opportunities
                </Button>

                <a
                  href="#about"
                  className="inline-flex h-12 items-center px-4 text-sm font-semibold text-white/75 transition-colors hover:text-coral"
                >
                  Discover YOGYATA
                </a>
              </div>
            </div>
          </div>

          {/* Working Job Search */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-16 grid gap-3 border-t border-white/15 pt-8 sm:grid-cols-[1fr_0.7fr_auto] sm:items-center"
          >
            <div>
              <label htmlFor="hero-job-search" className="mb-2 block text-xs font-medium text-white/50">
                WHAT ARE YOU LOOKING FOR?
              </label>
              <div className="flex items-center gap-3 border-b border-white/25 pb-3 focus-within:border-coral">
                <Search className="h-4 w-4 shrink-0 text-coral" aria-hidden="true" />
                <input
                  id="hero-job-search"
                  type="text"
                  value={titleQuery}
                  onChange={(e) => setTitleQuery(e.target.value)}
                  placeholder="Job title, skill or keyword"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                />
              </div>
            </div>

            <div>
              <label htmlFor="hero-location-search" className="mb-2 block text-xs font-medium text-white/50">
                PREFERRED LOCATION
              </label>
              <div className="flex items-center gap-3 border-b border-white/25 pb-3 focus-within:border-coral">
                <MapPin className="h-4 w-4 shrink-0 text-coral" aria-hidden="true" />
                <input
                  id="hero-location-search"
                  type="text"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  placeholder="City or Remote"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                />
              </div>
            </div>

            <Button type="submit" size="lg" variant="primary">
              Search Jobs
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          {/* Popular Searches */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/45">
            <span>POPULAR SEARCHES</span>
            <Link to="/jobs?q=React" className="transition-colors hover:text-coral">React Engineer</Link>
            <Link to="/jobs?q=FastAPI" className="transition-colors hover:text-coral">FastAPI</Link>
            <Link to="/jobs?location=Remote" className="transition-colors hover:text-coral">Remote Roles</Link>
          </div>
        </div>
      </section>

           
      {/* Featured Opportunities */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-14 grid gap-8 border-b border-[#DED9D1] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-coral" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">
                  Featured Opportunities
                </span>
              </div>

              <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-midnight sm:text-5xl lg:text-6xl">
                Opportunities
                <span className="block text-graphite">worth exploring.</span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
              <p className="max-w-sm text-sm leading-7 text-graphite lg:text-right">
                Discover roles that match your skills, ambitions and the
                next chapter of your career.
              </p>

              <Link
                to="/jobs"
                className="inline-flex items-center gap-3 border-b border-coral pb-2 text-sm font-semibold text-midnight transition-colors hover:text-coral"
              >
                Explore all opportunities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {featuredJobs.map((job, index) => (
              <article
                key={job.id}
                className={`group relative flex min-h-[420px] flex-col justify-between overflow-hidden border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${
  index === 0
    ? 'border-midnight bg-midnight text-white shadow-lg sm:col-span-2 lg:col-span-6'
    : 'border-[#E5E0D8] bg-white text-midnight hover:border-coral/60 sm:col-span-1 lg:col-span-3'
}`}
              >
                <div
  className={`mb-7 h-1 w-12 transition-all duration-300 group-hover:w-20 ${
    index === 0 ? 'bg-coral' : 'bg-[#F16B55]/70'
  }`}
/>
                <div>
                  <div className="mb-9 flex items-center justify-between gap-3">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                        index === 0 ? 'text-coral' : 'text-graphite'
                      }`}
                    >
                      {job.employmentType}
                    </span>

                    <span
                      className={`text-xs ${
                        index === 0 ? 'text-white/45' : 'text-graphite'
                      }`}
                    >
                      {job.postedAt}
                    </span>
                  </div>

                  <h3
                    className={`mb-3 text-2xl font-semibold leading-tight tracking-tight ${
                      index === 0 ? 'sm:text-3xl' : 'sm:text-2xl'
                    }`}
                  >
                    {job.title}
                  </h3>

                  <p
                    className={`mb-6 text-sm font-medium ${
                      index === 0 ? 'text-white/65' : 'text-graphite'
                    }`}
                  >
                    {job.company}
                    <span className="mx-2 text-coral">/</span>
                    {job.location}
                  </p>

                  <p
                    className={`mb-8 text-sm leading-7 ${
                      index === 0 ? 'text-white/65' : 'text-graphite'
                    }`}
                  >
                    {job.shortDescription}
                  </p>

                  <div className="mb-9 flex flex-wrap gap-2">
                    {job.requiredSkills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className={`border px-3 py-1.5 text-xs font-medium ${
                          index === 0
                            ? 'border-white/15 bg-white/[0.05] text-white/80'
                            : 'border-[#EAE6E0] bg-ivory text-midnight'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`flex flex-wrap items-center gap-4 border-t pt-6 ${
                    index === 0 ? 'border-white/15' : 'border-[#EAE6E0]'
                  }`}
                >
                  <Link
                    to={`/jobs/${job.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-coral"
                  >
                    View details
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    to={`/jobs/${job.id}#apply`}
                    className={`ml-auto text-sm font-semibold transition-colors ${
                      index === 0
                        ? 'text-coral hover:text-white'
                        : 'text-coral hover:text-midnight'
                    }`}
                  >
                    Apply now
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {featuredJobs.length === 0 && (
            <div className="border border-[#E5E0D8] bg-white px-6 py-12 text-center">
              <p className="text-lg font-semibold text-midnight">
                New opportunities are on their way.
              </p>
              <p className="mt-2 text-sm text-graphite">
                Please check back soon for featured roles.
              </p>
            </div>
          )}
        </div>
      </section>

  
      {/* YOGYATA Talent Journey */}
      <section className="border-y border-[#E5E0D8] bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-coral" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">
                  The Talent Journey
                </span>
              </div>

              <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-midnight sm:text-5xl lg:text-6xl">
                From first click
                <span className="block text-graphite">to first day.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-graphite lg:col-span-5 lg:justify-self-end">
              Seven connected stages. One intelligent ecosystem.
              A more transparent journey for candidates and hiring teams,
              with human decisions at every important step.
            </p>
          </div>

          <div className="grid border-t border-[#DCD6CD] sm:grid-cols-2 lg:grid-cols-4">
           {howItWorksSteps.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.step}
className="group relative flex min-h-[270px] flex-col border-b border-[#DCD6CD] px-5 py-9 transition-all duration-300 hover:bg-white/70 hover:shadow-sm sm:odd:border-r sm:odd:pr-8 sm:even:pl-8 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:nth-[4n+1]:pl-0"                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-mono text-4xl font-light tracking-tight text-[#D3CCC2] transition-all duration-300 group-hover:translate-x-1 group-hover:text-coral">
                      {item.step}
                    </span>

                    <Icon
                      className="h-5 w-5 text-coral"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-auto">
                    <h3 className="mb-3 text-xl font-semibold tracking-tight text-midnight transition-colors group-hover:text-coral">
                      {item.title}
                    </h3>

                    <p className="text-sm leading-7 text-graphite">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 h-px w-8 bg-coral transition-all duration-300 group-hover:w-16" />
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-[#DCD6CD] pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-midnight">
              One platform. One connected journey.
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-graphite">
              Discover · Apply · Grow
            </p>
          </div>

        </div>
      </section>

            
      {/* Intelligent Recruitment */}
      <section className="relative overflow-hidden bg-midnight py-24 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[480px] w-[480px] translate-x-1/3 -translate-y-1/3 rounded-full border border-white/[0.06]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-16 flex items-center gap-3">
            <span className="h-px w-10 bg-coral" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">
              Intelligence with accountability
            </span>
          </div>

          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="mb-6 text-sm font-medium text-white/45">
                A more thoughtful approach to recruitment.
              </p>

              <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
                Smarter
                <span className="block">insights.</span>
                <span className="block text-coral">Human decisions.</span>
              </h2>

              <p className="mt-8 max-w-lg text-sm leading-8 text-white/60 sm:text-base">
                YOGYATA uses AI to analyse resumes, identify relevant skills
                and organise candidate evidence. Every insight supports a
                better-informed process. Final hiring decisions remain
                with authorised human professionals.
              </p>

              <div className="mt-10 space-y-6 border-t border-white/15 pt-8">
                {[
                  {
                    number: '01',
                    title: 'Explainable Resume Analysis',
                    description:
                      'See matched skills, missing requirements and supporting resume evidence.',
                  },
                  {
                    number: '02',
                    title: 'Human-Controlled Evaluation',
                    description:
                      'Recruiters and technical reviewers evaluate candidates using structured evidence.',
                  },
                  {
                    number: '03',
                    title: 'Transparent Hiring Process',
                    description:
                      'Maintain review records, accountability and clarity throughout recruitment.',
                  },
                ].map((item) => (
                  <div
  key={item.number}
  className="group flex gap-5 rounded-sm border border-transparent p-3 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]"
>
                    <span className="font-mono text-sm text-coral">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-white/50">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden border border-white/10 bg-[#29293D] p-6 shadow-2xl transition-all duration-300 hover:border-coral/30 hover:shadow-[0_20px_60px_rgba(241,107,85,0.10)] sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">
                      AI Evidence Preview
                    </p>
                    <p className="mt-2 text-xs text-white/45">
                      Illustrative sample analysis
                    </p>
                  </div>

                  <span className="border border-white/15 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white/65">
                    Demo Preview
                  </span>
                </div>

                <div className="flex items-center gap-4 border-b border-white/10 py-7">
                  <div className="flex h-12 w-12 items-center justify-center border border-coral/25 bg-coral/10 text-coral">
                    <FileSearch className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      Senior Frontend Role
                    </h3>
                    <p className="mt-1 text-xs text-white/45">
                      Candidate Match Analysis
                    </p>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-4 py-7">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Resume Match Score
                    </p>
                    <p className="mt-2 text-xs text-white/45">
                      Illustrative score, not a hiring decision
                    </p>
                  </div>

                  <span className="font-mono text-4xl font-semibold text-coral">
                    91%
                  </span>
                </div>

                <div
                  className="h-1.5 overflow-hidden bg-white/10"
                  role="img"
                  aria-label="Illustrative resume match score: 91 percent"
                >
                  <div className="h-full w-[91%] bg-coral" />
                </div>

                <div className="grid gap-5 py-8 sm:grid-cols-2">
                  <div className="border-l-2 border-emerald-400 bg-white/[0.02] p-4 pl-4 transition-all duration-300 hover:bg-white/[0.06]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                      Matched Skills
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/70">
                      React, TypeScript, Tailwind CSS, REST APIs
                    </p>
                  </div>

                  <div className="border-l-2 border-amber-300 bg-white/[0.02] p-4 pl-4 transition-all duration-300 hover:bg-white/[0.06]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                      Human Review Note
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/70">
                      Verify system design depth during Technical Review.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border border-coral/25 bg-coral/[0.08] p-5 transition-all duration-300 hover:border-coral/50 hover:bg-coral/[0.12]">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-coral" />

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Final Decision Stays Human
                    </p>
                    <p className="mt-2 text-xs leading-6 text-white/55">
                      AI insights support evaluation. Authorised hiring
                      professionals remain accountable for final decisions.
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-right text-[10px] uppercase tracking-[0.16em] text-white/35">
               One platform · Connected experiences
              </p>
            </div>
          </div>
        </div>
      </section>

           
     
      {/* Five Role Experiences */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                <span className="h-px w-9 bg-coral" />
                Built Around People
              </p>

              <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-midnight sm:text-5xl lg:text-7xl">
                Five roles.
                <span className="block text-coral">
                  One ecosystem.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-8 text-graphite sm:text-base">
                Every person has a different responsibility in the talent
                journey. YOGYATA connects them through one intelligent,
                transparent and coordinated platform.
              </p>
            </div>

            <p className="text-xs font-medium uppercase tracking-[0.16em] text-graphite lg:col-span-4 lg:text-right">
              One platform · Connected experiences
            </p>
          </div>

          <div className="mt-16 border-t border-[#E8E3DC]">
            {[
              {
                number: '01',
                icon: Users,
                title: 'Candidate',
                subtitle: 'Discover. Apply. Grow.',
                description:
                  'Explore opportunities, showcase your skills, track applications and begin your professional journey.',
              },
              {
                number: '02',
                icon: Briefcase,
                title: 'Recruiter',
                subtitle: 'Discover the right talent.',
                description:
                  'Publish opportunities, manage applications, review candidate evidence and coordinate hiring workflows.',
              },
              {
                number: '03',
                icon: ClipboardCheck,
                title: 'Technical Reviewer',
                subtitle: 'Evaluate with evidence.',
                description:
                  'Review assessments, examine project submissions and provide structured technical feedback.',
              },
              {
                number: '04',
                icon: CheckCircle2,
                title: 'HR & Onboarding Officer',
                subtitle: 'Turn selection into belonging.',
                description:
                  'Coordinate offers, manage onboarding activities and guide selected candidates into their new roles.',
              },
              {
                number: '05',
                icon: ShieldCheck,
                title: 'System Administrator',
                subtitle: 'Keep the ecosystem accountable.',
                description:
                  'Manage platform access, oversee operations and maintain secure role-based permissions.',
              },
            ].map((role) => {
              const Icon = role.icon;

              return (
                <div
                  key={role.number}
className="group grid gap-5 border-b border-[#E8E3DC] px-4 py-8 transition-all duration-300 hover:translate-x-1 hover:bg-ivory/70 hover:shadow-sm sm:px-6 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-8"                >
                  <div className="flex items-center justify-between lg:col-span-1">
                    <span className="font-mono text-sm text-coral">
                      {role.number}
                    </span>

                    <Icon
                      className="h-5 w-5 text-midnight transition-colors group-hover:text-coral lg:hidden"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="lg:col-span-4">
                    <h3 className="text-xl font-semibold tracking-tight text-midnight transition-colors group-hover:text-coral sm:text-2xl">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-coral">
                      {role.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-7 text-graphite lg:col-span-6">
                    {role.description}
                  </p>

                  <div className="hidden justify-end lg:col-span-1 lg:flex">
                    <Icon
                      className="h-6 w-6 text-midnight/50 transition-all duration-200 group-hover:translate-x-1 group-hover:text-coral"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-xs uppercase tracking-[0.16em] text-graphite">
            Different responsibilities. One shared talent journey.
          </p>

        </div>
      </section>

      {/* Why Choose YOGYATA */}
      <section id="about" className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                <span className="h-px w-9 bg-coral" />
                The YOGYATA Difference
              </p>

              <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-midnight sm:text-5xl lg:text-7xl">
                More than
                <span className="block">recruitment.</span>
                <span className="block text-coral">
                  A smarter talent ecosystem.
                </span>
              </h2>

              <p className="mt-8 max-w-2xl text-sm leading-8 text-graphite sm:text-base">
                From the first application to successful onboarding,
                YOGYATA brings people, technology and opportunities
                together in one connected platform.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link to="/register">
                <Button variant="primary" size="lg">
                  Get Started
                </Button>
              </Link>

              <Link to="/login">
                <Button variant="outline" size="lg">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-20 grid border-y border-[#DCD6CD] md:grid-cols-3">
            {whyChooseItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
className="group border-b border-[#DCD6CD] px-4 py-9 transition-all duration-300 hover:bg-white/60 md:border-b-0 md:px-8 md:first:pl-4 md:last:pr-4 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-[#DCD6CD]"                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-coral">
                      0{index + 1}
                    </span>
                    <Icon
  className="h-6 w-6 text-coral transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
  aria-hidden="true"
/>
                  </div>

                  <h3 className="mt-10 text-xl font-semibold text-midnight">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-graphite">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

<div className="relative mt-24 overflow-hidden border border-white/10 bg-midnight px-7 py-16 shadow-xl transition-shadow duration-300 hover:shadow-2xl sm:px-12 sm:py-20 lg:px-20">
  <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">
                  Your Next Chapter Starts Here
                </p>

                <h3 className="mt-7 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Talent deserves
                  <span className="block text-coral">
                    the right opportunity.
                  </span>
                </h3>

                <p className="mt-6 max-w-xl text-sm leading-8 text-white/55">
                  Discover possibilities, showcase your potential,
                  and move forward with a more connected talent journey.
                </p>
              </div>

              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link to="/jobs">
                  <Button
                    variant="primary"
                    size="lg"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Explore Opportunities
                  </Button>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>


    </div>
  );
}