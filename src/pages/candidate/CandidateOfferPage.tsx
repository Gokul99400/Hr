import { useState } from 'react';
import {
  Building2,
  Calendar,
  CheckCircle2,
  Gift,
  Info,
  MapPin,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmModal,
  StatusBadge,
} from '../../components/ui';
import { MOCK_OFFER } from '../../data/mockOnboarding';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { CandidateOffer } from '../../types/candidate';

/**
 * Candidate Offer Management Page (Stage 4).
 * Clearly labelled as a frontend demo; not legally binding.
 */
export function CandidateOfferPage() {
  const [offer, setOffer] = useState<CandidateOffer>(MOCK_OFFER);
  const [pendingAction, setPendingAction] = useState<
    'accepted' | 'declined' | null
  >(null);

  const handleConfirmDecision = () => {
    if (!pendingAction) return;
    setOffer((prev) => ({ ...prev, status: pendingAction }));
    setPendingAction(null);
  };

  return (
    <DashboardLayout
      title="Job Offers"
      description="Review your offer details and respond when ready."
      breadcrumbs={[
        { label: 'Candidate Portal', to: '/candidate/dashboard' },
        { label: 'Offers' },
      ]}
      activeRole="candidate"
    >
      {/* Frontend Demo Legal Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <p>
          <strong>Frontend Demo Notice:</strong> All compensation figures and offer
          terms shown here are sample data. Accepting or declining only updates this
          local preview and is <strong>not</strong> a legally binding agreement.
        </p>
      </div>

      <Card className="space-y-6">
        {/* Offer Header */}
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="violet">
                <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                Official Offer (Sample)
              </Badge>
              <StatusBadge
                status={
                  offer.status === 'accepted'
                    ? 'accepted'
                    : offer.status === 'declined'
                    ? 'declined'
                    : 'pending'
                }
                label={
                  offer.status === 'accepted'
                    ? 'Offer Accepted (Demo)'
                    : offer.status === 'declined'
                    ? 'Offer Declined (Demo)'
                    : 'Awaiting Your Response'
                }
              />
            </div>

            <h2 className="text-2xl font-bold text-navy-900">{offer.jobTitle}</h2>

            <div className="flex flex-wrap gap-4 text-xs text-slate-600">
              <span className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-violet-600" />
                {offer.company}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-cyan-600" />
                {offer.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-slate-500" />
                Offer Date: {offer.offerDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-emerald-600" />
                Joining Date: {offer.joiningDate}
              </span>
            </div>
          </div>

          {offer.status === 'pending' ? (
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPendingAction('declined')}
                className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
              >
                Decline Offer
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setPendingAction('accepted')}
              >
                Accept Offer
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setOffer(MOCK_OFFER)}
            >
              Reset Demo Offer
            </Button>
          )}
        </div>

        {/* Summary & Compensation */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h3 className="text-base font-bold text-navy-900">Offer Summary</h3>
            <p className="text-sm leading-relaxed text-slate-600">{offer.summary}</p>

            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Included Benefits (Sample)
              </h4>
              <ul className="space-y-2 text-sm text-slate-700">
                {offer.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-surface-bg p-5 lg:col-span-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy-900">
              Sample Compensation Details
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <span className="text-slate-600">Base Compensation</span>
                <span className="font-mono font-bold text-navy-900">
                  {offer.baseSalary}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <span className="text-slate-600">Bonus / Review</span>
                <span className="font-medium text-navy-900 text-right">
                  {offer.bonus}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Proposed Start Date</span>
                <span className="font-mono font-semibold text-violet-700">
                  {offer.joiningDate}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <ConfirmModal
        isOpen={pendingAction !== null}
        tone={pendingAction === 'declined' ? 'danger' : 'primary'}
        title={
          pendingAction === 'accepted'
            ? 'Accept Sample Offer?'
            : 'Decline Sample Offer?'
        }
        description={
          pendingAction === 'accepted'
            ? 'This will mark the sample offer as Accepted in this frontend preview (not legally binding).'
            : 'This will mark the sample offer as Declined in this frontend preview.'
        }
        confirmLabel={
          pendingAction === 'accepted' ? 'Yes, Accept Offer' : 'Yes, Decline Offer'
        }
        onConfirm={handleConfirmDecision}
        onCancel={() => setPendingAction(null)}
      />
    </DashboardLayout>
  );
}
