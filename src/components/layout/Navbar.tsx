import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, Sparkles, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/cn';
import { Button } from '../ui';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Find Jobs', to: '/jobs' },
  { label: 'About', to: '/#about' },
  { label: 'Design System', to: '/design-system' },
];

/**
 * Responsive public navigation bar with YOGYATA branding,
 * public links, and auth/dashboard actions.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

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
    <header className="sticky top-0 z-40 border-b border-navy-800 bg-navy-900 text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white shadow-[0_0_18px_-4px_rgba(124,58,237,0.7)] transition-transform duration-150 group-hover:scale-105">
            <Sparkles className="h-5 w-5 text-cyan-400" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-wider text-white">
              YOGYATA
            </span>
            <span className="hidden text-[10px] font-medium tracking-[0.18em] text-cyan-400 sm:block">
              INTELLIGENT TALENT ECOSYSTEM
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Primary">
          {navLinks.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150',
                  active
                    ? 'bg-navy-800 text-cyan-400'
                    : 'text-slate-300 hover:bg-navy-800/70 hover:text-white'
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="ml-2 flex items-center gap-2 border-l border-navy-800 pl-3">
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
                  className="text-slate-300 hover:bg-navy-800 hover:text-white"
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
                    className="text-slate-200 hover:bg-navy-800 hover:text-white"
                  >
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm" variant="primary">
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-navy-800 hover:text-white md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="border-t border-navy-800 bg-navy-900 px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Primary">
            {navLinks.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    active
                      ? 'bg-navy-800 text-cyan-400'
                      : 'text-slate-300 hover:bg-navy-800/70 hover:text-white'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-2 flex flex-col gap-2 border-t border-navy-800 pt-3">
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
                    className="w-full border-slate-700 bg-navy-800 text-white hover:bg-navy-700"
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
                      className="w-full border-slate-700 bg-navy-800 text-white hover:bg-navy-700"
                    >
                      Login
                    </Button>
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)}>
                    <Button size="sm" variant="primary" className="w-full">
                      Register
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
