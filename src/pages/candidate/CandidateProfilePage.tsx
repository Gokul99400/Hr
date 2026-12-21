import { useState, type FormEvent } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Edit3,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { Badge, Button, Card, Input } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { MOCK_CANDIDATE_PROFILE } from '../../data/mockOnboarding';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { CandidateProfile } from '../../types/candidate';

interface ProfileErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  education?: string;
  skills?: string;
}

/**
 * Candidate Profile Page with frontend-only validated editing (Stage 4).
 */
export function CandidateProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<CandidateProfile>({
    ...MOCK_CANDIDATE_PROFILE,
    fullName: user?.name || MOCK_CANDIDATE_PROFILE.fullName,
    email: user?.email || MOCK_CANDIDATE_PROFILE.email,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<CandidateProfile>(profile);
  const [skillsInput, setSkillsInput] = useState(profile.skills.join(', '));
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [savedMessage, setSavedMessage] = useState(false);

  const startEditing = () => {
    setDraft(profile);
    setSkillsInput(profile.skills.join(', '));
    setErrors({});
    setSavedMessage(false);
    setIsEditing(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: ProfileErrors = {};

    if (draft.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name must be at least 2 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (draft.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid phone number (10+ digits).';
    }
    if (!draft.education.trim()) {
      nextErrors.education = 'Education cannot be empty.';
    }
    const parsedSkills = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parsedSkills.length === 0) {
      nextErrors.skills = 'Please list at least one skill.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setProfile({ ...draft, skills: parsedSkills });
    setIsEditing(false);
    setSavedMessage(true);
  };

  return (
    <DashboardLayout
      title="My Profile"
      description="Manage your personal information, skills, education, and resume summary. (Demo Only)"
      breadcrumbs={[
        { label: 'Candidate Portal', to: '/candidate/dashboard' },
        { label: 'My Profile' },
      ]}
      activeRole="candidate"
      actions={
        !isEditing ? (
          <Button
            variant="primary"
            size="sm"
            onClick={startEditing}
            leftIcon={<Edit3 className="h-4 w-4" />}
          >
            Edit Profile
          </Button>
        ) : undefined
      }
    >
      {savedMessage && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Profile updated locally for this frontend session.
          </span>
          <button
            type="button"
            onClick={() => setSavedMessage(false)}
            className="font-semibold hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {isEditing ? (
        <Card>
          <form onSubmit={handleSave} className="space-y-5" noValidate>
            <h2 className="text-lg font-bold text-navy-900">Edit Profile Details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Full Name"
                value={draft.fullName}
                onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                error={errors.fullName}
              />
              <Input
                label="Email Address"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                error={errors.email}
              />
              <Input
                label="Phone Number"
                value={draft.phone}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                error={errors.phone}
              />
              <Input
                label="Location"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
              />
              <Input
                label="Education"
                value={draft.education}
                onChange={(e) => setDraft({ ...draft, education: e.target.value })}
                error={errors.education}
              />
              <Input
                label="Experience Summary"
                value={draft.experience}
                onChange={(e) => setDraft({ ...draft, experience: e.target.value })}
              />
            </div>

            <Input
              label="Skills (comma-separated)"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              error={errors.skills}
            />

            <div className="flex justify-end gap-2.5 border-t border-slate-100 pt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save Changes
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Personal & Contact */}
          <Card className="space-y-4 lg:col-span-6">
            <h2 className="text-base font-bold text-navy-900">
              Personal &amp; Contact Information
            </h2>
            <div className="space-y-3 text-sm text-slate-700">
              <p className="flex items-center gap-2.5">
                <User className="h-4 w-4 text-violet-600" />
                <span className="font-semibold text-navy-900">{profile.fullName}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyan-600" />
                <span>{profile.email}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-slate-500" />
                <span>{profile.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-slate-500" />
                <span>{profile.location}</span>
              </p>
            </div>
          </Card>

          {/* Education & Experience */}
          <Card className="space-y-4 lg:col-span-6">
            <h2 className="text-base font-bold text-navy-900">
              Education &amp; Experience
            </h2>
            <div className="space-y-3 text-sm text-slate-700">
              <p className="flex items-start gap-2.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
                <span>{profile.education}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                <span>{profile.experience}</span>
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <Badge key={skill} variant="violet">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>

          {/* Resume Card */}
          <Card className="lg:col-span-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-cyan-400">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-navy-900">
                    {profile.resumeName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Sample Resume on File · Last updated {profile.resumeUpdatedAt}
                  </p>
                </div>
              </div>
              <Badge variant="success">Validated (Demo)</Badge>
            </div>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}
