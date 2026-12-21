import { useState } from 'react';
import { CheckCircle2, Circle, Info } from 'lucide-react';
import { Badge, Card, StatusBadge } from '../../components/ui';
import { MOCK_HR_ONBOARDING } from '../../data/mockHRData';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { HROnboardingEmployee } from '../../types/hr';

const checklistLabels: Array<{
  key: keyof HROnboardingEmployee['checklist'];
  label: string;
}> = [
  { key: 'personalInfo', label: 'Personal information checklist' },
  { key: 'educationVerification', label: 'Education verification checklist' },
  { key: 'identityVerification', label: 'Identity verification status' },
  { key: 'policyAcknowledgement', label: 'Company policy acknowledgement' },
  { key: 'emergencyContact', label: 'Emergency contact checklist' },
  { key: 'orientationSchedule', label: 'Orientation schedule' },
];

/**
 * HR Employee Onboarding Management Page (Stage 6).
 * Uses mock data only; does not collect sensitive documents or banking info.
 */
export function HROnboardingManagementPage() {
  const [employees, setEmployees] =
    useState<HROnboardingEmployee[]>(MOCK_HR_ONBOARDING);
  const [selectedId, setSelectedId] = useState(MOCK_HR_ONBOARDING[0].id);

  const active = employees.find((e) => e.id === selectedId) ?? employees[0];

  const getCounts = (emp: HROnboardingEmployee) => {
    const values = Object.values(emp.checklist);
    const completed = values.filter(Boolean).length;
    const total = values.length;
    return {
      completed,
      pending: total - completed,
      percent: Math.round((completed / total) * 100),
    };
  };

  const toggleChecklistItem = (
    key: keyof HROnboardingEmployee['checklist']
  ) => {
    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== active.id) return emp;
        const nextChecklist = { ...emp.checklist, [key]: !emp.checklist[key] };
        const allDone = Object.values(nextChecklist).every(Boolean);
        return {
          ...emp,
          checklist: nextChecklist,
          status: allDone ? 'Completed' : 'In Progress',
        };
      })
    );
  };

  const activeCounts = getCounts(active);

  return (
    <DashboardLayout
      title="Onboarding Management"
      description="Monitor new hire onboarding progress and manage verification checklists. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'HR & Onboarding', to: '/hr/dashboard' },
        { label: 'Onboarding' },
      ]}
      activeRole="hr"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50/80 px-4 py-3 text-xs text-cyan-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
        <p>
          <strong>Privacy Notice (Demo Mode):</strong> Onboarding checklists use
          placeholder status toggles only. Do not collect real sensitive documents
          or banking details.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Selected Employee List */}
        <Card className="p-0 overflow-hidden lg:col-span-5">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-bold text-navy-900">
              New Hires ({employees.length})
            </h2>
          </div>

          <div className="divide-y divide-slate-100">
            {employees.map((emp) => {
              const counts = getCounts(emp);
              return (
                <button
                  key={emp.id}
                  type="button"
                  onClick={() => setSelectedId(emp.id)}
                  className={
                    emp.id === active.id
                      ? 'w-full space-y-2 bg-violet-50/60 px-6 py-4 text-left cursor-pointer'
                      : 'w-full space-y-2 px-6 py-4 text-left hover:bg-slate-50 cursor-pointer'
                  }
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-navy-900">
                        {emp.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {emp.jobRole} · Joining {emp.joiningDate}
                      </p>
                    </div>
                    <StatusBadge
                      status={emp.status === 'Completed' ? 'completed' : 'in_review'}
                      label={emp.status}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-violet-600"
                        style={{ width: `${counts.percent}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-semibold text-navy-900">
                      {counts.percent}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Right: Employee Onboarding Detail View */}
        <Card className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <Badge variant="violet">Onboarding Detail View</Badge>
              <h2 className="mt-1.5 text-lg font-bold text-navy-900">
                {active.name}
              </h2>
              <p className="text-xs text-slate-500">
                {active.jobRole} · Joining {active.joiningDate}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-2xl font-bold text-violet-600">
                {activeCounts.percent}%
              </p>
              <p className="text-xs text-slate-500">
                {activeCounts.completed} Completed · {activeCounts.pending} Pending
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {checklistLabels.map(({ key, label }) => {
              const done = active.checklist[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleChecklistItem(key)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-surface-bg px-4 py-3 text-left transition-colors hover:border-violet-300 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-300 shrink-0" />
                    )}
                    <span className="text-sm font-medium text-navy-900">
                      {label}
                    </span>
                  </div>
                  <StatusBadge
                    status={done ? 'completed' : 'pending'}
                    label={done ? 'Completed' : 'Pending'}
                  />
                </button>
              );
            })}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
