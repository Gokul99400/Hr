import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { Badge, Button, Card, StatusBadge } from '../../components/ui';
import { MOCK_RECRUITER_CANDIDATES } from '../../data/mockRecruiterCandidates';
import { MOCK_RECRUITER_JOBS } from '../../data/mockRecruiterJobs';
import { DashboardLayout } from '../../layouts/DashboardLayout';

/**
 * AI Resume Screening Dashboard (Stage 5).
 * Simulated demo data only—supports human decision-making and never auto-rejects.
 */
export function AIResumeScreeningPage() {
  const [selectedJobId, setSelectedJobId] = useState<string>('All');

  const candidates = useMemo(() => {
    const list =
      selectedJobId === 'All'
        ? MOCK_RECRUITER_CANDIDATES
        : MOCK_RECRUITER_CANDIDATES.filter(
            (c) => c.appliedJobId === selectedJobId
          );
    return [...list].sort((a, b) => b.aiMatchScore - a.aiMatchScore);
  }, [selectedJobId]);

  const topCandidate = candidates[0];
  const averageMatch = candidates.length
    ? Math.round(
        candidates.reduce((acc, c) => acc + c.aiMatchScore, 0) / candidates.length
      )
    : 0;

  return (
    <DashboardLayout
      title="AI Resume Screening"
      description="Compare candidate skill evidence against job requirements. (Simulated AI Demo Data)"
      breadcrumbs={[
        { label: 'Recruiter Portal', to: '/recruiter/dashboard' },
        { label: 'AI Screening' },
      ]}
      activeRole="recruiter"
    >
      {/* Important Human-in-the-Loop Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50/80 px-4 py-3 text-xs text-cyan-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
        <p>
          <strong>Decision-Support Only (Simulated Demo):</strong> AI matching scores
          help surface resume evidence quickly, but{' '}
          <strong>never automatically reject candidates</strong>. Recruiters must
          independently review profiles and make all final decisions.
        </p>
      </div>

      {/* Job Selector & Screening Summary */}
      <Card variant="glass" className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <Badge
              variant="cyan"
              className="border-cyan-400/30 bg-cyan-500/20 text-cyan-300"
            >
              <Sparkles className="h-3 w-3" />
              Screening Insights (Demo)
            </Badge>
            <p className="text-sm text-slate-200">
              Showing <strong className="text-white">{candidates.length}</strong>{' '}
              screened candidate(s) · Average Sample Match:{' '}
              <strong className="font-mono text-cyan-400">{averageMatch}%</strong>
            </p>
          </div>

          <div className="w-full sm:w-80">
            <label
              htmlFor="ai-job-select"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-300"
            >
              Select Job Description
            </label>
            <select
              id="ai-job-select"
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-600 bg-navy-800 px-3 text-xs text-white focus:border-cyan-400 focus:outline-none"
            >
              <option value="All">All Job Descriptions</option>
              {MOCK_RECRUITER_JOBS.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Highlighted Candidate Evidence Card */}
      {topCandidate && (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between">
              <div>
                <Badge variant="violet">Highest Sample Match</Badge>
                <h2 className="mt-1.5 text-lg font-bold text-navy-900">
                  {topCandidate.name}
                </h2>
                <p className="text-xs text-slate-500">
                  {topCandidate.appliedJobTitle}
                </p>
              </div>
              <span className="font-mono text-3xl font-extrabold text-violet-600">
                {topCandidate.aiMatchScore}%
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-600">
              {topCandidate.aiSummary}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3">
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Matched Skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {topCandidate.matchedSkills.map((s) => (
                    <Badge key={s} variant="success">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3">
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Missing / Verify
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {topCandidate.missingSkills.map((s) => (
                    <Badge key={s} variant="warning">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <Card className="space-y-4 lg:col-span-6">
            <h2 className="text-base font-bold text-navy-900">
              Relevance Breakdown (Sample)
            </h2>
            <div className="space-y-4">
              {[
                { label: 'Overall AI Match', val: topCandidate.aiMatchScore },
                {
                  label: 'Experience Relevance',
                  val: topCandidate.experienceRelevance,
                },
                {
                  label: 'Education Relevance',
                  val: topCandidate.educationRelevance,
                },
              ].map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700">{metric.label}</span>
                    <span className="font-mono text-navy-900">{metric.val}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500"
                      style={{ width: `${metric.val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <Link to={`/recruiter/reviews?candidate=${topCandidate.id}`}>
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<UserCheck className="h-4 w-4" />}
                >
                  Open Human Review
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      )}

      {/* Candidate Comparison Table */}
      <Card className="p-0 overflow-hidden">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-bold text-navy-900">
            Candidate Comparison Table (Sample AI Data)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-bg text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3 font-semibold">Candidate</th>
                <th className="px-6 py-3 font-semibold">AI Match</th>
                <th className="px-6 py-3 font-semibold">Exp. Relevance</th>
                <th className="px-6 py-3 font-semibold">Edu. Relevance</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold text-right">Human Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {candidates.map((cand) => (
                <tr key={cand.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-navy-900">{cand.name}</p>
                    <p className="text-xs text-slate-500">{cand.appliedJobTitle}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-navy-900">
                        {cand.aiMatchScore}%
                      </span>
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-violet-600"
                          style={{ width: `${cand.aiMatchScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-700">
                    {cand.experienceRelevance}%
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-700">
                    {cand.educationRelevance}%
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={cand.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link to={`/recruiter/reviews?candidate=${cand.id}`}>
                      <Button variant="outline" size="sm">
                        Review
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  );
}
