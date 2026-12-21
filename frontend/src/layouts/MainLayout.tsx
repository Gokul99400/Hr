import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { ApiStatusBadge } from '../components/common/ApiStatusBadge';
import { Navbar } from '../components/layout/Navbar';

interface MainLayoutProps {
  children: ReactNode;
}

const CURRENT_YEAR = new Date().getFullYear();

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-midnight">
      <Navbar />

      <main className="flex-1">{children}</main>

      <footer className="border-t border-white/10 bg-midnight text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">

          {/* Brand Information */}
          <div className="space-y-5 sm:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral">
                <Sparkles className="h-5 w-5 text-white" aria-hidden="true" />
              </div>

              <span className="text-lg font-extrabold tracking-[0.12em]">
                YOGYATA
              </span>
            </Link>

            <p className="text-xs font-semibold tracking-[0.18em] text-coral">
              INTELLIGENT TALENT ECOSYSTEM
            </p>

            <p className="max-w-md text-sm leading-7 text-white/60">
              Connecting talent with opportunity through intelligent recruitment,
              transparent AI insights and guided employee onboarding.
              Every important hiring decision stays human-led.
            </p>
          </div>

          {/* Explore */}
          <div className="space-y-5">
            <h3 className="text-sm font-bold tracking-wide text-white">
              Explore
            </h3>

            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <Link to="/" className="transition-colors hover:text-coral">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="transition-colors hover:text-coral">
                  Find Jobs
                </Link>
              </li>
              <li>
                <Link to="/#about" className="transition-colors hover:text-coral">
                  About YOGYATA
                </Link>
              </li>
              
            </ul>
          </div>

          {/* Account */}
          <div className="space-y-5">
            <h3 className="text-sm font-bold tracking-wide text-white">
              Get Started
            </h3>

            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <Link to="/login" className="transition-colors hover:text-coral">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition-colors hover:text-coral">
                  Create Account
                </Link>
              </li>
              
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>
              © {CURRENT_YEAR} YOGYATA. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <ApiStatusBadge />
              <p>
                Human-in-the-Loop AI Recruitment · Sample Data Only
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}