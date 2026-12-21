import { useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { Badge, Button, Card } from '../../components/ui';
import { MOCK_REVIEWER_INTERVIEWS } from '../../data/mockReviewerData';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type {
  ReviewerInterviewItem,
  ReviewerRecommendation,
} from '../../types/reviewer';

const recommendations: ReviewerRecommendation[] = [
  'Strongly Recommended',
  'Recommended',
  'Further Evaluation Required',
];

/**
 * Technical Interview Evaluation Page (Stage 6).
 */
export function TechnicalInterviewEvaluationPage() {
  const [interviews, setInterviews] = useState<ReviewerInterviewItem[]>(
    MOCK_REVIEWER_INTERVIEWS
  );
  const [selectedId, setSelectedId] = useState(MOCK_REVIEWER_INTERVIEWS[0].id);
  const [savedNotice, setSavedNotice] = useState(false);

  const active = interviews.find((i) => i.id === selectedId) ?? interviews[0];

  const updateField = <K extends keyof ReviewerInterviewItem>(
    field: K,
    value: ReviewerInterviewItem[K]
  ) => {
    setSavedNotice(false);
    setInterviews((prev) =>
      prev.map((item) =>
        item.id === active.id ? { ...item, [field]: value } : item
      )
    );
  };

  return (
    <DashboardLayout
      title="Technical Interview Evaluation"
      description="Record interview observations and technical recommendations for Recruiter & HR review. (Demo Only)"
      breadcrumbs={[
        { label: 'Technical Reviewer', to: '/reviewer/dashboard' },
        { label: 'Interview Evaluation' },
      ]}
      activeRole="reviewer"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50/80 px-4 py-3 text-xs text-cyan-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
        <p>
          Technical Reviewer recommendations inform the hiring team. Final hiring
          and offer decisions remain with the Recruiter and HR teams.
        </p>
      </div>

      {/* Candidate Tabs */}
      <div className="flex flex-wrap gap-2">
        {interviews.map((item) => (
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
            {item.candidateName}
          </button>
        ))}
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          Interview evaluation saved locally for {active.candidateName}.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Profile & Questions */}
        <Card className="space-y-4 lg:col-span-5">
          <div className="space-y-1 border-b border-slate-100 pb-3">
            <Badge variant="violet">{active.interviewType}</Badge>
            <h2 className="pt-1 text-lg font-bold text-navy-900">
              {active.candidateName}
            </h2>
            <p className="text-xs text-slate-500">{active.jobRole}</p>
            <p className="font-mono text-xs text-cyan-700">{active.interviewDate}</p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Profile Summary
            </h3>
            <p className="mt-1 text-sm text-slate-700">{active.profileSummary}</p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Technical Questions Covered
            </h3>
            <ul className="mt-2 space-y-2 text-xs text-slate-700">
              {active.technicalQuestions.map((q) => (
                <li
                  key={q}
                  className="rounded-xl border border-slate-200 bg-surface-bg p-3"
                >
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Right: Evaluation Form */}
        <Card className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-900">
              Observations &amp; Recommendation
            </h2>
            <Badge variant="cyan">
              Skills Score: {active.skillsScore}% (Sample)
            </Badge>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-navy-900">
              Reviewer Observations
            </label>
            <textarea
              rows={2}
              value={active.observations}
              onChange={(e) => updateField('observations', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-navy-900">
                Strengths
              </label>
              <textarea
                rows={2}
                value={active.strengths}
                onChange={(e) => updateField('strengths', e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-navy-900">
                Areas for Improvement
              </label>
              <textarea
                rows={2}
                value={active.improvements}
                onChange={(e) => updateField('improvements', e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-navy-900">
              Overall Feedback
            </label>
            <textarea
              rows={2}
              value={active.overallFeedback}
              onChange={(e) => updateField('overallFeedback', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div className="space-y-2 pt-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Technical Recommendation
            </label>
            <div className="flex flex-wrap gap-2">
              {recommendations.map((rec) => (
                <button
                  key={rec}
                  type="button"
                  onClick={() => updateField('recommendation', rec)}
                  className={
                    active.recommendation === rec
                      ? 'rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer'
                      : 'rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer'
                  }
                >
                  {rec}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <Button variant="primary" size="md" onClick={() => setSavedNotice(true)}>
              Save Interview Evaluation (Demo)
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
