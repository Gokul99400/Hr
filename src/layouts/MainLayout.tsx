import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';

interface MainLayoutProps {
  children: ReactNode;
}

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Foundational YOGYATA public shell with top navigation,
 * Soft Off-White content area, and a professional footer.
 */
export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col yogyata-page-bg text-navy-900">
      <Navbar />

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="space-y-2 sm:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy-900 text-cyan-400">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <span className="text-sm font-extrabold tracking-wider text-navy-900">
                YOGYATA
              </span>
            </div>
            <p className="text-xs font-semibold tracking-wider text-violet-600">
              INTELLIGENT TALENT ECOSYSTEM
            </p>
            <p className="max-w-md text-xs leading-relaxed text-slate-500">
              AI-assisted recruitment and employee onboarding platform where AI provides
              transparent evidence and humans stay in control of every hiring decision.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
              Explore
            </p>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li>
                <Link to="/" className="hover:text-violet-600">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="hover:text-violet-600">
                  Find Jobs
                </Link>
              </li>
              <li>
                <Link to="/design-system" className="hover:text-violet-600">
                  Design System
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
              Account
            </p>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li>
                <Link to="/login" className="hover:text-violet-600">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-violet-600">
                  Candidate Registration
                </Link>
              </li>
              <li>
                <Link to="/dashboard-preview" className="hover:text-violet-600">
                  Dashboard Preview
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-100 px-4 pt-6 text-xs text-slate-400 sm:px-6 lg:px-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} YOGYATA. Stage 3 Frontend Demo.</p>
          <p>Human-in-the-Loop AI Recruitment · Sample Data Only</p>
        </div>
      </footer>
    </div>
  );
}
