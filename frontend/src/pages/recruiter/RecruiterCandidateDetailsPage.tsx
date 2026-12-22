import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  StatusBadge,
} from '../../components/ui';
import { useRecruiter } from '../../context/RecruiterContext';
import { DashboardLayout } from '../../layouts/DashboardLayout';

/**
 * Detailed Recruiter Candidate Profile & Resume Preview Page (Stage 5).
 */
export function RecruiterCandidateDetailsPage() {
  const { candidates, setCandidates } = useRecruiter();
  const { id } = useParams<{ id: string }>();
  const candidate = candidates.find((c) => c.id === id);

  const [notes, setNotes] = useState(candidate?.recruiterNotes || '');
  const [notesSaved, setNotesSaved] = useState(false);

  if (!candidate) {
    return (
      <DashboardLayout
        title="Candidate Not Found"
        breadcrumbs={[
          { label: 'Recruiter Portal', to: '/recruiter/dashboard' },
          { label: 'Candidates', to: '/recruiter/candidates' },
        ]}
        activeRole="recruiter"
      >
        <EmptyState
          title="Candidate record not found"
          description="This sample candidate ID does not exist."
          actionLabel="Back to Candidates"
          onAction={() => {
            window.location.href = '/recruiter/candidates';
          }}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      title={candidate.name}
      description={`Applied for ${candidate.appliedJobTitle} · Applied ${candidate.appliedDate}`}
      breadcrumbs={[
        { label: 'Recruiter Portal', to: '/recruiter/dashboard' },
        { label: 'Candidates', to: '/recruiter/candidates' },
        { label: candidate.name },
      ]}
      activeRole="recruiter"
      actions={
        <>
          <Link to="/recruiter/candidates">
            <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back
            </Button>
          </Link>
          <Link to={`/recruiter/reviews?candidate=${candidate.id}`}>
            <Button variant="primary" size="sm" leftIcon={<UserCheck className="h-4 w-4" />}>
              Open Review &amp; Decision
            </Button>
          </Link>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-7">
          <Card className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-navy-900">
                Candidate Information
              </h2>
              <StatusBadge status={candidate.status} />
            </div>

            <div className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-violet-600" />
                <span>{candidate.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cyan-600" />
                <span>{candidate.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-slate-500" />
                <span>{candidate.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-slate-500" />
                <span>{candidate.education}</span>
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Skills ({candidate.experience} experience)
              </p>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill) => (
                  <Badge key={skill} variant="violet">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>

          {/* Resume Preview Placeholder */}
          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-navy-900">
                <FileText className="h-4 w-4 text-violet-600" />
                Resume Preview Placeholder
              </h2>
              <Badge variant="neutral">{candidate.resumeFileName}</Badge>
            </div>
            <div className="rounded-xl border border-slate-200 bg-surface-bg p-4 text-sm leading-relaxed text-slate-600">
              {candidate.resumeSnippet}
            </div>
          </Card>

          {/* Recruiter Notes */}
          <Card className="space-y-3">
            <h2 className="text-base font-bold text-navy-900">
              Recruiter Notes (Frontend Demo)
            </h2>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setNotesSaved(false);
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
            />
            <div className="flex items-center justify-between">
              {notesSaved ? (
                <span className="text-xs font-semibold text-emerald-600">
                  Notes saved locally for this preview.
                </span>
              ) : (
                <span className="text-xs text-slate-400">
                  Visible only to internal reviewers
                </span>
              )}
              <Button
  size="sm"
  variant="primary"
  className="active:scale-95"
  onClick={() => {
    if (!candidate) return;

    setCandidates((prev) =>
      prev.map((c) =>
        c.id === candidate.id
          ? { ...c, recruiterNotes: notes }
          : c
      )
    );

    setNotesSaved(true);
  }}
>
  Save Note
</Button>
            </div>
          </Card>
        </div>

        {/* Right Column: AI Summary & Timeline */}
        <div className="space-y-6 lg:col-span-5">
          <Card variant="glass" className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge
                variant="cyan"
                className="border-cyan-400/30 bg-cyan-500/20 text-cyan-300"
              >
                <Sparkles className="h-3 w-3" />
                Simulated AI Resume Summary
              </Badge>
              <span className="font-mono text-2xl font-extrabold text-cyan-400">
                {candidate.aiMatchScore}%
              </span>
            </div>

            <p className="text-xs leading-relaxed text-slate-200">
              {candidate.aiSummary}
            </p>

            <div className="space-y-2 border-t border-slate-700/70 pt-3 text-xs">
              <p className="font-semibold text-emerald-400">
                Matched: {candidate.matchedSkills.join(', ')}
              </p>
              <p className="font-semibold text-amber-300">
                Missing / To Verify: {candidate.missingSkills.join(', ')}
              </p>
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-base font-bold text-navy-900">
              Application Timeline
            </h2>
            <div className="space-y-3">
              {candidate.timeline.map((step) => (
                <div
                  key={step.step}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-bg px-4 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    {step.done ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-slate-300" />
                    )}
                    <span className="text-sm font-medium text-navy-900">
                      {step.step}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {step.date}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
