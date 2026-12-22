/**
 * HR Admin Portal data layer, mock seed data, and async service helpers.
 *
 * Stage 1 uses in-memory mock data and simulated async helpers.
 * In Stage 2, replace `runBulkAtsCheck` and `askAiUniqueProject` with calls to
 * the FastAPI backend via `apiRequest` from `./api`:
 *   - POST /api/v1/admin/candidates/bulk-ats-check
 *   - POST /api/v1/admin/candidates/:candidateId/ai-project-qa
 */

export type JobStatus = 'active' | 'closed' | 'draft';

export type AtsStatus = 'not_checked' | 'shortlisted' | 'review' | 'rejected';

export type WorkMode = 'Remote' | 'Hybrid' | 'Onsite';

export interface JobPost {
  id: string;
  title: string;
  department: string;
  location: string;
  workMode: WorkMode;
  employmentType: string;
  description: string;
  keySkills: string[];
  status: JobStatus;
  createdAt: string;
  applicantCount: number;
}

export interface CreateJobPostInput {
  title: string;
  department: string;
  location: string;
  workMode: WorkMode;
  employmentType: string;
  description: string;
  keySkills: string[];
  status: JobStatus;
  applicantCount?: number;
}

export interface Subscriber {
  id: string;
  name: string;
  email: string;
  subscribedAt: string;
}

export interface EmailNotificationLog {
  id: string;
  jobId: string;
  jobTitle: string;
  recipientCount: number;
  sentAt: string;
  subject: string;
}

export interface CandidateRow {
  id: string;
  jobId: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  currentCompany: string;
  currentTitle: string;
  experienceYears: number;
  resumeUrl: string;
  uniqueProjectTitle: string;
  uniqueProjectSummary: string;
  atsStatus: AtsStatus;
  atsScore: number | null;
  atsSummary: string | null;
}

export interface BulkAtsResultItem {
  candidateId: string;
  atsStatus: AtsStatus;
  atsScore: number;
  atsSummary: string;
}

export interface AiAgentResponse {
  candidateId: string;
  question: string;
  answer: string;
  highlights: string[];
}

const SAMPLE_RESUME_URL =
  'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

const BULK_ATS_DELAY_MS = 650;
const AI_AGENT_DELAY_MS = 550;

export const INITIAL_JOBS: JobPost[] = [
  {
    id: 'job-fe-lead',
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    employmentType: 'Full-time',
    description:
      'Lead architecture and UI engineering for Yogyata candidate, recruiter, and HR admin workflows using React, TypeScript, and Tailwind CSS with strong accessibility and performance standards.',
    keySkills: ['React', 'TypeScript', 'Tailwind CSS', 'State Management', 'Accessibility', 'Vite'],
    status: 'active',
    createdAt: '2026-12-01T09:30:00.000Z',
    applicantCount: 4,
  },
  {
    id: 'job-ai-eng',
    title: 'Applied AI Engineer (NLP & ATS)',
    department: 'AI & Data',
    location: 'Hyderabad, India',
    workMode: 'Remote',
    employmentType: 'Full-time',
    description:
      'Design, evaluate, and ship LLM-assisted resume parsing, semantic matching, and explainable candidate ranking pipelines integrated with FastAPI services.',
    keySkills: ['Python', 'FastAPI', 'NLP', 'RAG', 'PostgreSQL', 'Evaluation'],
    status: 'active',
    createdAt: '2026-12-04T11:00:00.000Z',
    applicantCount: 3,
  },
  {
    id: 'job-prod-design',
    title: 'Lead Product Designer',
    department: 'Design',
    location: 'Pune, India',
    workMode: 'Hybrid',
    employmentType: 'Full-time',
    description:
      'Own end-to-end product design across hiring portals, design system governance, and usability research for enterprise recruiting teams.',
    keySkills: ['Figma', 'Design Systems', 'UX Research', 'Prototyping', 'Interaction Design'],
    status: 'active',
    createdAt: '2026-12-08T14:15:00.000Z',
    applicantCount: 2,
  },
  {
    id: 'job-be-platform',
    title: 'Backend Platform Engineer',
    department: 'Engineering',
    location: 'Chennai, India',
    workMode: 'Onsite',
    employmentType: 'Full-time',
    description:
      'Build resilient REST APIs, webhook workers, and notification queues powering multi-tenant HR operations and audit logging.',
    keySkills: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'CI/CD'],
    status: 'closed',
    createdAt: '2026-10-18T08:45:00.000Z',
    applicantCount: 2,
  },
  {
    id: 'job-talent-ops',
    title: 'HR Operations Specialist',
    department: 'People & Culture',
    location: 'Mumbai, India',
    workMode: 'Hybrid',
    employmentType: 'Full-time',
    description:
      'Coordinate candidate onboarding workflows, document verification SLAs, and cross-functional offer approvals.',
    keySkills: ['HRIS', 'Onboarding', 'Compliance', 'Stakeholder Management', 'Analytics'],
    status: 'closed',
    createdAt: '2026-11-02T10:20:00.000Z',
    applicantCount: 1,
  },
  {
    id: 'job-devops-sre',
    title: 'Site Reliability Engineer',
    department: 'Infrastructure',
    location: 'Bengaluru, India',
    workMode: 'Remote',
    employmentType: 'Full-time',
    description:
      'Establish observability dashboards, automated incident runbooks, and zero-downtime deployment pipelines across staging and production clusters.',
    keySkills: ['Kubernetes', 'Terraform', 'Prometheus', 'AWS', 'Linux', 'Python'],
    status: 'draft',
    createdAt: '2026-12-18T16:00:00.000Z',
    applicantCount: 0,
  },
];

