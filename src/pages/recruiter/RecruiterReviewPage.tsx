import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Info, UserCheck } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmModal,
  StatusBadge,
  type StatusType,
} from '../../components/ui';
import { MOCK_RECRUITER_CANDIDATES } from '../../data/mockRecruiterCandidates';
import { DashboardLayout } from '../../layouts/DashboardLayout';

type ReviewAction =
  | 'Shortlist'
  | 'Request Additional Information'
  | 'Move to Assessment'
  | 'Hold for Review';

const actionToStatus: Record<ReviewAction, StatusType> = {
  Shortlist: 'shortlisted',
  'Request Additional Information': 'pending',
  'Move to Assessment': 'assessment',
  'Hold for Review': 'in_review',
};

/**
 * Recruiter Candidate Review & Human-Controlled Decision Page (Stage 5).
 * No automatic rejection; all decisions require human confirmation.
 */
export function RecruiterReviewPage() {
  const [searchParams] = useSearchParams();
  const initialId =
    searchParams.get('candidate') || MOCK_RECRUITER_CANDIDATES[0].id;

  const [selectedId, setSelectedId] = useState(initialId);
  const candidate =
    MOCK_RECRUITER_CANDIDATES.find((c) => c.id === selectedId) ??
    MOCK_RECRUITER_CANDIDATES[0];

  const [strengths, setStrengths] = useState(
    'Strong component architecture and clear TypeScript fundamentals.'
  );
  const [improvements, setImprovements] = useState(
    'Verify automated testing depth during technical interview.'
  );
  const [internalNotes, setInternalNotes] = useState(candidate.recruiterNotes);
  const [reviewStatus, setReviewStatus] = useState<StatusType>(candidate.status);
  const [pendingAction, setPendingAction] = useState<ReviewAction | null>(null);
  const [confirmationMsg, setConfirmationMsg] = useState<string | null>(null);

  const handleSelectCandidate = (id: string) => {
    setSelectedId(id);
    const found = MOCK_RECRUITER_CANDIDATES.find((c) => c.id === id);
    if (found) {
      setInternalNotes(found.recruiterNotes);
      setReviewStatus(found.status);
      setConfirmationMsg(null);
    }
  };

  const handleConfirmDecision = () => {
    if (!pendingAction) return;
    setReviewStatus(actionToStatus[pendingAction]);
    setConfirmationMsg(
      `Decision recorded locally: "${pendingAction}" for ${candidate.name}.`
    );
    setPendingAction(null);
  };

  return (
    <DashboardLayout
      title="Candidate Review & Decision"
      description="Evaluate candidate evidence and record human-controlled hiring decisions. (Frontend Demo)"
      breadcrumbs={[
        { label: 'Recruiter Portal', to: '/recruiter/dashboard' },
        { label: 'Reviews' },
      ]}
      activeRole="recruiter"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50/80 px-4 py-3 text-xs text-cyan-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
        <p>
          <strong>Human Decision Control:</strong> Every action below requires explicit
          human confirmation. Automatic AI rejection is disabled in YOGYATA.
        </p>
      </div>

      {confirmationMsg && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {confirmationMsg}
          </span>
          <button
            type="button"
            onClick={() => setConfirmationMsg(null)}
            className="font-semibold hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Candidate Selector & Summary */}
        <div className="space-y-4 lg:col-span-5">
          <Card className="space-y-3">
            <label
              htmlFor="review-candidate-select"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Select Candidate to Review
            </label>
            <select
              id="review-candidate-select"
              value={candidate.id}
              onChange={(e) => handleSelectCandidate(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
            >
              {MOCK_RECRUITER_CANDIDATES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} — {c.appliedJobTitle}
                </option>
              ))}
            </select>
          </Card>

          <Card className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-navy-900">{candidate.name}</h2>
                <p className="text-xs text-slate-500">{candidate.appliedJobTitle}</p>
              </div>
              <StatusBadge status={reviewStatus} />
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="cyan">{candidate.aiMatchScore}% AI Match (Sample)</Badge>
              <Badge variant="neutral">{candidate.experience}</Badge>
            </div>

            <div className="rounded-xl border border-slate-200 bg-surface-bg p-3.5 text-xs leading-relaxed text-slate-600">
              <p className="mb-1 font-bold text-navy-900">Resume Summary</p>
              <p>{candidate.resumeSnippet}</p>
            </div>
          </Card>
        </div>

        {/* Right: Recruiter Feedback Form & Actions */}
        <Card className="space-y-5 lg:col-span-7">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <UserCheck className="h-5 w-5 text-violet-600" />
            <h2 className="text-base font-bold text-navy-900">
              Recruiter Feedback &amp; Decision
            </h2>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-navy-900">
                Strengths
              </label>
              <textarea
                rows={2}
                value={strengths}
                onChange={(e) => setStrengths(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-navy-900">
                Areas for Improvement
              </label>
              <textarea
                rows={2}
                value={improvements}
                onChange={(e) => setImprovements(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-navy-900">
                Internal Notes
              </label>
              <textarea
                rows={2}
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Human-Controlled Actions
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setPendingAction('Shortlist')}
              >
                Shortlist
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setPendingAction('Move to Assessment')}
              >
                Move to Assessment
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPendingAction('Request Additional Information')}
              >
                Request Additional Info
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPendingAction('Hold for Review')}
              >
                Hold for Review
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <ConfirmModal
        isOpen={pendingAction !== null}
        title={`Confirm "${pendingAction}"?`}
        description={`You are recording the human decision "${pendingAction}" for ${candidate.name}. (Demo mode—saved locally only.)`}
        confirmLabel="Confirm Decision"
        onConfirm={handleConfirmDecision}
        onCancel={() => setPendingAction(null)}
      />
    </DashboardLayout>
  );
}
