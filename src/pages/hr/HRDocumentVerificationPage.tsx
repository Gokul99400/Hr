import { useState } from 'react';
import { CheckCircle2, Clock, Eye, FileText, Info, RotateCcw, X } from 'lucide-react';
import { Badge, Button, Card, StatCard, StatusBadge } from '../../components/ui';
import { MOCK_HR_DOCUMENTS } from '../../data/mockHRData';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { HRDocumentItem } from '../../types/hr';

/**
 * HR Document Verification Dashboard (Stage 6).
 * Uses placeholder records only; does not store or process real identity documents.
 */
export function HRDocumentVerificationPage() {
  const [documents, setDocuments] = useState<HRDocumentItem[]>(MOCK_HR_DOCUMENTS);
  const [previewDoc, setPreviewDoc] = useState<HRDocumentItem | null>(null);

  const pendingCount = documents.filter(
    (d) => d.verificationStatus === 'Pending'
  ).length;
  const verifiedCount = documents.filter(
    (d) => d.verificationStatus === 'Verified'
  ).length;

  const updateStatus = (
    id: string,
    verificationStatus: HRDocumentItem['verificationStatus']
  ) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, verificationStatus } : doc
      )
    );
  };

  return (
    <DashboardLayout
      title="Document Verification"
      description="Review placeholder document submissions and update verification status. (Demo Only)"
      breadcrumbs={[
        { label: 'HR & Onboarding', to: '/hr/dashboard' },
        { label: 'Document Verification' },
      ]}
      activeRole="hr"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50/80 px-4 py-3 text-xs text-cyan-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
        <p>
          <strong>Frontend Demo Notice:</strong> Document rows below are sample
          placeholders. No real identity documents are stored or processed.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Placeholders"
          value={documents.length}
          icon={FileText}
          tone="navy"
        />
        <StatCard
          title="Pending Verification"
          value={pendingCount}
          icon={Clock}
          tone="violet"
        />
        <StatCard
          title="Verified (Demo)"
          value={verifiedCount}
          icon={CheckCircle2}
          tone="emerald"
        />
      </div>

      <div className="space-y-4">
        {documents.map((doc) => (
          <Card key={doc.id} className="p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-base font-bold text-navy-900">
                    {doc.candidateName}
                  </p>
                  <Badge variant="neutral">{doc.submissionStatus}</Badge>
                  <StatusBadge
                    status={
                      doc.verificationStatus === 'Verified'
                        ? 'completed'
                        : doc.verificationStatus === 'Resubmission Requested'
                        ? 'declined'
                        : 'pending'
                    }
                    label={doc.verificationStatus}
                  />
                </div>
                <p className="text-xs text-slate-600">{doc.category}</p>
                <p className="font-mono text-[11px] text-slate-400">
                  Placeholder File: {doc.placeholderName}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPreviewDoc(doc)}
                  leftIcon={<Eye className="h-3.5 w-3.5" />}
                >
                  View Placeholder
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => updateStatus(doc.id, 'Resubmission Requested')}
                  className="text-amber-700 hover:bg-amber-50"
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                >
                  Request Resubmission
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => updateStatus(doc.id, 'Verified')}
                  leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                >
                  Mark as Verified
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Placeholder Document Modal */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <Badge variant="cyan">Document Placeholder</Badge>
                <h3 className="mt-2 text-lg font-bold text-navy-900">
                  {previewDoc.placeholderName}
                </h3>
                <p className="text-xs text-slate-500">
                  {previewDoc.candidateName} · {previewDoc.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl border border-dashed border-slate-300 bg-surface-bg p-8 text-center text-xs text-slate-500">
              Preview placeholder only. Real identity documents are never stored in this frontend demo.
            </div>

            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={() => setPreviewDoc(null)}>
                Close Preview
              </Button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
