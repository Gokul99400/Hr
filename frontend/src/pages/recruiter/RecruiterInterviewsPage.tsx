import { isInterviewUpcoming } from '../../utils/interviewDate';
import { useState, type FormEvent } from 'react';
import { CalendarClock, Edit3, Plus, Trash2, X } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmModal,
  Input,
  StatusBadge,
} from '../../components/ui';

import { DashboardLayout } from '../../layouts/DashboardLayout';
import type { InterviewRecord, InterviewType } from '../../types/recruiter';
import { useRecruiter } from '../../context/RecruiterContext';

/**
 * Recruiter Interview Management Page with Schedule, Edit, and Cancel flows (Stage 5).
 */
export function RecruiterInterviewsPage() {
  const { interviews, setInterviews } = useRecruiter();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null);

  const [candidateName, setCandidateName] = useState('');
  const [jobTitle, setJobTitle] = useState('Senior Frontend Engineer (React & TypeScript)');
  const [date, setDate] = useState('Dec 24, 2026');
  const [time, setTime] = useState('11:00 AM IST');
  const [type, setType] = useState<InterviewType>('Technical');
  const [notes, setNotes] = useState('');

  const upcoming = interviews.filter(isInterviewUpcoming);
  const completed = interviews.filter((i) => !isInterviewUpcoming(i));


  const openScheduleModal = () => {
    setEditingId(null);
    setCandidateName('');
    setJobTitle('Senior Frontend Engineer (React & TypeScript)');
    setDate('Dec 24, 2026');
    setTime('11:00 AM IST');
    setType('Technical');
    setNotes('');
    setModalOpen(true);
  };

  const openEditModal = (record: InterviewRecord) => {
    setEditingId(record.id);
    setCandidateName(record.candidateName);
    setJobTitle(record.jobTitle);
    setDate(record.date);
    setTime(record.time);
    setType(record.type);
    setNotes(record.notes);
    setModalOpen(true);
  };

  const handleSaveInterview = (e: FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim()) return;

    if (editingId) {
      setInterviews((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, candidateName, jobTitle, date, time, type, notes }
            : item
        )
      );
    } else {
      const next: InterviewRecord = {
        id: `int-${Date.now()}`,
        candidateName: candidateName.trim(),
        jobTitle,
        date,
        time,
        type,
        status: 'Upcoming',
        notes: notes.trim() || 'Scheduled via Recruiter Portal (Demo).',
      };
      setInterviews((prev) => [next, ...prev]);
    }
    setModalOpen(false);
  };

  const handleConfirmCancel = () => {
    if (!cancelTargetId) return;
    setInterviews((prev) =>
      prev.map((item) =>
        item.id === cancelTargetId ? { ...item, status: 'Cancelled' } : item
      )
    );
    setCancelTargetId(null);
  };

  return (
    <DashboardLayout
      title="Interview Management"
      description="Schedule, edit, and track candidate interviews. (Sample Demo Data)"
      breadcrumbs={[
        { label: 'Recruiter Portal', to: '/recruiter/dashboard' },
        { label: 'Interviews' },
      ]}
      activeRole="recruiter"
      actions={
        <Button
          variant="primary"
          size="sm"
          onClick={openScheduleModal}
          leftIcon={<Plus className="h-4 w-4" />}
        >
          Schedule Interview
        </Button>
      }
    >
      {/* Upcoming Interviews */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-navy-900">
          Upcoming Interviews ({upcoming.length})
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {upcoming.map((item) => (
            <Card key={item.id} hoverable className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    {item.candidateName}
                  </h3>
                  <p className="text-xs text-slate-500">{item.jobTitle}</p>
                </div>
                <Badge variant="cyan">{item.type}</Badge>
              </div>

              <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-violet-700">
                <CalendarClock className="h-4 w-4" />
                {item.date} · {item.time}
              </p>

              <p className="rounded-xl bg-surface-bg p-3 text-xs text-slate-600 border border-slate-100">
                {item.notes}
              </p>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEditModal(item)}
                  leftIcon={<Edit3 className="h-3.5 w-3.5" />}
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCancelTargetId(item.id)}
                  className="text-red-600 hover:bg-red-50"
                  leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                >
                  Cancel
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Completed / Cancelled Interviews */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-navy-900">
          Completed &amp; Past Interviews ({completed.length})
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {completed.map((item) => (
            <Card key={item.id} className="space-y-2.5 opacity-90">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    {item.candidateName}
                  </h3>
                  <p className="text-xs text-slate-500">{item.jobTitle}</p>
                </div>
                <StatusBadge
                  status={item.status === 'Completed' ? 'completed' : 'declined'}
                  label={item.status}
                />
              </div>
              <p className="font-mono text-xs text-slate-500">
                {item.date} · {item.time} · {item.type}
              </p>
              <p className="text-xs text-slate-600">{item.notes}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Schedule / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-900">
                {editingId ? 'Edit Interview (Demo)' : 'Schedule Interview (Demo)'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveInterview} className="space-y-4">
              <Input
                label="Candidate Name"
                placeholder="e.g., Aarav Sharma"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                required
              />
              <Input
                label="Job Role"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
                <Input
                  label="Time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-navy-900">
                  Interview Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as InterviewType)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
                >
                  <option value="Technical">Technical</option>
                  <option value="System Design">System Design</option>
                  <option value="Behavioral">Behavioral</option>
                  <option value="HR">HR</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-navy-900">
                  Interview Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Topics to cover..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  {editingId ? 'Save Changes' : 'Schedule'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={cancelTargetId !== null}
        tone="danger"
        title="Cancel Scheduled Interview?"
        description="This will mark the sample interview as Cancelled in this frontend preview."
        confirmLabel="Yes, Cancel Interview"
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelTargetId(null)}
      />
    </DashboardLayout>
  );
}
