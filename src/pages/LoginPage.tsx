import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react';
import { Badge, Button, Card, Input } from '../components/ui';
import { ROLE_CONFIGS } from '../config/roleNavigation';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types/roles';
import { cn } from '../utils/cn';

/**
 * Login page with mock development-time authentication across all 5 YOGYATA roles.
 */
export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as { from?: string } | null)?.from;

  const [selectedRole, setSelectedRole] = useState<UserRole>('recruiter');
  const [email, setEmail] = useState(ROLE_CONFIGS.recruiter.sampleEmail);
  const [password, setPassword] = useState('demo1234');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [forgotNotice, setForgotNotice] = useState(false);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setEmail(ROLE_CONFIGS[role].sampleEmail);
    setError(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Please enter a password (at least 4 characters for this demo).');
      return;
    }

    login({
      email,
      role: selectedRole,
      remember: rememberMe,
    });
    const destination =
      fromPath ||
      (selectedRole === 'candidate'
        ? '/candidate/dashboard'
        : selectedRole === 'recruiter'
        ? '/recruiter/dashboard'
        : selectedRole === 'reviewer'
        ? '/reviewer/dashboard'
        : selectedRole === 'hr'
        ? '/hr/dashboard'
        : '/dashboard-preview');
    navigate(destination, { replace: true });
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-5xl items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Brand & Demo Role Selector */}
        <Card className="flex flex-col justify-between bg-navy-900 text-white border-navy-800 lg:col-span-5">
          <div className="space-y-4">
            <Badge
              variant="cyan"
              className="border-cyan-400/30 bg-cyan-500/15 text-cyan-300"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Frontend Demo Auth
            </Badge>

            <h1 className="text-2xl font-extrabold tracking-tight">
              Sign in to <span className="text-cyan-400">YOGYATA</span>
            </h1>
            <p className="text-xs leading-relaxed text-slate-300">
              Select a demonstration role below to test how YOGYATA adapts
              navigation and dashboards for each user type. This is a frontend-only
              demo (no real backend security yet).
            </p>

            <div className="space-y-2 pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Select Demo Role
              </p>
              <div className="space-y-1.5">
                {(Object.keys(ROLE_CONFIGS) as UserRole[]).map((roleKey) => {
                  const cfg = ROLE_CONFIGS[roleKey];
                  const active = roleKey === selectedRole;
                  return (
                    <button
                      key={roleKey}
                      type="button"
                      onClick={() => handleRoleSelect(roleKey)}
                      className={cn(
                        'flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-all cursor-pointer',
                        active
                          ? 'bg-violet-600 text-white shadow-sm'
                          : 'bg-navy-800/70 text-slate-300 hover:bg-navy-800 hover:text-white'
                      )}
                    >
                      <span>{cfg.label}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-cyan-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="mt-6 border-t border-navy-800 pt-4 text-[11px] text-slate-400">
            Selected Demo User: <strong className="text-white">{ROLE_CONFIGS[selectedRole].sampleUserName}</strong>
          </p>
        </Card>

        {/* Right: Login Form */}
        <Card className="flex flex-col justify-center lg:col-span-7">
          <div className="mb-6 space-y-1">
            <h2 className="text-xl font-bold text-navy-900">Account Sign In</h2>
            <p className="text-sm text-slate-500">
              Enter your credentials or use the pre-filled demo account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@yogyata.ai"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="h-4 w-4" />}
              required
            />

            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-navy-900"
              >
                Password
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-10 text-sm text-navy-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/25"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-2.5 flex items-center rounded-lg px-1.5 text-slate-400 hover:text-navy-900 cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-600"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => setForgotNotice((prev) => !prev)}
                className="font-semibold text-violet-600 hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            {forgotNotice && (
              <p className="rounded-xl border border-cyan-200 bg-cyan-50 px-3.5 py-2.5 text-xs text-cyan-900">
                Demo Mode: Password reset emails will be connected when FastAPI authentication is added. You can sign in using any password (4+ chars).
              </p>
            )}

            {error && (
              <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600">
                {error}
              </p>
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full">
              Sign In as {ROLE_CONFIGS[selectedRole].shortLabel}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            New to YOGYATA as a job seeker?{' '}
            <Link
              to="/register"
              className="font-semibold text-violet-600 hover:underline"
            >
              Create a Candidate Account
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
