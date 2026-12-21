import { Link } from 'react-router-dom';
import { ArrowRight, UserCheck } from 'lucide-react';
import { ApiStatusBadge } from '../../components/common/ApiStatusBadge';

/**
 * Stage 1 placeholder page for /applicant/dashboard.
 * Links to the existing candidate portal UI while preserving Stage 1 scope.
 */
export function ApplicantDashboardPlaceholder() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-coral/10 text-coral">
          <UserCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-midnight">
          Applicant Dashboard (Stage 1 Placeholder)
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-graphite">
          This route reserves the Applicant portal entry point for Stage 2 API integration.
          Authentication, applications, and AI resume insights will connect here once backend
          modules are implemented.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/candidate/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-coral px-4 py-2 text-sm font-semibold text-white transition-colors hover:opacity-90"
          >
            Open Existing Candidate UI
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-midnight transition-colors hover:bg-slate-50"
          >
            Back to Home
          </Link>
        </div>

        <div className="mt-8 rounded-xl bg-midnight p-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/60">
            Backend Connectivity Check
          </p>
          <ApiStatusBadge />
        </div>
      </div>
    </section>
  );
}
