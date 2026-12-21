import { useState } from 'react';
import { CheckCircle2, ClipboardCheck } from 'lucide-react';
import { Badge, Button, Card, StatusBadge } from '../../components/ui';
import { MOCK_REVIEWER_ASSESSMENTS } from '../../data/mockReviewerData';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { ReviewerAssessmentItem } from '../../types/reviewer';

const criteriaLabels: Array<{
  key: keyof ReviewerAssessmentItem['ratings'];
  label: string;
}> = [
  { key: 'problemSolving', label: 'Problem-Solving' },
  { key: 'fundamentals', label: 'Programming Fundamentals' },
  { key: 'technicalKnowledge', label: 'Technical Knowledge' },
  { key: 'codeQuality', label: 'Code Quality' },
  { key: 'communication', label: 'Communication' },
];

/**
 * Technical Assessment Review Page with 5-category rubric ratings (Stage 6).
 */
export function TechnicalAssessmentReviewPage() {
  const [items, setItems] = useState<ReviewerAssessmentItem[]>(
    MOCK_REVIEWER_ASSESSMENTS
  );
  const [selectedId, setSelectedId] = useState(MOCK_REVIEWER_ASSESSMENTS[0].id);
  const [savedNotice, setSavedNotice] = useState(false);

  const active = items.find((i) => i.id === selectedId) ?? items[0];

  const updateRating = (
    key: keyof ReviewerAssessmentItem['ratings'],
    value: number
  ) => {
    setSavedNotice(false);
    setItems((prev) =>
      prev.map((item) =>
        item.id === active.id
          ? { ...item, ratings: { ...item.ratings, [key]: value } }
          : item
      )
    );
  };

  const updateFeedback = (text: string) => {
    setSavedNotice(false);
    setItems((prev) =>
      prev.map((item) =>
        item.id === active.id ? { ...item, reviewerFeedback: text } : item
      )
    );
  };

  const handleSaveEvaluation = () => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === active.id ? { ...item, status: 'Reviewed' } : item
      )
    );
    setSavedNotice(true);
  };

  return (
    <DashboardLayout
      title="Assigned Assessments"
      description="Inspect candidate assessment answers and score technical criteria. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'Technical Reviewer', to: '/reviewer/dashboard' },
        { label: 'Assigned Assessments' },
      ]}
      activeRole="reviewer"
    >
      {/* Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelectedId(item.id);
              setSavedNotice(false);
            }}
            className={
              item.id === active.id
                ? 'rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white cursor-pointer'
                : 'rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer'
            }
          >
            {item.candidateName} ({item.status})
          </button>
        ))}
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          Technical assessment evaluation saved locally for {active.candidateName}.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Candidate Details & Answers */}
        <Card className="space-y-5 lg:col-span-6">
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-navy-900">
                {active.candidateName}
              </h2>
              <p className="text-xs text-slate-500">{active.jobRole}</p>
              <p className="mt-1 text-xs font-medium text-violet-700">
                {active.assessmentTitle} · Submitted {active.submissionDate}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <StatusBadge
                status={active.status === 'Reviewed' ? 'completed' : 'pending'}
                label={active.status}
              />
              <Badge variant="cyan">
                {active.sampleScore}% Auto Score (Sample)
              </Badge>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <ClipboardCheck className="h-4 w-4 text-violet-600" />
              Candidate Answers
            </h3>
            {active.answers.map((ans) => (
              <div
                key={ans.question}
                className="rounded-xl border border-slate-200 bg-surface-bg p-4 space-y-2"
              >
                <p className="text-xs font-bold text-navy-900">{ans.question}</p>
                <p className="text-sm leading-relaxed text-slate-700">
                  {ans.candidateAnswer}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Right: 5-Category Rubric & Reviewer Feedback */}
        <Card className="space-y-5 lg:col-span-6">
          <h2 className="text-base font-bold text-navy-900">
            Technical Evaluation Criteria (1–5 Scale)
          </h2>

          <div className="space-y-4">
            {criteriaLabels.map(({ key, label }) => {
              const currentScore = active.ratings[key];
              return (
                <div key={key} className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-slate-700">
                    {label}
                  </span>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => updateRating(key, num)}
                        className={
                          currentScore >= num
                            ? 'h-8 w-8 rounded-lg bg-violet-600 font-mono text-xs font-bold text-white cursor-pointer'
                            : 'h-8 w-8 rounded-lg border border-slate-200 bg-white font-mono text-xs font-semibold text-slate-500 hover:bg-slate-50 cursor-pointer'
                        }
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-1.5 border-t border-slate-100 pt-4">
            <label className="block text-sm font-medium text-navy-900">
              Reviewer Feedback
            </label>
            <textarea
              rows={4}
              value={active.reviewerFeedback}
              onChange={(e) => updateFeedback(e.target.value)}
              placeholder="Summarize code quality, technical depth, and recommendations..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div className="flex justify-end">
            <Button variant="primary" size="md" onClick={handleSaveEvaluation}>
              Save Assessment Evaluation (Demo)
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
