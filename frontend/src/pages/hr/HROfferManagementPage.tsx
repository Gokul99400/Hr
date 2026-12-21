import { useState } from 'react';
import { CheckCircle2, Eye, Info, Send } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmModal,
  Input,
  StatusBadge,
} from '../../components/ui';
import { MOCK_HR_OFFERS } from '../../data/mockHRData';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { HROfferRecord } from '../../types/hr';

/**
 * HR Offer Management Page (Stage 6).
 * Demo only—does not create legally binding offers or send real emails.
 */
export function HROfferManagementPage() {
  const [offers, setOffers] = useState<HROfferRecord[]>(MOCK_HR_OFFERS);
  const [selectedId, setSelectedId] = useState(MOCK_HR_OFFERS[1].id);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [confirmSendOpen, setConfirmSendOpen] = useState(false);
  const [sentNotice, setSentNotice] = useState<string | null>(null);

  const active = offers.find((o) => o.id === selectedId) ?? offers[0];

  const updateActive = (patch: Partial<HROfferRecord>) => {
    setSentNotice(null);
    setOffers((prev) =>
      prev.map((o) => (o.id === active.id ? { ...o, ...patch } : o))
    );
  };

  const handleConfirmSend = () => {
    updateActive({ status: 'Sent' });
    setConfirmSendOpen(false);
    setSentNotice(
      `Demo offer marked as "Sent" for ${active.candidateName}. (No real email sent.)`
    );
  };

  return (
    <DashboardLayout
      title="Offer Management"
      description="Prepare, preview, and track sample job offers. (Frontend Demo Only)"
      breadcrumbs={[
        { label: 'HR & Onboarding', to: '/hr/dashboard' },
        { label: 'Offer Management' },
      ]}
      activeRole="hr"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <p>
          <strong>Frontend Demo Notice:</strong> Offers prepared here use sample
          compensation figures, are not legally binding, and do not send real emails.
        </p>
      </div>

      {sentNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {sentNotice}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Offer List */}
        <Card className="p-0 overflow-hidden lg:col-span-5">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-bold text-navy-900">Offer Queue</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {offers.map((offer) => (
              <button
                key={offer.id}
                type="button"
                onClick={() => {
                  setSelectedId(offer.id);
                  setPreviewOpen(false);
                  setSentNotice(null);
                }}
                className={
                  offer.id === active.id
                    ? 'flex w-full items-center justify-between gap-3 bg-violet-50/60 px-6 py-4 text-left cursor-pointer'
                    : 'flex w-full items-center justify-between gap-3 px-6 py-4 text-left hover:bg-slate-50 cursor-pointer'
                }
              >
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    {offer.candidateName}
                  </p>
                  <p className="text-xs text-slate-500">{offer.jobTitle}</p>
                </div>
                <StatusBadge
                  status={
                    offer.status === 'Accepted'
                      ? 'accepted'
                      : offer.status === 'Sent'
                      ? 'assessment'
                      : offer.status === 'Declined'
                      ? 'declined'
                      : 'pending'
                  }
                  label={offer.status}
                />
              </button>
            ))}
          </div>
        </Card>

        {/* Right: Offer Preparation / Preview */}
        <Card className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-bold text-navy-900">
                {active.candidateName}
              </h2>
              <p className="text-xs text-slate-500">{active.candidateEmail}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPreviewOpen((p) => !p)}
              leftIcon={<Eye className="h-4 w-4" />}
            >
              {previewOpen ? 'Edit Offer' : 'Preview Offer'}
            </Button>
          </div>

          {previewOpen ? (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-surface-bg p-5">
              <Badge variant="cyan">Offer Letter Preview (Sample)</Badge>
              <h3 className="text-xl font-bold text-navy-900">{active.jobTitle}</h3>
              <p className="text-sm text-slate-600">{active.summary}</p>
              <div className="grid gap-3 border-t border-slate-200 pt-3 text-xs sm:grid-cols-2">
                <p>
                  <strong>Offer Date:</strong> {active.offerDate}
                </p>
                <p>
                  <strong>Joining Date:</strong> {active.joiningDate}
                </p>
                <p>
                  <strong>Compensation:</strong> {active.compensation}
                </p>
                <p>
                  <strong>Bonus:</strong> {active.bonus}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Job Title"
                value={active.jobTitle}
                onChange={(e) => updateActive({ jobTitle: e.target.value })}
              />
              <Input
                label="Offer Date"
                value={active.offerDate}
                onChange={(e) => updateActive({ offerDate: e.target.value })}
              />
              <Input
                label="Joining Date"
                value={active.joiningDate}
                onChange={(e) => updateActive({ joiningDate: e.target.value })}
              />
              <Input
                label="Compensation (Sample Data)"
                value={active.compensation}
                onChange={(e) => updateActive({ compensation: e.target.value })}
              />
              <div className="sm:col-span-2">
                <Input
                  label="Bonus / Perks (Sample Data)"
                  value={active.bonus}
                  onChange={(e) => updateActive({ bonus: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-sm font-medium text-navy-900">
                  Offer Summary
                </label>
                <textarea
                  rows={2}
                  value={active.summary}
                  onChange={(e) => updateActive({ summary: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2.5 border-t border-slate-100 pt-4">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setConfirmSendOpen(true)}
              leftIcon={<Send className="h-4 w-4" />}
            >
              Send Offer (Demo)
            </Button>
          </div>
        </Card>
      </div>

      <ConfirmModal
        isOpen={confirmSendOpen}
        title="Send Sample Offer?"
        description={`This will update the demo offer status to "Sent" for ${active.candidateName}. No real email will be dispatched.`}
        confirmLabel="Confirm Demo Send"
        onConfirm={handleConfirmSend}
        onCancel={() => setConfirmSendOpen(false)}
      />
    </DashboardLayout>
  );
}
