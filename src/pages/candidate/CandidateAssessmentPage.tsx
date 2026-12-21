import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmModal,
  StatusBadge,
} from '../../components/ui';
import { MOCK_ASSESSMENTS } from '../../data/mockAssessments';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { CandidateAssessment } from '../../types/candidate';
import { cn } from '../../utils/cn';

/**
 * Candidate Assessment Page with list view and interactive MCQ runner (Stage 4).
 */
export function CandidateAssessmentPage() {
  const [assessments, setAssessments] =
    useState<CandidateAssessment[]>(MOCK_ASSESSMENTS);
  const [activeAssessmentId, setActiveAssessmentId] = useState<string | null>(
    null
  );
  const [resultAssessmentId, setResultAssessmentId] = useState<string | null>(
    null
  );
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  const activeAssessment = assessments.find((a) => a.id === activeAssessmentId);
  const resultAssessment = assessments.find((a) => a.id === resultAssessmentId);

  const startAssessment = (id: string) => {
    setActiveAssessmentId(id);
    setResultAssessmentId(null);
    setCurrentQuestionIdx(0);
    setAnswers({});
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitAssessment = () => {
    if (!activeAssessment) return;
    const total = activeAssessment.questions.length || 1;
    const correct = activeAssessment.questions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const scorePercent = Math.round((correct / total) * 100);

    setAssessments((prev) =>
      prev.map((a) =>
        a.id === activeAssessment.id
          ? { ...a, status: 'completed', score: scorePercent }
          : a
      )
    );
    setConfirmSubmitOpen(false);
    setResultAssessmentId(activeAssessment.id);
    setActiveAssessmentId(null);
  };

  return (
    <DashboardLayout
      title="Assessments"
      description="Complete assigned evaluations and view your sample results. (Mock Questions Only)"
      breadcrumbs={[
        { label: 'Candidate Portal', to: '/candidate/dashboard' },
        { label: 'Assessments' },
      ]}
      activeRole="candidate"
    >
      {/* Active Assessment Runner */}
      {activeAssessment ? (
        <Card className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <Badge variant="violet">Sample Assessment Runner</Badge>
              <h2 className="mt-1.5 text-xl font-bold text-navy-900">
                {activeAssessment.title}
              </h2>
              <p className="text-xs text-slate-500">
                {activeAssessment.type} · Duration: {activeAssessment.duration}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveAssessmentId(null)}
            >
              Exit Runner
            </Button>
          </div>

          {/* Progress Bar + Question Navigator */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>
                Question {currentQuestionIdx + 1} of{' '}
                {activeAssessment.questions.length}
              </span>
              <span>
                Answered: {Object.keys(answers).length} /{' '}
                {activeAssessment.questions.length}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-200"
                style={{
                  width: `${
                    ((currentQuestionIdx + 1) /
                      activeAssessment.questions.length) *
                    100
                  }%`,
                }}
              />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {activeAssessment.questions.map((q, idx) => {
                const isCurrent = idx === currentQuestionIdx;
                const isAnswered = answers[q.id] !== undefined;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentQuestionIdx(idx)}
                    className={cn(
                      'h-8 w-8 rounded-lg font-mono text-xs font-semibold transition-colors cursor-pointer',
                      isCurrent
                        ? 'bg-violet-600 text-white'
                        : isAnswered
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Question */}
          {(() => {
            const q = activeAssessment.questions[currentQuestionIdx];
            return (
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-surface-bg p-5">
                <h3 className="text-base font-semibold text-navy-900">
                  {currentQuestionIdx + 1}. {q.question}
                </h3>
                <div className="space-y-2.5">
                  {q.options.map((opt, optIdx) => {
                    const checked = answers[q.id] === optIdx;
                    return (
                      <label
                        key={opt}
                        className={cn(
                          'flex items-center gap-3 rounded-xl border p-3.5 text-sm transition-colors cursor-pointer',
                          checked
                            ? 'border-violet-600 bg-violet-50/70 font-medium text-navy-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        )}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={checked}
                          onChange={() => handleSelectOption(q.id, optIdx)}
                          className="h-4 w-4 text-violet-600 focus:ring-violet-600"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <Button
              variant="outline"
              size="sm"
              disabled={currentQuestionIdx === 0}
              onClick={() => setCurrentQuestionIdx((i) => Math.max(0, i - 1))}
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Previous
            </Button>

            <div className="flex gap-2.5">
              {currentQuestionIdx < activeAssessment.questions.length - 1 ? (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() =>
                    setCurrentQuestionIdx((i) =>
                      Math.min(activeAssessment.questions.length - 1, i + 1)
                    )
                  }
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Next Question
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setConfirmSubmitOpen(true)}
                >
                  Submit Assessment
                </Button>
              )}
            </div>
          </div>
        </Card>
      ) : (
        <>
          {/* Sample Results Banner */}
          {resultAssessment && (
            <Card className="border-emerald-200 bg-emerald-50/70">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-8 w-8 text-emerald-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-navy-900">
                      {resultAssessment.title} — Sample Score:{' '}
                      <span className="font-mono text-emerald-700">
                        {resultAssessment.score}%
                      </span>
                    </p>
                    <p className="text-xs text-slate-600">
                      Automated sample evaluation complete. Final review is conducted by a human Technical Reviewer.
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setResultAssessmentId(null)}
                >
                  Close
                </Button>
              </div>
            </Card>
          )}

          {/* Assigned Assessments Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {assessments.map((assessment) => (
              <Card key={assessment.id} hoverable className="flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="violet">{assessment.type}</Badge>
                    <StatusBadge
                      status={
                        assessment.status === 'completed' ? 'completed' : 'pending'
                      }
                      label={
                        assessment.status === 'completed' ? 'Completed' : 'Pending'
                      }
                    />
                  </div>

                  <h2 className="text-lg font-bold text-navy-900">
                    {assessment.title}
                  </h2>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-cyan-600" />
                      Duration: {assessment.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <ClipboardCheck className="h-3.5 w-3.5 text-violet-600" />
                      Due: {assessment.dueDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  {assessment.status === 'completed' ? (
                    <>
                      <span className="font-mono text-sm font-bold text-emerald-700">
                        Score: {assessment.score}%
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setResultAssessmentId(assessment.id)}
                      >
                        View Results
                      </Button>
                    </>
                  ) : (
                    <>
                      <span className="text-xs text-slate-500">
                        {assessment.questions.length} Sample Questions
                      </span>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => startAssessment(assessment.id)}
                      >
                        Start Assessment
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={confirmSubmitOpen}
        title="Submit Sample Assessment?"
        description="Once submitted, your answers will be scored locally for this frontend demonstration."
        confirmLabel="Yes, Submit Assessment"
        onConfirm={handleSubmitAssessment}
        onCancel={() => setConfirmSubmitOpen(false)}
      />
    </DashboardLayout>
  );
}
