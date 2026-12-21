import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { LogOut, Menu, Sparkles, X } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { cn } from '../../utils/cn';
import { Button } from '../ui';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Find Jobs', to: '/jobs' },
  { label: 'About', to: '/#about' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
const { pathname, hash } = useLocation();
const navigate = useNavigate();
const { isAuthenticated, user, logout } = useAuth();
    useEffect(() => {
    if (pathname !== '/' || hash !== '#about') return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById('about')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  const isActive = (to: string) => {
    if (to === '/#about') {
      return pathname === '/' && hash === '#about';
    }

    if (to === '/') {
      return pathname === '/' && hash === '';
    }

    return pathname === to;
  };

  const dashboardPath =
    user?.role === 'candidate'
      ? '/candidate/dashboard'
      : user?.role === 'recruiter'
      ? '/recruiter/dashboard'
      : user?.role === 'reviewer'
      ? '/reviewer/dashboard'
      : user?.role === 'hr'
      ? '/hr/dashboard'
      : '/dashboard-preview';

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-midnight text-white shadow-sm">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* YOGYATA Brand */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral shadow-[var(--shadow-coral)] transition-transform duration-200 group-hover:scale-105">
            <Sparkles className="h-5 w-5 text-white" aria-hidden="true" />
          </div>

          <div className="leading-tight">
            <span className="block text-lg font-extrabold tracking-[0.12em] text-white">
              YOGYATA
            </span>
            <span className="hidden text-[9px] font-semibold tracking-[0.16em] text-white/55 sm:block">
              INTELLIGENT TALENT ECOSYSTEM
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((item) => {
            const active = isActive(item.to);

            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all duration-200',
                  active
                    ? 'bg-coral/10 text-coral'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="ml-3 flex items-center gap-2 border-l border-white/10 pl-4">
            {isAuthenticated && user ? (
              <>
                <Link to={dashboardPath}>
                  <Button size="sm" variant="primary">
                    Dashboard
                  </Button>
                </Link>

                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleLogout}
                  className="text-white/70 hover:bg-white/10 hover:text-white"
                  leftIcon={<LogOut className="h-4 w-4" />}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    Login
                  </Button>
                </Link>

                <Link to="/register">
                  <Button size="sm" variant="primary">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-midnight px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Primary">
            {navLinks.map((item) => {
              const active = pathname === item.to;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'rounded-lg px-3 py-3 text-sm font-medium transition-colors',
                    active
                      ? 'bg-coral/10 text-coral'
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-4">
              {isAuthenticated && user ? (
                <>
                  <Link
                    to={dashboardPath}
                    onClick={() => setMobileOpen(false)}
                  >
                    <Button size="sm" variant="primary" className="w-full">
                      Open Dashboard ({user.role})
                    </Button>
                  </Link>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleLogout}
                    className="w-full border-white/20 bg-white/5 text-white hover:bg-white/10"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link to="/login" onClick={() => setMobileOpen(false)}>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full border-white/20 bg-white/5 text-white hover:bg-white/10"
                    >
                      Login
                    </Button>
                  </Link>

                  <Link to="/register" onClick={() => setMobileOpen(false)}>
                    <Button size="sm" variant="primary" className="w-full">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}