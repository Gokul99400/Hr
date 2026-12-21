/**
 * Sample analytics data for Stage 5 Recruiter Analytics (demo only).
 */
export const MOCK_RECRUITER_ANALYTICS = {
  applicationsOverTime: [
    { month: 'Jul', count: 62 },
    { month: 'Aug', count: 84 },
    { month: 'Sep', count: 95 },
    { month: 'Oct', count: 118 },
    { month: 'Nov', count: 134 },
    { month: 'Dec', count: 199 },
  ],
  pipelineStages: [
    { label: 'Applications Received', count: 199, percent: 100 },
    { label: 'AI Screened (Evidence Ready)', count: 162, percent: 81 },
    { label: 'Recruiter Shortlisted', count: 74, percent: 37 },
    { label: 'Assessment Completed', count: 49, percent: 25 },
    { label: 'Technical Review', count: 28, percent: 14 },
    { label: 'Selected for Offer', count: 11, percent: 6 },
  ],
  jobWiseApplications: [
    { job: 'Frontend Engineering Intern', count: 64 },
    { job: 'Senior Frontend Engineer', count: 48 },
    { job: 'Backend Engineer (FastAPI)', count: 39 },
    { job: 'Product Designer', count: 27 },
    { job: 'AI / NLP Data Scientist', count: 21 },
  ],
  statusDistribution: [
    { label: 'Pending Review', count: 68, colorClass: 'bg-amber-500' },
    { label: 'In Review / Assessment', count: 79, colorClass: 'bg-violet-600' },
    { label: 'Shortlisted', count: 41, colorClass: 'bg-cyan-500' },
    { label: 'Selected / Offer', count: 11, colorClass: 'bg-emerald-500' },
  ],
  assessmentCompletionRate: 78,
  hiringTargetProgress: 73,
};
