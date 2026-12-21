import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Badge, Button, Card } from '../components/ui';

const pillars = [
  {
    icon: BrainCircuit,
    title: 'AI-Assisted Screening',
    description:
      'Clear resume matching and skill analysis with transparent evidence—never a black box.',
    badge: 'AI Insights',
    badgeVariant: 'cyan' as const,
  },
  {
    icon: ShieldCheck,
    title: 'Human-Controlled Decisions',
    description:
      'Recruiters, Technical Reviewers, and HR Officers stay in full control of every hiring choice.',
    badge: 'Human First',
    badgeVariant: 'violet' as const,
  },
  {
    icon: Users,
    title: 'End-to-End Onboarding',
    description:
      'Seamless progression from job application and assessments to offer acceptance and onboarding.',
    badge: '12-Step Lifecycle',
    badgeVariant: 'success' as const,
  },
];

/**
 * Stage 1 Welcome Page introducing YOGYATA branding, tagline, and design direction.
 */
export function WelcomePage() {
  return (
    <div>
      {/* Futuristic Deep Navy Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        {/* Subtle ambient accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-24">
          <div className="space-y-6 lg:col-span-7">
            <Badge variant="cyan" className="bg-cyan-500/15 text-cyan-300 border-cyan-400/30">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              INTELLIGENT TALENT ECOSYSTEM
            </Badge>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Smarter Recruitment.{' '}
              <span className="text-cyan-400">Human Decisions.</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Welcome to <strong className="text-white">YOGYATA</strong>—an AI-powered
              recruitment and employee onboarding platform designed to assist teams with
              evidence-based insights while keeping people in control.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/design-system">
                <Button
                  size="lg"
                  variant="primary"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Explore Design System
                </Button>
              </Link>
              <a href="#pillars">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-slate-600 bg-navy-800/60 text-white hover:bg-navy-800 hover:border-slate-500"
                >
                  View Platform Pillars
                </Button>
              </a>
            </div>
          </div>

          {/* Selective Glassmorphism Preview Card */}
          <div className="lg:col-span-5">
            <Card variant="glass" className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  AI Evaluation Preview
                </span>
                <Badge variant="success">Stage 1 Active</Badge>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-slate-300">Role Match Confidence</span>
                  <span className="font-mono text-2xl font-bold text-cyan-400">92%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-navy-800">
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                </div>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>React, TypeScript &amp; Tailwind CSS foundation ready</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>5 role workflows planned in Stage 0 Blueprint</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>Human-in-the-loop controls prioritized</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Clean Soft Off-White Content Section */}
      <section id="pillars" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl space-y-2">
          <Badge variant="violet">Platform Architecture</Badge>
          <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            Built for Clarity Across Every Hiring Stage
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Stage 1 establishes our clean visual language and reusable UI building blocks
            before we build the five role dashboards in upcoming stages.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} hoverable className="flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-cyan-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <Badge variant={pillar.badgeVariant}>{pillar.badge}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