export const INITIAL_SUBSCRIBERS: Subscriber[] = [
  {
    id: 'sub-01',
    name: 'Ananya Deshmukh',
    email: 'ananya.deshmukh@example.com',
    subscribedAt: '2026-10-12T07:15:00.000Z',
  },
  {
    id: 'sub-02',
    name: 'Rohan Kulkarni',
    email: 'rohan.kulkarni@example.com',
    subscribedAt: '2026-10-25T13:40:00.000Z',
  },
  {
    id: 'sub-03',
    name: 'Meera Nair',
    email: 'meera.nair@example.com',
    subscribedAt: '2026-11-03T09:05:00.000Z',
  },
  {
    id: 'sub-04',
    name: 'Karthik Subramanian',
    email: 'karthik.subramanian@example.com',
    subscribedAt: '2026-11-11T18:22:00.000Z',
  },
  {
    id: 'sub-05',
    name: 'Priya Menon',
    email: 'priya.menon@example.com',
    subscribedAt: '2026-11-19T12:10:00.000Z',
  },
  {
    id: 'sub-06',
    name: 'Siddharth Verma',
    email: 'siddharth.verma@example.com',
    subscribedAt: '2026-11-28T15:50:00.000Z',
  },
  {
    id: 'sub-07',
    name: 'Neha Chatterjee',
    email: 'neha.chatterjee@example.com',
    subscribedAt: '2026-12-06T08:30:00.000Z',
  },
  {
    id: 'sub-08',
    name: 'Arjun Reddy',
    email: 'arjun.reddy@example.com',
    subscribedAt: '2026-12-14T19:00:00.000Z',
  },
];

