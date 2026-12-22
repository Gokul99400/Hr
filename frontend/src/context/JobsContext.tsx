import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  INITIAL_CANDIDATES,
  INITIAL_EMAIL_LOGS,
  INITIAL_JOBS,
  INITIAL_SUBSCRIBERS,
  type BulkAtsResultItem,
  type CandidateRow,
  type CreateJobPostInput,
  type EmailNotificationLog,
  type JobPost,
  type JobStatus,
  type Subscriber,
} from '../services/admin';

export interface JobsContextValue {
  jobs: JobPost[];
  subscribers: Subscriber[];
  candidates: CandidateRow[];
  emailLogs: EmailNotificationLog[];
  createJobPost: (input: CreateJobPostInput) => EmailNotificationLog | null;
  updateJobStatus: (jobId: string, status: JobStatus) => void;
  removeJobPost: (jobId: string) => void;
  applyBulkAtsResults: (results: BulkAtsResultItem[]) => void;
}

const JobsContext = createContext<JobsContextValue | undefined>(undefined);

function createId(prefix: string): string {
  const randomSuffix = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${randomSuffix}`;
}

export function JobsProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<JobPost[]>(() => INITIAL_JOBS);
  const [subscribers] = useState<Subscriber[]>(() => INITIAL_SUBSCRIBERS);
  const [candidates, setCandidates] = useState<CandidateRow[]>(() => INITIAL_CANDIDATES);
  const [emailLogs, setEmailLogs] = useState<EmailNotificationLog[]>(() => INITIAL_EMAIL_LOGS);

  const createJobPost = useCallback(
    (input: CreateJobPostInput): EmailNotificationLog | null => {
      const newJob: JobPost = {
        id: createId('job'),
        title: input.title.trim(),
        department: input.department.trim(),
        location: input.location.trim(),
        workMode: input.workMode,
        employmentType: input.employmentType.trim(),
        description: input.description.trim(),
        keySkills: input.keySkills.map((skill) => skill.trim()).filter(Boolean),
        status: input.status,
        createdAt: new Date().toISOString(),
        applicantCount: input.applicantCount ?? 0,
      };

      setJobs((prev) => [newJob, ...prev]);

      if (newJob.status === 'active') {
        const logEntry: EmailNotificationLog = {
          id: createId('mail'),
          jobId: newJob.id,
          jobTitle: newJob.title,
          recipientCount: subscribers.length,
          sentAt: new Date().toISOString(),
          subject: `New Opening at Yogyata: ${newJob.title} (${newJob.workMode} · ${newJob.location})`,
        };
        setEmailLogs((prev) => [logEntry, ...prev]);
        return logEntry;
      }

      return null;
    },
    [subscribers.length],
  );

  const updateJobStatus = useCallback((jobId: string, status: JobStatus) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, status } : job)),
    );
  }, []);

  const removeJobPost = useCallback((jobId: string) => {
    setJobs((prev) => prev.filter((job) => job.id !== jobId));
    // Remove candidates mapped to the deleted job to prevent orphaned references.
    // Historical emailLogs are intentionally kept as an audit trail of sent alerts.
    setCandidates((prev) => prev.filter((candidate) => candidate.jobId !== jobId));
  }, []);

  const applyBulkAtsResults = useCallback((results: BulkAtsResultItem[]) => {
    if (results.length === 0) return;

    const resultsById = new Map<string, BulkAtsResultItem>(
      results.map((item) => [item.candidateId, item]),
    );

    setCandidates((prev) =>
      prev.map((candidate) => {
        const update = resultsById.get(candidate.id);
        if (!update) return candidate;
        return {
          ...candidate,
          atsStatus: update.atsStatus,
          atsScore: update.atsScore,
          atsSummary: update.atsSummary,
        };
      }),
    );
  }, []);

  const value = useMemo<JobsContextValue>(
    () => ({
      jobs,
      subscribers,
      candidates,
      emailLogs,
      createJobPost,
      updateJobStatus,
      removeJobPost,
      applyBulkAtsResults,
    }),
    [
      jobs,
      subscribers,
      candidates,
      emailLogs,
      createJobPost,
      updateJobStatus,
      removeJobPost,
      applyBulkAtsResults,
    ],
  );

  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>;
}

export function useJobs(): JobsContextValue {
  const ctx = useContext(JobsContext);
  if (!ctx) {
    throw new Error('useJobs must be used inside a JobsProvider');
  }
  return ctx;
}
