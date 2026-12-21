import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Eye, Gift, History, X } from 'lucide-react';
import { Badge, Button, Card, StatusBadge } from '../../components/ui';
import { MOCK_HR_SELECTED_CANDIDATES } from '../../data/mockHRData';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { HRSelectedCandidate } from '../../types/hr';

/**
 * HR Selected Candidate Management Page (Stage 6).
 */
export function HRSelectedCandidatesPage() {
  const [selectedCandidate, setSelectedCandidate] =
    useState<HRSelectedCandidate | null>(null);
  const [modalMode, setModalMode] = useState<'profile' | 'history' | null>(null);

  const openModal = (cand: HRSelectedCandidate, mode: 'profile' | 'history') => {
    setSelectedCandidate(cand);
    setModalMode(mode);
  };

  return (
    <DashboardLayout
      title="Selected Candidates"
      description="Review recruiter and technical reviewer recommendations before preparing job offers. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'HR & Onboarding', to: '/hr/dashboard' },
        { label: 'Selected Candidates' },
      ]}
      activeRole="hr"
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MOCK_HR_SELECTED_CANDIDATES.map((cand) => (
          <Card key={cand.id} hoverable className="flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-navy-900">{cand.name}</h2>
                  <p className="text-xs font-medium text-slate-500">{cand.jobRole}</p>
                </div>
                <StatusBadge
                  status={
                    cand.selectionStatus === 'Offer Accepted'
                      ? 'accepted'
                      : cand.selectionStatus === 'Offer Sent'
                      ? 'assessment'
                      : 'shortlisted'
                  }
                  label={cand.selectionStatus}
                />
              </div>

              <div className="space-y-2 rounded-xl border border-slate-200 bg-surface-bg p-3 text-xs">
                <p>
                  <strong className="text-navy-900">Recruiter:</strong>{' '}
                  <span className="text-slate-600">{cand.recruiterRecommendation}</span>
                </p>
                <p>
                  <strong className="text-navy-900">Technical Reviewer:</strong>{' '}
                  <span className="text-slate-600">{cand.reviewerRecommendation}</span>
                </p>
              </div>

              <p className="flex items-center gap-1.5 font-mono text-xs text-slate-600">
                <Calendar className="h-3.5 w-3.5 text-cyan-600" />
                Expected Joining: {cand.expectedJoiningDate}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => openModal(cand, 'profile')}
                leftIcon={<Eye className="h-3.5 w-3.5" />}
              >
                View Candidate
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => openModal(cand, 'history')}
                leftIcon={<History className="h-3.5 w-3.5" />}
              >
                History
              </Button>
              <Link to="/hr/offers" className="ml-auto">
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Gift className="h-3.5 w-3.5" />}
                >
                  Initiate Offer
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>

      {/* Candidate / History Modal */}
      {selectedCandidate && modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <Badge variant="violet">
                  {modalMode === 'profile' ? 'Candidate Summary' : 'Selection History'}
                </Badge>
                <h3 className="mt-2 text-lg font-bold text-navy-900">
                  {selectedCandidate.name}
                </h3>
                <p className="text-xs text-slate-500">{selectedCandidate.jobRole}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modalMode === 'profile' ? (
              <div className="space-y-2 text-sm text-slate-600">
                <p>
                  <strong>Recruiter Note:</strong>{' '}
                  {selectedCandidate.recruiterRecommendation}
                </p>
                <p>
                  <strong>Technical Reviewer:</strong>{' '}
                  {selectedCandidate.reviewerRecommendation}
                </p>
                <p>
                  <strong>Expected Joining:</strong>{' '}
                  {selectedCandidate.expectedJoiningDate}
                </p>
              </div>
            ) : (
              <p className="rounded-xl border border-slate-200 bg-surface-bg p-4 text-sm text-slate-700">
                {selectedCandidate.historySummary}
              </p>
            )}

            <div className="flex justify-end pt-2">
              <Button variant="primary" size="sm" onClick={() => setModalMode(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
