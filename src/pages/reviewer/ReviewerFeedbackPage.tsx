import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  Button,
  Card,
  ConfirmModal,
  StatusBadge,
} from '../../components/ui';
import { MOCK_REVIEWER_FEEDBACK } from '../../data/mockReviewerData';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { ReviewerFeedbackRecord } from '../../types/reviewer';

/**
 * Reviewer Feedback Management & History Page (Stage 6).
 */
export function ReviewerFeedbackPage() {
  const [records, setRecords] = useState<ReviewerFeedbackRecord[]>(
    MOCK_REVIEWER_FEEDBACK
  );
  const [selectedId, setSelectedId] = useState(MOCK_REVIEWER_FEEDBACK[0].id);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const active = records.find((r) => r.id === selectedId) ?? records[0];

  const updateActive = (patch: Partial<ReviewerFeedbackRecord>) => {
    setStatusMessage(null);
    setRecords((prev) =>
      prev.map((r) => (r.id === active.id ? { ...r, ...patch } : r))
    );
  };

  const handleSaveDraft = () => {
    updateActive({ status: 'Draft', updatedAt: 'Just now' });
    setStatusMessage(`Draft saved locally for ${active.candidateName}.`);
  };

  const handleConfirmSubmit = () => {
    updateActive({ status: 'Submitted', updatedAt: 'Just now' });
    setConfirmOpen(false);
    setStatusMessage(`Review submitted locally for ${active.candidateName}.`);
  };

  return (
    <DashboardLayout
      title="Feedback History"
      description="Manage pending drafts and completed technical review submissions. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'Technical Reviewer', to: '/reviewer/dashboard' },
        { label: 'Feedback History' },
      ]}
      activeRole="reviewer"
    >
      {statusMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {statusMessage}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Assigned Candidates List */}
        <Card className="p-0 overflow-hidden lg:col-span-5">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-bold text-navy-900">
              Assigned Candidates
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {records.map((rec) => (
              <button
                key={rec.id}
                type="button"
                onClick={() => {
                  setSelectedId(rec.id);
                  setStatusMessage(null);
                }}
                className={
                  rec.id === active.id
                    ? 'flex w-full items-center justify-between gap-3 bg-violet-50/60 px-6 py-4 text-left cursor-pointer'
                    : 'flex w-full items-center justify-between gap-3 px-6 py-4 text-left hover:bg-slate-50 cursor-pointer'
                }
              >
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    {rec.candidateName}
                  </p>
                  <p className="text-xs text-slate-500">{rec.jobRole}</p>
                </div>
                <StatusBadge
                  status={
                    rec.status === 'Submitted'
                      ? 'completed'
                      : rec.status === 'Draft'
                      ? 'in_review'
                      : 'pending'
                  }
                  label={rec.status}
                />
              </button>
            ))}
          </div>
        </Card>

        {/* Right: Feedback Submission Form */}
        <Card className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-bold text-navy-900">
                {active.candidateName}
              </h2>
              <p className="text-xs text-slate-500">
                {active.jobRole} · Updated {active.updatedAt}
              </p>
            </div>
            <StatusBadge
              status={
                active.status === 'Submitted'
                  ? 'completed'
                  : active.status === 'Draft'
                  ? 'in_review'
                  : 'pending'
              }
              label={active.status}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-navy-900">
              Technical Rating (1–5)
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => updateActive({ rating: num })}
                  className={
                    active.rating >= num
                      ? 'h-9 w-9 rounded-lg bg-violet-600 font-mono text-xs font-bold text-white cursor-pointer'
                      : 'h-9 w-9 rounded-lg border border-slate-200 bg-white font-mono text-xs font-semibold text-slate-500 cursor-pointer'
                  }
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-navy-900">
              Reviewer Comments
            </label>
            <textarea
              rows={4}
              value={active.comments}
              onChange={(e) => updateActive({ comments: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-4">
            <Button variant="outline" size="sm" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setConfirmOpen(true)}
            >
              Submit Review
            </Button>
          </div>
        </Card>
      </div>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Submit Technical Review?"
        description={`Confirm submitting your technical rating (${active.rating}/5) and comments for ${active.candidateName}. (Demo Mode)`}
        confirmLabel="Yes, Submit Review"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setConfirmOpen(false)}
      />
    </DashboardLayout>
  );
}
