import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  GraduationCap,
  LoaderCircle,
  MapPin,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import { EmptyState, Input } from '../components/ui';
import { MOCK_JOBS } from '../data/mockJobs';
import {
  parseResumeMock,
  type CandidateProfileForm,
  type CandidateProfileTextField,
} from '../services/candidate';

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_EXTENSIONS = ['.pdf', '.docx'];
const ACCEPTED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

type ApplicationFieldKey = Extract<
  CandidateProfileTextField,
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'phone'
  | 'linkedinUrl'
  | 'currentLocation'
>;

type ApplicationForm = Pick<
  CandidateProfileForm,
  ApplicationFieldKey | 'privacyAccepted'
>;

interface ApplicationField {
  key: ApplicationFieldKey;
  label: string;
  type: 'text' | 'email' | 'tel' | 'url';
  placeholder: string;
  autoComplete: string;
  required?: boolean;
  fullWidth?: boolean;
}

const INITIAL_FORM: ApplicationForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  linkedinUrl: '',
  currentLocation: '',
  privacyAccepted: false,
};

const APPLICATION_FIELDS: ApplicationField[] = [
  {
    key: 'firstName',
    label: 'First Name',
    type: 'text',
    placeholder: 'e.g., Aarav',
    autoComplete: 'given-name',
    required: true,
  },
  {
    key: 'lastName',
    label: 'Last Name',
    type: 'text',
    placeholder: 'e.g., Sharma',
    autoComplete: 'family-name',
    required: true,
  },
  {
    key: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'you@example.com',
    autoComplete: 'email',
    required: true,
  },
  {
    key: 'phone',
    label: 'Phone Number',
    type: 'tel',
    placeholder: '+91 98765 43210',
    autoComplete: 'tel',
  },
  {
    key: 'linkedinUrl',
    label: 'LinkedIn URL',
    type: 'url',
    placeholder: 'https://www.linkedin.com/in/your-profile',
    autoComplete: 'url',
    fullWidth: true,
  },
  {
    key: 'currentLocation',
    label: 'Current Location',
    type: 'text',
    placeholder: 'City, Country',
    autoComplete: 'address-level2',
    fullWidth: true,
  },
];

type AutoFilledFields = Partial<Record<ApplicationFieldKey, boolean>>;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validateResumeFile(file: File): string | null {
  const lowerName = file.name.toLowerCase();
  const hasValidExtension = ACCEPTED_EXTENSIONS.some((extension) =>
    lowerName.endsWith(extension)
  );
  const hasValidMime =
    file.type === '' || ACCEPTED_MIME_TYPES.includes(file.type);

  if (!hasValidExtension || !hasValidMime) {
    return 'Please choose a PDF or DOCX file.';
  }

  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return `This file is ${formatFileSize(file.size)}. The maximum size is 5 MB.`;
  }

  return null;
}

function groupSkills(skills: string[]) {
  const groups = [
    { label: 'Core', skills: [] as string[] },
    { label: 'Architecture', skills: [] as string[] },
    { label: 'Tools', skills: [] as string[] },
  ];

  for (const skill of skills) {
    if (/\b(apis?|architecture|microservices?|system design|database|scalability)\b/i.test(skill)) {
      groups[1].skills.push(skill);
    } else if (/\b(tailwind|router|docker|figma|git|pydantic|scikit|prototyp|metrics)\b/i.test(skill)) {
      groups[2].skills.push(skill);
    } else {
      groups[0].skills.push(skill);
    }
  }

  return groups.filter((group) => group.skills.length > 0);
}

