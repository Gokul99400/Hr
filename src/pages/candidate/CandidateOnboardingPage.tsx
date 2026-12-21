import { useState } from 'react';
import { CheckCircle2, Circle, Info, Sparkles } from 'lucide-react';
import { Badge, Button, Card, StatusBadge } from '../../components/ui';
import { MOCK_ONBOARDING_TASKS } from '../../data/mockOnboarding';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { OnboardingTask } from '../../types/candidate';
import { cn } from '../../utils/cn';

/**
 * Candidate Interactive Onboarding Checklist Page (Stage 4).
 * Uses mock data only; does not collect or store sensitive documents or bank details.
 */
export function CandidateOnboardingPage() {
  const [tasks, setTasks] = useState<OnboardingTask[]>(MOCK_ONBOARDING_TASKS);
  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    MOCK_ONBOARDING_TASKS[0].id
  );

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  const selectedTask =
    tasks.find((t) => t.id === selectedTaskId) ?? tasks[0];

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <DashboardLayout
      title="Onboarding Progress"
      description="Track your pre-joining checklist and orientation steps. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'Candidate Portal', to: '/candidate/dashboard' },
        { label: 'Onboarding' },
      ]}
      activeRole="candidate"
    >
      {/* Safety Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50/70 px-4 py-3 text-xs text-cyan-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
        <p>
          <strong>Privacy Notice (Demo Mode):</strong> This onboarding checklist uses
          mock tasks only. Do not enter or upload real sensitive identity documents or
          bank account numbers.
        </p>
      </div>

      {/* Overall Progress Card */}
      <Card variant="glass" className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 flex-1">
            <Badge
              variant="cyan"
              className="border-cyan-400/30 bg-cyan-500/20 text-cyan-300"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Overall Onboarding Progress
            </Badge>
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-mono text-3xl font-extrabold text-cyan-400">
                {progressPercent}%
              </span>
              <span className="text-xs text-slate-200">
                {completedCount} Completed · {pendingCount} Pending
              </span>
            </div>
            <div className="h-2.5 w-full max-w-lg overflow-hidden rounded-full bg-navy-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Checklist + Details */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-0 overflow-hidden lg:col-span-7">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-bold text-navy-900">
              Onboarding Checklist ({tasks.length} Steps)
            </h2>
          </div>

          <div className="divide-y divide-slate-100">
            {tasks.map((task) => {
              const isSelected = task.id === selectedTask.id;
              return (
                <div
                  key={task.id}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={cn(
                    'flex items-center justify-between gap-3 px-6 py-4 transition-colors cursor-pointer',
                    isSelected ? 'bg-violet-50/60' : 'hover:bg-slate-50'
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleTask(task.id);
                      }}
                      aria-label={`Mark ${task.title} as ${
                        task.completed ? 'pending' : 'completed'
                      }`}
                      className="shrink-0 cursor-pointer"
                    >
                      {task.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-300 hover:text-violet-600" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          'truncate text-sm font-semibold',
                          task.completed
                            ? 'text-slate-500 line-through'
                            : 'text-navy-900'
                        )}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-slate-400">{task.category}</p>
                    </div>
                  </div>

                  <StatusBadge
                    status={task.completed ? 'completed' : 'pending'}
                    label={task.completed ? 'Completed' : 'Pending'}
                  />
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="space-y-4 lg:col-span-5 h-fit">
          <div className="flex items-center justify-between">
            <Badge variant="violet">{selectedTask.category}</Badge>
            <StatusBadge
              status={selectedTask.completed ? 'completed' : 'pending'}
              label={selectedTask.completed ? 'Completed' : 'Pending'}
            />
          </div>

          <h2 className="text-lg font-bold text-navy-900">{selectedTask.title}</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            {selectedTask.details}
          </p>

          <div className="border-t border-slate-100 pt-4">
            <Button
              variant={selectedTask.completed ? 'outline' : 'primary'}
              size="sm"
              className="w-full"
              onClick={() => toggleTask(selectedTask.id)}
            >
              {selectedTask.completed
                ? 'Mark as Pending (Demo)'
                : 'Mark Task Complete (Demo)'}
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