export const INITIAL_CANDIDATES: CandidateRow[] = [
  {
    id: 'cand-01',
    jobId: 'job-fe-lead',
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98450 11223',
    location: 'Bengaluru, India',
    currentCompany: 'FinStack Technologies',
    currentTitle: 'Staff Frontend Engineer',
    experienceYears: 7,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Accessible Multi-Brand Design System',
    uniqueProjectSummary:
      'Architected a WCAG 2.2 AA React + TypeScript component library used by 14 product squads, cutting duplicate UI code by 42% and improving Largest Contentful Paint by 28% through tree-shaken Tailwind tokens and virtualized data tables.',
    atsStatus: 'shortlisted',
    atsScore: 91,
    atsSummary:
      'Strong alignment on React, TypeScript, accessibility, and frontend architecture leadership with measurable performance outcomes.',
  },
  {
    id: 'cand-02',
    jobId: 'job-fe-lead',
    fullName: 'Divya Iyer',
    email: 'divya.iyer@example.com',
    phone: '+91 98801 44556',
    location: 'Chennai, India',
    currentCompany: 'CloudPulse Labs',
    currentTitle: 'Senior UI Engineer',
    experienceYears: 5,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Real-Time Collaborative Kanban Board',
    uniqueProjectSummary:
      'Built an optimistic-update workflow board in React 19 and WebSockets with offline conflict resolution, handling 12,000 concurrent board edits per minute with zero lost state transitions.',
    atsStatus: 'review',
    atsScore: 76,
    atsSummary:
      'Solid React and complex state management experience; limited documented exposure to formal WCAG accessibility audits.',
  },
  {
    id: 'cand-03',
    jobId: 'job-fe-lead',
    fullName: 'Vikramaditya Rao',
    email: 'vikram.rao@example.com',
    phone: '+91 97012 77889',
    location: 'Hyderabad, India',
    currentCompany: 'ShopKart Digital',
    currentTitle: 'Frontend Developer II',
    experienceYears: 4,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Zero-Runtime Bundle Analyzer CLI',
    uniqueProjectSummary:
      'Created an open-source Vite plugin that visualizes chunk regression budgets inside pull requests, helping engineering teams reduce initial JS payloads by 31% across five micro-frontends.',
    atsStatus: 'not_checked',
    atsScore: null,
    atsSummary: null,
  },
  {
    id: 'cand-04',
    jobId: 'job-fe-lead',
    fullName: 'Sneha Kapoor',
    email: 'sneha.kapoor@example.com',
    phone: '+91 98111 33445',
    location: 'Gurugram, India',
    currentCompany: 'BrightMedia Web',
    currentTitle: 'Web Developer',
    experienceYears: 2,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Marketing Campaign Landing Builder',
    uniqueProjectSummary:
      'Developed a drag-and-drop landing page composer for non-technical marketers using React and JSON schema templates, cutting campaign launch turnaround from 4 days to 6 hours.',
    atsStatus: 'rejected',
    atsScore: 49,
    atsSummary:
      'Good product velocity, but overall frontend architecture depth and years of experience fall below senior lead expectations.',
  },
  {
    id: 'cand-05',
    jobId: 'job-ai-eng',
    fullName: 'Ishaan Gupta',
    email: 'ishaan.gupta@example.com',
    phone: '+91 99002 66778',
    location: 'Hyderabad, India',
    currentCompany: 'VectorMind AI',
    currentTitle: 'Senior ML Engineer',
    experienceYears: 6,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Explainable Resume-to-JD RAG Engine',
    uniqueProjectSummary:
      'Designed a hybrid BM25 + dense embedding retrieval pipeline with FastAPI and pgvector that cites exact resume clauses per rubric item, reducing recruiter screening time by 54% while cutting hallucination rates under 2%.',
    atsStatus: 'shortlisted',
    atsScore: 94,
    atsSummary:
      'Direct domain match covering FastAPI, RAG evaluation, PostgreSQL vector search, and explainable ATS ranking.',
  },
  {
    id: 'cand-06',
    jobId: 'job-ai-eng',
    fullName: 'Tanvi Joshi',
    email: 'tanvi.joshi@example.com',
    phone: '+91 98223 55667',
    location: 'Pune, India',
    currentCompany: 'DataBridge Analytics',
    currentTitle: 'NLP Engineer',
    experienceYears: 4,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Multilingual Skill Taxonomy Extractor',
    uniqueProjectSummary:
      'Trained a lightweight transformer pipeline normalizing skills across English, Hindi, and Marathi resumes into a unified ontology of 8,400 competencies with 0.89 F1 on held-out recruiter labels.',
    atsStatus: 'not_checked',
    atsScore: null,
    atsSummary: null,
  },
  {
    id: 'cand-07',
    jobId: 'job-ai-eng',
    fullName: 'Nikhil Bansal',
    email: 'nikhil.bansal@example.com',
    phone: '+91 98765 22110',
    location: 'Noida, India',
    currentCompany: 'InsightOps Corp',
    currentTitle: 'Data Scientist',
    experienceYears: 3,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Bias Drift Monitor for Hiring Models',
    uniqueProjectSummary:
      'Implemented weekly statistical parity and disparate impact dashboards for automated screening cohorts using Python and Great Expectations, flagging score skews before quarterly audits.',
    atsStatus: 'review',
    atsScore: 73,
    atsSummary:
      'Strong Responsible AI and Python evaluation focus; production FastAPI service ownership needs verification.',
  },
  {
    id: 'cand-08',
    jobId: 'job-prod-design',
    fullName: 'Riya Malhotra',
    email: 'riya.malhotra@example.com',
    phone: '+91 98204 88990',
    location: 'Mumbai, India',
    currentCompany: 'CraftFlow Studio',
    currentTitle: 'Principal Product Designer',
    experienceYears: 8,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Enterprise ATS Accessibility Overhaul',
    uniqueProjectSummary:
      'Led 24 contextual inquiry sessions with hiring managers and redesigned bulk candidate review flows in Figma, introducing keyboard-first triage that increased reviewer throughput by 38%.',
    atsStatus: 'shortlisted',
    atsScore: 88,
    atsSummary:
      'Exceptional enterprise workflow design, UX research rigor, and measurable impact on recruiter efficiency.',
  },
  {
    id: 'cand-09',
    jobId: 'job-prod-design',
    fullName: 'Kabir Sengupta',
    email: 'kabir.sengupta@example.com',
    phone: '+91 98301 11998',
    location: 'Kolkata, India',
    currentCompany: 'PixelNest SaaS',
    currentTitle: 'Senior Product Designer',
    experienceYears: 5,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Tokenized Figma-to-Code Sync Workflow',
    uniqueProjectSummary:
      'Built a variable-driven Figma token architecture synced directly to CSS custom properties via GitHub Actions, eliminating manual handoff mismatches across 90+ reusable components.',
    atsStatus: 'not_checked',
    atsScore: null,
    atsSummary: null,
  },
  {
    id: 'cand-10',
    jobId: 'job-be-platform',
    fullName: 'Harshvardhan Patil',
    email: 'harsh.patil@example.com',
    phone: '+91 94440 66112',
    location: 'Chennai, India',
    currentCompany: 'ScaleGrid Systems',
    currentTitle: 'Senior Backend Engineer',
    experienceYears: 6,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Idempotent Multi-Channel Notification Hub',
    uniqueProjectSummary:
      'Engineered an event-driven FastAPI + Redis Streams notification service processing 2.5M email and webhook alerts daily with exponential backoff, dead-letter replay, and tenant-level rate limits.',
    atsStatus: 'shortlisted',
    atsScore: 89,
    atsSummary:
      'Proven FastAPI, Redis, and PostgreSQL reliability track record closely aligned with notification pipeline needs.',
  },
  {
    id: 'cand-11',
    jobId: 'job-be-platform',
    fullName: 'Sanya Mirza-Khan',
    email: 'sanya.khan@example.com',
    phone: '+91 98409 77221',
    location: 'Bengaluru, India',
    currentCompany: 'CoreLedger FinTech',
    currentTitle: 'Backend Engineer',
    experienceYears: 3,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Zero-Downtime Postgres Schema Migrator',
    uniqueProjectSummary:
      'Authored expand-and-contract migration tooling and automated shadow-read checks for high-write PostgreSQL tables, preventing lock contention across 180+ production releases.',
    atsStatus: 'review',
    atsScore: 71,
    atsSummary:
      'Strong database reliability practices; less experience designing external multi-tenant webhook APIs.',
  },
  {
    id: 'cand-12',
    jobId: 'job-talent-ops',
    fullName: 'Pooja Krishnan',
    email: 'pooja.krishnan@example.com',
    phone: '+91 98210 33881',
    location: 'Mumbai, India',
    currentCompany: 'PeopleFirst Consulting',
    currentTitle: 'Senior HR Operations Associate',
    experienceYears: 5,
    resumeUrl: SAMPLE_RESUME_URL,
    uniqueProjectTitle: 'Automated Day-1 Onboarding SLA Tracker',
    uniqueProjectSummary:
      'Replaced manual spreadsheet checklists with a structured onboarding audit workflow covering document verification, IT provisioning, and offer sign-offs, cutting offer-to-start delays by 36%.',
    atsStatus: 'not_checked',
    atsScore: null,
    atsSummary: null,
  },
];