export function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const job = MOCK_JOBS.find((item) => item.id === id);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<ApplicationForm>(INITIAL_FORM);
  const [autoFilled, setAutoFilled] = useState<AutoFilledFields>({});
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!job) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <EmptyState
          title="Job Posting Not Found"
          description="This job posting may have been removed or the URL is incorrect."
          actionLabel="Back to Openings"
          onAction={() => {
            window.location.href = '/jobs';
          }}
        />
      </div>
    );
  }

  const processResumeFile = async (file: File | undefined) => {
    if (!file || isParsing) return;

    const validationError = validateResumeFile(file);
    if (validationError) {
      setResumeError(validationError);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setResumeError(null);
    setResumeFile(file);
    setSubmitted(false);
    setIsParsing(true);

    try {
      const response = await parseResumeMock(file);
      const parsedValues: Partial<Record<ApplicationFieldKey, string>> = {};
      const nextAutoFilled: AutoFilledFields = {};

      for (const { key } of APPLICATION_FIELDS) {
        const value = response.extractedFields[key];
        if (typeof value === 'string' && value.trim()) {
          parsedValues[key] = value.trim();
          nextAutoFilled[key] = true;
        }
      }

      setForm((previous) => ({ ...previous, ...parsedValues }));
      setAutoFilled(nextAutoFilled);
    } catch {
      setResumeError(
        'We could not read this resume. Please try another file or enter your details manually.'
      );
    } finally {
      setIsParsing(false);
    }
  };

  const handleFileInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    void processResumeFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    void processResumeFile(event.dataTransfer.files?.[0]);
  };

  const handleRemoveResume = () => {
    if (isParsing) return;
    setResumeFile(null);
    setResumeError(null);
    setAutoFilled({});
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFieldChange = (key: ApplicationFieldKey, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setAutoFilled((previous) => {
      const { [key]: _clearedField, ...remainingFields } = previous;
      return remainingFields;
    });
    setSubmitted(false);
  };

  const canSubmit =
    Boolean(form.firstName.trim()) &&
    Boolean(form.lastName.trim()) &&
    Boolean(form.email.trim()) &&
    form.privacyAccepted &&
    !isParsing;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
  };

  const skills = groupSkills(job.requiredSkills);
  const education =
    job.qualifications[0] ?? 'Relevant degree or equivalent practical experience.';
  const coreStrengths =
    job.qualifications.slice(1).join(' ') ||
    `Strong capability in ${job.requiredSkills.slice(0, 3).join(', ')}.`;

  return (
    <div className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
      <header className="space-y-4">
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm font-medium text-graphite transition-colors hover:text-coral"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Openings
        </Link>

        <nav aria-label="Breadcrumb" className="text-sm text-graphite">
          <Link to="/jobs" className="transition-colors hover:text-coral">
            Openings
          </Link>
          <span className="mx-2 text-[#B8B5B0]" aria-hidden="true">
            /
          </span>
          <span className="font-medium text-midnight">{job.title}</span>
        </nav>

        <div className="space-y-4 border-b border-[#EAE6E0] pb-6">
          <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-midnight sm:text-4xl lg:text-[2.65rem]">
            {job.title}
          </h1>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-graphite">
            <span className="inline-flex items-center gap-2">
              <Building2 className="h-4 w-4 text-coral" aria-hidden="true" />
              <span className="font-medium text-midnight">{job.company}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-coral" aria-hidden="true" />
              {job.category}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-coral" aria-hidden="true" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-coral" aria-hidden="true" />
              {job.employmentType}
            </span>
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-coral" aria-hidden="true" />
              Posted {job.postedAt}
            </span>
          </div>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-5 lg:col-span-8">
          <section className="space-y-4 rounded-2xl border border-[#EAE6E0] bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
            <h2 className="flex items-center gap-3 text-lg font-semibold text-midnight">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDEAE6] text-coral">
                <FileText className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              Job Description
            </h2>
            <p className="text-sm leading-7 text-graphite">{job.description}</p>
          </section>

          <section className="space-y-4 rounded-2xl border border-[#EAE6E0] bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
            <h2 className="flex items-center gap-3 text-lg font-semibold text-midnight">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDEAE6] text-coral">
                <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              Key Responsibilities
            </h2>
            <ul className="space-y-3 text-sm leading-6 text-graphite">
              {job.responsibilities.map((responsibility) => (
                <li key={responsibility} className="flex items-start gap-3">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-coral"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-5 rounded-2xl border border-[#EAE6E0] bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
            <h2 className="flex items-center gap-3 text-lg font-semibold text-midnight">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDEAE6] text-coral">
                <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              Required Skills
            </h2>
            <div className="space-y-4">
              {skills.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-2 sm:grid-cols-[8rem_1fr] sm:items-start"
                >
                  <h3 className="pt-1 text-xs font-semibold uppercase tracking-[0.12em] text-graphite">
                    {group.label}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-[#EAE6E0] bg-ivory px-3 py-1.5 text-xs font-medium text-midnight"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-5 rounded-2xl border border-[#EAE6E0] bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
            <h2 className="flex items-center gap-3 text-lg font-semibold text-midnight">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDEAE6] text-coral">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              Qualifications &amp; Experience
            </h2>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-[#EAE6E0] bg-ivory/60 p-4">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-graphite">
                  Education
                </h3>
                <p className="text-sm leading-6 text-midnight">{education}</p>
              </div>
              <div className="rounded-xl border border-[#EAE6E0] bg-ivory/60 p-4">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-graphite">
                  Experience
                </h3>
                <p className="text-sm leading-6 text-midnight">
                  {job.experienceRequirement}
                </p>
              </div>
              <div className="rounded-xl border border-[#EAE6E0] bg-ivory/60 p-4">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-graphite">
                  Core Strengths
                </h3>
                <p className="text-sm leading-6 text-midnight">{coreStrengths}</p>
              </div>
            </div>
          </section>
        </div>

        <aside id="apply" className="lg:col-span-4">
          <section className="space-y-5 rounded-2xl border border-[#EAE6E0] bg-white p-5 shadow-[var(--shadow-card)] sm:p-6 lg:sticky lg:top-6">
            <div className="space-y-1.5">
              <h2 className="text-xl font-semibold tracking-tight text-midnight">
                Apply for this Position
              </h2>
              <p className="text-sm leading-6 text-graphite">
                Upload your resume to instantly auto-fill your details
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="Upload resume. PDF or DOCX, maximum 5 MB."
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 ${
                    isDragging
                      ? 'border-coral bg-[#FDEAE6]/60'
                      : resumeError
                      ? 'border-red-300 bg-red-50/40'
                      : 'border-[#D9D5CF] bg-ivory/50 hover:border-coral/70 hover:bg-[#FDEAE6]/30'
                  }`}
                >
                  {isParsing ? (
                    <LoaderCircle
                      className="mb-3 h-7 w-7 animate-spin text-coral"
                      aria-hidden="true"
                    />
                  ) : resumeFile ? (
                    <FileText
                      className="mb-3 h-7 w-7 text-coral"
                      aria-hidden="true"
                    />
                  ) : (
                    <UploadCloud
                      className="mb-3 h-7 w-7 text-coral"
                      aria-hidden="true"
                    />
                  )}

                  {isParsing ? (
                    <p className="text-sm font-semibold text-midnight">
                      Parsing your resume…
                    </p>
                  ) : resumeFile ? (
                    <>
                      <p className="max-w-full truncate text-sm font-semibold text-midnight">
                        {resumeFile.name}
                      </p>
                      <p className="mt-1 text-xs text-graphite">
                        {formatFileSize(resumeFile.size)}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-midnight">
                        Drag and drop your resume here, or browse files
                      </p>
                      <p className="mt-1 text-xs text-graphite">
                        Supports PDF or DOCX (Max 5 MB)
                      </p>
                    </>
                  )}

                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Resume Autofill Supported
                  </span>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="hidden"
                  onChange={handleFileInputChange}
                  aria-label="Choose a resume file"
                />

                {resumeFile && (
                  <button
                    type="button"
                    onClick={handleRemoveResume}
                    disabled={isParsing}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-graphite transition-colors hover:text-midnight disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove resume
                  </button>
                )}
                {resumeError && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {resumeError}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-x-3 gap-y-4">
                {APPLICATION_FIELDS.map((field) => (
                  <div
                    key={field.key}
                    className={field.fullWidth ? 'col-span-2' : ''}
                  >
                    <div className="mb-1.5 flex min-h-5 items-center justify-between gap-1">
                      <label
                        htmlFor={`application-${field.key}`}
                        className="text-xs font-medium text-midnight"
                      >
                        {field.label}
                        {field.required && (
                          <span className="ml-0.5 text-coral" aria-label="required">
                            *
                          </span>
                        )}
                      </label>
                      {autoFilled[field.key] && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-emerald-700">
                          <Check className="h-3 w-3" aria-hidden="true" />
                          Auto-filled
                        </span>
                      )}
                    </div>
                    <Input
                      id={`application-${field.key}`}
                      type={field.type}
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
                      value={form[field.key]}
                      onChange={(event) =>
                        handleFieldChange(field.key, event.target.value)
                      }
                      required={field.required}
                      disabled={isParsing || submitted}
                      className="rounded-lg px-3 py-2 text-xs"
                    />
                  </div>
                ))}
              </div>

              <label
                htmlFor="application-privacy"
                className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-midnight"
              >
                <input
                  id="application-privacy"
                  type="checkbox"
                  checked={form.privacyAccepted}
                  onChange={(event) => {
                    setForm((previous) => ({
                      ...previous,
                      privacyAccepted: event.target.checked,
                    }));
                    setSubmitted(false);
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-coral"
                  required
                  disabled={submitted}
                />
                <span>
                  I have read the Yogyata Privacy Statement and acknowledge the terms
                  and conditions. <span className="font-semibold text-coral">*</span>
                </span>
              </label>

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-900"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Application submitted</p>
                    <p className="mt-0.5 text-xs leading-5 text-emerald-800">
                      Thank you, {form.firstName}. Your application for {job.title} has
                      been submitted.
                    </p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={!canSubmit || submitted}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-coral px-4 py-3 text-sm font-semibold text-white shadow-[var(--shadow-coral)] transition-colors hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
              >
                Submit Application
                <span aria-hidden="true">→</span>
              </button>
            </form>
          </section>
        </aside>
      </div>
    </div>
  );
}
