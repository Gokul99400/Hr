import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Award,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { Badge, Button, Card } from '../../components/ui';
import { MOCK_RESUME_ANALYSIS } from '../../data/mockApplications';
import { DashboardLayout } from '../../layouts/DashboardLayout';

/**
 * Sample AI Resume Analysis Page (Stage 4).
 * Clearly labelled as demonstration data; no live AI backend connected.
 */
export function ResumeAnalysisPage() {
  const analysis = MOCK_RESUME_ANALYSIS;

  return (
    <DashboardLayout
      title="AI Resume Analysis"
      description="See how your resume aligns with role requirements and discover skills to highlight."
      breadcrumbs={[
        { label: 'Candidate Portal', to: '/candidate/dashboard' },
        { label: 'Resume Analysis' },
      ]}
      activeRole="candidate"
      actions={
        <Link to="/candidate/profile">
          <Button variant="outline" size="sm">
            Update Resume in Profile
          </Button>
        </Link>
      }
    >
      {/* Demo Disclaimer */}
      <Card variant="glass" className="p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <Badge
              variant="cyan"
              className="border-cyan-400/30 bg-cyan-500/20 text-cyan-300"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Sample AI-Generated Demo Data
            </Badge>
            <p className="text-sm text-slate-200">
              Target Role: <strong className="text-white">{analysis.targetRole}</strong>.
              This is a frontend preview using sample AI insights—no live AI service is connected yet.
            </p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <p className="text-xs text-slate-300">Overall Role Match</p>
            <p className="font-mono text-3xl font-extrabold text-cyan-400">
              {analysis.matchPercentage}%
            </p>
          </div>
        </div>
      </Card>

      {/* Score Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Job Description Match
            </span>
            <Award className="h-5 w-5 text-violet-600" aria-hidden="true" />
          </div>
          <p className="font-mono text-3xl font-bold text-navy-900">
            {analysis.matchPercentage}%
          </p>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500"
              style={{ width: `${analysis.matchPercentage}%` }}
            />
          </div>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Experience Relevance
            </span>
            <Briefcase className="h-5 w-5 text-cyan-600" aria-hidden="true" />
          </div>
          <p className="font-mono text-3xl font-bold text-navy-900">
            {analysis.experienceRelevance}%
          </p>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-cyan-500"
              style={{ width: `${analysis.experienceRelevance}%` }}
            />
          </div>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Education Relevance
            </span>
            <GraduationCap className="h-5 w-5 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="font-mono text-3xl font-bold text-navy-900">
            {analysis.educationRelevance}%
          </p>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{ width: `${analysis.educationRelevance}%` }}
            />
          </div>
        </Card>
      </div>

      {/* Summary & Skills Breakdown */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-4 lg:col-span-6">
          <h2 className="text-base font-bold text-navy-900">
            Resume Summary (Sample AI Output)
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{analysis.summary}</p>

          <div className="space-y-2 pt-2">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Matched Skills ({analysis.matchedSkills.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.matchedSkills.map((skill) => (
                <Badge key={skill} variant="success">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
              <AlertCircle className="h-4 w-4" />
              Missing or Recommended Skills ({analysis.missingSkills.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.missingSkills.map((skill) => (
                <Badge key={skill} variant="warning">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </Card>

        {/* Improvement Suggestions */}
        <Card className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-bold text-navy-900">
                Resume Improvement Suggestions
              </h2>
              <p className="text-xs text-slate-500">
                Actionable tips to strengthen your profile for human reviewers
              </p>
            </div>
          </div>

          <ul className="space-y-3">
            {analysis.suggestions.map((tip, index) => (
              <li
                key={tip}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-surface-bg p-3.5 text-sm text-slate-700"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 font-mono text-xs font-bold text-cyan-400">
                  {index + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}
