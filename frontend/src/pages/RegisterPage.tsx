import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  Sparkles,
  User,
} from 'lucide-react';
import { Badge, Button, Card, Input } from '../components/ui';
import { useAuth } from '../context/useAuth';

interface RegisterErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

/**
 * Simplified Candidate Registration Page focused on quick account creation.
 * Resume upload and profile details happen in the next step at /applicant/dashboard.
 */
export function RegisterPage() {
  const { registerCandidate } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [experienceLevel, setExperienceLevel] = useState('Entry Level (0–1 yrs)');
  const [errors, setErrors] = useState<RegisterErrors>({});

  const validate = (): boolean => {
    const next: RegisterErrors = {};

    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid phone number (at least 10 digits).';
    }
    if (password.length < 6) {
      next.password = 'Password must be at least 6 characters long.';
    }
    if (confirmPassword !== password) {
      next.confirmPassword = 'Passwords do not match.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    registerCandidate({ name: fullName, email });
    navigate('/applicant/dashboard', { replace: true });
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 text-center space-y-2">
        <Badge variant="violet">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Applicant / Candidate Onboarding
        </Badge>
        <h1 className="text-2xl font-extrabold tracking-tight text-midnight sm:text-3xl">
          Create Your YOGYATA Candidate Account
        </h1>
        <p className="mx-auto max-w-xl text-sm text-graphite">
          Create your account in seconds. On the next step, upload your resume to
          auto-fill your profile. (Frontend demo—data is stored locally in your browser only.)
        </p>
      </div>

      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Personal Details */}
          <div className="space-y-4">
            <h2 className="border-b border-[#EAE6E0] pb-2 text-base font-bold text-midnight">
              1. Personal Details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Full Name *"
                placeholder="Aarav Sharma"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                leftIcon={<User className="h-4 w-4" />}
                error={errors.fullName}
                required
              />
              <Input
                label="Email Address *"
                type="email"
                placeholder="aarav.sharma@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                leftIcon={<Mail className="h-4 w-4" />}
                error={errors.email}
                required
              />
              <Input
                label="Phone Number (Optional)"
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                leftIcon={<Phone className="h-4 w-4" />}
                error={errors.phone}
              />

              <div className="space-y-1.5">
                <label
                  htmlFor="exp-level"
                  className="block text-sm font-medium text-midnight"
                >
                  Experience Level
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <select
                    id="exp-level"
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-midnight focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/25"
                  >
                    <option value="Entry Level (0–1 yrs)">Entry Level (0–1 yrs)</option>
                    <option value="Mid Level (2–4 yrs)">Mid Level (2–4 yrs)</option>
                    <option value="Senior Level (5+ yrs)">Senior Level (5+ yrs)</option>
                    <option value="Lead / Principal (8+ yrs)">Lead / Principal (8+ yrs)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Account Security */}
          <div className="space-y-4">
            <h2 className="border-b border-[#EAE6E0] pb-2 text-base font-bold text-midnight">
              2. Account Security
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="reg-password"
                  className="block text-sm font-medium text-midnight"
                >
                  Password *
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-10 text-sm text-midnight placeholder:text-slate-400 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/25"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-2.5 flex items-center px-1.5 text-slate-400 hover:text-midnight cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs font-medium text-red-600">{errors.password}</p>
                )}
              </div>

              <Input
                label="Confirm Password *"
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) {
                    setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                  }
                }}
                leftIcon={<Lock className="h-4 w-4" />}
                error={errors.confirmPassword}
                required
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-[#EAE6E0] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-graphite">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-coral hover:underline">
                Sign In
              </Link>
            </p>
            <Button type="submit" variant="primary" size="lg">
              Create Candidate Account
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
