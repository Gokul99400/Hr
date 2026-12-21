import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  Clock,
  Info,
  MessageSquare,
} from 'lucide-react';
import { Badge, Button, Card, StatusBadge } from '../../components/ui';
import { MOCK_APPLICATIONS } from '../../data/mockApplications';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { StageState } from '../../types/candidate';
import { cn } from '../../utils/cn';

/**
 * Candidate Applications & 6-Stage Visual Progress Tracker (Stage 4).
 */
export function CandidateApplicationsPage() {
  const [selectedAppId, setSelectedAppId] = useState<string>(
    MOCK_APPLICATIONS[0].id
  );

  const selectedApp =
    MOCK_APPLICATIONS.find((a) => a.id === selectedAppId) ??
    MOCK_APPLICATIONS[0];

  const getStageIcon = (state: StageState) => {
    if (state === 'completed') {
      return <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />;
    }
    if (state === 'current') {
      return <Clock className="h-5 w-5 text-violet-600" aria-hidden="true" />;
    }
    return <Circle className="h-5 w-5 text-slate-300" aria-hidden="true" />;
  };

  return (
    <DashboardLayout
      title="My Applications"
      description="Track every step of your submitted applications from AI screening to final human decision."
      breadcrumbs={[
        { label: 'Candidate Portal', to: '/candidate/dashboard' },
        { label: 'My Applications' },
      ]}
      activeRole="candidate"
      actions={
        <Link to="/jobs">
          <Button variant="primary" size="sm">
            Find More Jobs
          </Button>
        </Link>
      }
    >
      {/* Human-in-the-loop Transparency Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50/70 px-4 py-3 text-xs text-cyan-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
        <p>
          <strong>Human-Controlled Hiring:</strong> AI resume analysis helps organize
          your skills for recruiters, but <strong>never makes the final hiring decision</strong>.
          Every stage is reviewed by human Recruiters and Technical Reviewers. (Sample Demo Data)
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Application Cards */}
        <div className="space-y-4 lg:col-span-5">
          {MOCK_APPLICATIONS.map((app) => {
            const isSelected = app.id === selectedApp.id;
            return (
              <Card
                key={app.id}
                hoverable
                className={cn(
                  'space-y-3 transition-all',
                  isSelected && 'ring-2 ring-violet-600 border-violet-300'
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-navy-900">
                      {app.jobTitle}
                    </h2>
                    <p className="text-xs font-medium text-slate-500">
                      {app.company} · Applied {app.appliedDate}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>

                <div className="rounded-xl bg-surface-bg p-3 text-xs text-slate-600 border border-slate-100">
                  <p className="mb-1 flex items-center gap-1.5 font-semibold text-navy-900">
                    <MessageSquare className="h-3.5 w-3.5 text-violet-600" />
                    Recruiter Feedback (Sample)
                  </p>
                  <p>{app.recruiterFeedback}</p>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <Link
                    to={`/jobs/${app.jobId}`}
                    className="text-xs font-semibold text-slate-500 hover:text-violet-600"
                  >
                    View Job Posting
                  </Link>
                  <Button
                    size="sm"
                    variant={isSelected ? 'primary' : 'outline'}
                    onClick={() => setSelectedAppId(app.id)}
                  >
                    {isSelected ? 'Viewing Progress' : 'View Details'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Right: 6-Stage Progress Tracker */}
        <div className="lg:col-span-7">
          <Card className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <Badge variant="violet">Live Progress Tracker (Demo)</Badge>
                <h2 className="mt-2 text-lg font-bold text-navy-900">
                  {selectedApp.jobTitle}
                </h2>
                <p className="text-xs text-slate-500">
                  {selectedApp.company} · Applied on {selectedApp.appliedDate}
                </p>
              </div>
              <StatusBadge status={selectedApp.status} />
            </div>

            <div className="space-y-3">
              {selectedApp.stages.map((stage, index) => (
                <div
                  key={stage.id}
                  className={cn(
                    'flex items-center justify-between gap-4 rounded-xl border p-4 transition-colors',
                    stage.state === 'completed' &&
                      'border-emerald-200 bg-emerald-50/40',
                    stage.state === 'current' &&
                      'border-violet-300 bg-violet-50/60 shadow-xs',
                    stage.state === 'pending' &&
                      'border-slate-200 bg-surface-bg opacity-80'
                  )}
                >
                  <div className="flex items-center gap-3.5">
                    {getStageIcon(stage.state)}
                    <div>
                      <p className="text-sm font-semibold text-navy-900">
                        {index + 1}. {stage.label}
                      </p>
                      <p className="text-xs text-slate-500">
                        {stage.state === 'completed' && 'Stage completed'}
                        {stage.state === 'current' && 'Currently in progress'}
                        {stage.state === 'pending' && 'Upcoming stage'}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    {stage.updatedAt && (
                      <span className="font-mono text-xs font-medium text-slate-600">
                        {stage.updatedAt}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-end gap-2.5 border-t border-slate-100 pt-4">
              <Link to="/candidate/resume-analysis">
                <Button variant="outline" size="sm">
                  View AI Resume Analysis
                </Button>
              </Link>
              <Link to="/candidate/assessments">
                <Button variant="primary" size="sm">
                  Go to Assessments
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