export const INITIAL_EMAIL_LOGS: EmailNotificationLog[] = [
  {
    id: 'mail-001',
    jobId: 'job-fe-lead',
    jobTitle: 'Senior Frontend Engineer',
    recipientCount: INITIAL_SUBSCRIBERS.length,
    sentAt: '2026-12-01T09:32:00.000Z',
    subject: 'New Opening at Yogyata: Senior Frontend Engineer (Hybrid · Bengaluru)',
  },
  {
    id: 'mail-002',
    jobId: 'job-ai-eng',
    jobTitle: 'Applied AI Engineer (NLP & ATS)',
    recipientCount: INITIAL_SUBSCRIBERS.length,
    sentAt: '2026-12-04T11:03:00.000Z',
    subject: 'New Opening at Yogyata: Applied AI Engineer (NLP & ATS) (Remote)',
  },
];

function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function stableHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function extractKeywords(text: string): string[] {
  const stopWords = new Set([
    'and',
    'the',
    'for',
    'with',
    'that',
    'from',
    'have',
    'must',
    'should',
    'years',
    'year',
    'experience',
    'strong',
    'good',
    'skills',
    'role',
    'team',
    'into',
    'about',
    'their',
    'using',
    'work',
    'able',
  ]);

  return Array.from(
    new Set(
      text
        .toLowerCase()
        .split(/[^a-z0-9+#.]+/)
        .map((token) => token.trim())
        .filter((token) => token.length >= 3 && !stopWords.has(token)),
    ),
  );
}

function statusFromScore(score: number): AtsStatus {
  if (score >= 78) return 'shortlisted';
  if (score >= 58) return 'review';
  return 'rejected';
}

/**
 * Simulates a bulk AI/ATS screening run against custom HR criteria.
 * Deterministic for the same candidate IDs and criteria string.
 *
 * Stage 2 swap: replace body with `apiRequest<BulkAtsResultItem[]>('/admin/candidates/bulk-ats-check', ...)`.
 */
export async function runBulkAtsCheck(
  candidateIds: string[],
  criteria: string,
): Promise<BulkAtsResultItem[]> {
  await delay(BULK_ATS_DELAY_MS);

  const normalizedCriteria = criteria.trim();
  const criteriaTokens = extractKeywords(normalizedCriteria);
  const candidateMap = new Map(INITIAL_CANDIDATES.map((c) => [c.id, c]));
  const jobMap = new Map(INITIAL_JOBS.map((j) => [j.id, j]));

  return candidateIds.map((candidateId) => {
    const candidate = candidateMap.get(candidateId);
    const seed = stableHash(`${candidateId}::${normalizedCriteria.toLowerCase()}`);

    if (!candidate) {
      const score = 50 + (seed % 42);
      const atsStatus = statusFromScore(score);
      return {
        candidateId,
        atsStatus,
        atsScore: score,
        atsSummary:
          normalizedCriteria.length > 0
            ? `Evaluated against "${normalizedCriteria}". Automated heuristic score placed candidate in ${atsStatus.replace('_', ' ')} band.`
            : `Baseline ATS check completed. Placed candidate in ${atsStatus.replace('_', ' ')} band pending detailed rubric.`,
      };
    }

    const job = jobMap.get(candidate.jobId);
    const searchableProfile = [
      candidate.fullName,
      candidate.currentTitle,
      candidate.currentCompany,
      candidate.location,
      candidate.uniqueProjectTitle,
      candidate.uniqueProjectSummary,
      job?.title ?? '',
      job?.department ?? '',
      ...(job?.keySkills ?? []),
    ]
      .join(' ')
      .toLowerCase();

    const matchedTokens = criteriaTokens.filter((token) =>
      searchableProfile.includes(token),
    );
    const unmatchedTokens = criteriaTokens.filter(
      (token) => !searchableProfile.includes(token),
    );

    const matchRatio =
      criteriaTokens.length > 0 ? matchedTokens.length / criteriaTokens.length : 0.65;
    const experienceBonus = Math.min(candidate.experienceYears, 8) * 2.5;
    const baselineOffset = (seed % 11) - 5;
    const rawScore = 44 + matchRatio * 40 + experienceBonus + baselineOffset;
    const atsScore = Math.max(35, Math.min(97, Math.round(rawScore)));
    const atsStatus = statusFromScore(atsScore);

    const matchedLabel =
      matchedTokens.length > 0
        ? `Matched signals: ${matchedTokens.slice(0, 4).join(', ')}.`
        : `Relevant background via ${candidate.currentTitle} at ${candidate.currentCompany}.`;

    const gapLabel =
      unmatchedTokens.length > 0
        ? ` Verify depth on: ${unmatchedTokens.slice(0, 3).join(', ')}.`
        : ' Strong overall coverage across the requested criteria.';

    const verdict =
      atsStatus === 'shortlisted'
        ? 'Recommended to advance to hiring manager review.'
        : atsStatus === 'review'
          ? 'Worth manual screening to confirm role-specific depth.'
          : 'Lower fit against the specified criteria at this stage.';

    return {
      candidateId,
      atsStatus,
      atsScore,
      atsSummary: `${matchedLabel} ${verdict}${gapLabel}`,
    };
  });
}

/**
 * Simulates an AI assistant answering HR questions about a candidate's standout project.
 *
 * Stage 2 swap: replace body with `apiRequest<AiAgentResponse>(`/admin/candidates/${candidate.id}/ai-project-qa`, ...)`.
 */
export async function askAiUniqueProject(
  candidate: CandidateRow,
  question: string,
): Promise<AiAgentResponse> {
  await delay(AI_AGENT_DELAY_MS);

  const cleanQuestion =
    question.trim() || 'Summarize this candidate’s unique project and overall role fit.';
  const q = cleanQuestion.toLowerCase();

  const scoreContext =
    candidate.atsScore !== null
      ? `Current ATS score is ${candidate.atsScore}/100 (${candidate.atsStatus.replace('_', ' ')}).`
      : 'ATS screening has not been executed yet for this candidate.';

  if (/(scale|scalab|architec|system|perf|latency|reliability)/.test(q)) {
    return {
      candidateId: candidate.id,
      question: cleanQuestion,
      answer: `In "${candidate.uniqueProjectTitle}", ${candidate.fullName} demonstrates pragmatic systems thinking suited for a ${candidate.experienceYears}-year ${candidate.currentTitle}. ${candidate.uniqueProjectSummary} During an interview, probe how they handled failure modes, regression testing, and trade-offs as usage scaled.`,
      highlights: [
        `Project: ${candidate.uniqueProjectTitle}`,
        `${candidate.experienceYears} years experience (currently at ${candidate.currentCompany})`,
        'Suggested probe: Ask for latency/throughput bottlenecks and rollback strategy',
        scoreContext,
      ],
    };
  }

  if (/(impact|metric|outcome|result|business|roi|value)/.test(q)) {
    return {
      candidateId: candidate.id,
      question: cleanQuestion,
      answer: `"${candidate.uniqueProjectTitle}" shows clear, outcome-oriented execution rather than just feature delivery. ${candidate.uniqueProjectSummary} This signals that ${candidate.fullName} connects technical decisions directly to team velocity or user-facing KPIs.`,
      highlights: [
        'Ties engineering/design decisions to measurable outcomes',
        `Current title: ${candidate.currentTitle} at ${candidate.currentCompany}`,
        'Suggested probe: Ask which metric moved first vs. what required iteration',
        scoreContext,
      ],
    };
  }

  if (/(risk|gap|weak|concern|missing|flag|red flag)/.test(q)) {
    const gapNote = candidate.atsSummary
      ? `Existing ATS notes highlight: "${candidate.atsSummary}"`
      : 'No automated ATS gaps are recorded yet; running a bulk ATS check against your target rubric is recommended.';
    return {
      candidateId: candidate.id,
      question: cleanQuestion,
      answer: `While "${candidate.uniqueProjectTitle}" is a strong proof point, the primary areas to validate for ${candidate.fullName} are scope ownership (individual contribution vs. team effort), cross-functional stakeholder alignment, and long-term maintainability after launch. ${gapNote}`,
      highlights: [
        'Validate exact personal ownership within the project',
        'Confirm post-launch maintenance and monitoring habits',
        candidate.atsStatus === 'shortlisted'
          ? 'No major blocker flagged in current ATS status'
          : `Current status is "${candidate.atsStatus.replace('_', ' ')}" — confirm rubric gaps`,
        scoreContext,
      ],
    };
  }

  if (/(interview|question|ask|probe|screen)/.test(q)) {
    return {
      candidateId: candidate.id,
      question: cleanQuestion,
      answer: `To evaluate ${candidate.fullName} effectively on "${candidate.uniqueProjectTitle}", focus on three structured follow-ups: (1) What constraint shaped your initial design? (2) Which alternative approach did you reject and why? (3) If you rebuilt this at 10× scale today, what would change first?`,
      highlights: [
        'Q1: Explore key technical or UX constraint behind the project',
        'Q2: Test decision-making rigor and rejected trade-offs',
        'Q3: Assess architectural maturity and hindsight lessons',
        scoreContext,
      ],
    };
  }

  return {
    candidateId: candidate.id,
    question: cleanQuestion,
    answer: `${candidate.fullName} (${candidate.currentTitle} at ${candidate.currentCompany}, ${candidate.experienceYears} yrs exp, based in ${candidate.location}) stands out through "${candidate.uniqueProjectTitle}". ${candidate.uniqueProjectSummary} Overall, the project reflects hands-on problem solving that maps well to cross-functional product delivery.`,
    highlights: [
      `Standout project: ${candidate.uniqueProjectTitle}`,
      `Profile: ${candidate.experienceYears} yrs · ${candidate.location}`,
      `Current role: ${candidate.currentTitle} @ ${candidate.currentCompany}`,
      scoreContext,
    ],
  };
}
