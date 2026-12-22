import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { Button, Card } from '../../components/ui';
import {
  parseResumeMock,
  type CandidateProfileForm,
  type CandidateProfileTextField,
} from '../../services/candidate';
import { cn } from '../../utils/cn';

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ACCEPTED_EXTENSIONS = ['.pdf', '.docx'];
const ACCEPTED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const INITIAL_FORM: CandidateProfileForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  linkedinUrl: '',
  currentLocation: '',
  currentCompany: '',
  currentTitle: '',
  privacyAccepted: false,
  marketingResubscribe: false,
};

interface FieldConfig {
  key: CandidateProfileTextField;
  label: string;
  type: 'text' | 'email' | 'tel' | 'url';
  placeholder: string;
  autoComplete?: string;
  required?: boolean;
}

const PROFILE_FIELDS: FieldConfig[] = [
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
    label: 'Email',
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
  },
  {
    key: 'currentLocation',
    label: 'Current Location',
    type: 'text',
    placeholder: 'City, Country',
    autoComplete: 'address-level2',
  },
  {
    key: 'currentCompany',
    label: 'Current Company',
    type: 'text',
    placeholder: 'Company name',
    autoComplete: 'organization',
  },
  {
    key: 'currentTitle',
    label: 'Current Title',
    type: 'text',
    placeholder: 'e.g., Software Engineer',
    autoComplete: 'organization-title',
  },
];

type FormErrors = Partial<Record<CandidateProfileTextField, string>>;
type AutoFilledMap = Partial<Record<CandidateProfileTextField, boolean>>;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validateResumeFile(file: File): string | null {
  const lowerName = file.name.toLowerCase();
  const hasValidExtension = ACCEPTED_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );
  const hasValidMime =
    file.type === '' || ACCEPTED_MIME_TYPES.includes(file.type);

  if (!hasValidExtension || !hasValidMime) {
    return 'Invalid file format. Please upload a .pdf or .docx file.';
  }

  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return `File is too large (${formatFileSize(file.size)}). Maximum allowed size is 5 MB.`;
  }

  return null;
}

/**
 * Clean, PayPal-style Candidate Profile & Resume Autofill page mapped to
 * `/applicant/dashboard`. Uses mock client-side resume parsing in Stage 1.
 */
export function CandidateProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<CandidateProfileForm>(INITIAL_FORM);
  const [autoFilled, setAutoFilled] = useState<AutoFilledMap>({});
  const [errors, setErrors] = useState<FormErrors>({});

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [parseSucceeded, setParseSucceeded] = useState(false);
  const [savedSuccessfully, setSavedSuccessfully] = useState(false);

  const processResumeFile = async (file: File | undefined) => {
    if (!file || isParsing) return;

    const validationError = validateResumeFile(file);
    if (validationError) {
      setResumeError(validationError);
      setParseSucceeded(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setResumeError(null);
    setSavedSuccessfully(false);
    setParseSucceeded(false);
    setResumeFile(file);
    setIsParsing(true);

    try {
      const response = await parseResumeMock(file);
      const nextAutoFilled: AutoFilledMap = {};

      setForm((prev) => {
        const updated: CandidateProfileForm = { ...prev };
        for (const field of PROFILE_FIELDS) {
          const extractedValue = response.extractedFields[field.key];
          if (typeof extractedValue === 'string' && extractedValue.trim()) {
            updated[field.key] = extractedValue.trim();
            nextAutoFilled[field.key] = true;
          }
        }
        return updated;
      });

      setAutoFilled(nextAutoFilled);
      setErrors((prev) => {
        const nextErrors: FormErrors = { ...prev };
        for (const key of Object.keys(nextAutoFilled) as CandidateProfileTextField[]) {
          delete nextErrors[key];
        }
        return nextErrors;
      });
      setParseSucceeded(true);
    } catch {
      setResumeError(
        'Could not parse the uploaded resume. Please try another file or enter your details manually.'
      );
    } finally {
      setIsParsing(false);
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    void processResumeFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    void processResumeFile(file);
  };

  const handleRemoveResume = () => {
    if (isParsing) return;
    setResumeFile(null);
    setResumeError(null);
    setParseSucceeded(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFieldChange = (key: CandidateProfileTextField, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSavedSuccessfully(false);

    // Clear "Auto-filled" badge once the user edits the field
    if (autoFilled[key]) {
      setAutoFilled((prev) => ({ ...prev, [key]: false }));
    }

    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.firstName.trim()) {
      nextErrors.firstName = 'First name is required.';
    }
    if (!form.lastName.trim()) {
      nextErrors.lastName = 'Last name is required.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.linkedinUrl.trim()) {
      try {
        const parsed = new URL(form.linkedinUrl.trim());
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          nextErrors.linkedinUrl = 'Please enter a valid URL starting with https://';
        }
      } catch {
        nextErrors.linkedinUrl = 'Please enter a valid LinkedIn URL (e.g., https://www.linkedin.com/in/...).';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.privacyAccepted || isParsing) return;
    if (!validateForm()) return;

    const payload = {
      ...form,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      linkedinUrl: form.linkedinUrl.trim(),
      currentLocation: form.currentLocation.trim(),
      currentCompany: form.currentCompany.trim(),
      currentTitle: form.currentTitle.trim(),
      resumeFileName: resumeFile?.name ?? null,
    };

    console.log('Candidate Profile submitted (frontend-only):', payload);
    setSavedSuccessfully(true);
  };

  const canSubmit = form.privacyAccepted && !isParsing;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <header className="mb-8 space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight text-midnight">
          Candidate Profile
        </h1>
        <p className="text-sm text-graphite">
          Required fields are indicated with <span className="font-semibold text-coral">*</span>
        </p>
      </header>

      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-8" noValidate>
          {/* Resume Upload & Autofill Section */}
          <section className="space-y-2.5" aria-labelledby="resume-upload-heading">
            <div className="flex items-center justify-between gap-3">
              <label
                id="resume-upload-heading"
                htmlFor="resume-upload-input"
                className="text-sm font-semibold text-midnight"
              >
                Please Upload Resume
              </label>
              <span className="text-xs text-graphite">PDF or DOCX · Max 5 MB</span>
            </div>

            {!resumeFile ? (
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={cn(
                  'flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors duration-150',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2',
                  isDragging
                    ? 'border-coral bg-coral/5'
                    : resumeError
                    ? 'border-red-400 bg-red-50/40 hover:border-red-500'
                    : 'border-[#D5D1C8] bg-ivory/60 hover:border-coral hover:bg-coral/5'
                )}
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-midnight text-white">
                  <UploadCloud className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-midnight">
                  Drag and drop your resume here, or{' '}
                  <span className="font-semibold text-coral underline underline-offset-2">
                    click to upload
                  </span>
                </p>
                <p className="mt-1 text-xs text-graphite">
                  We will extract your details to help auto-fill the form below.
                </p>
              </div>
            ) : (
              <div
                className={cn(
                  'flex flex-col gap-3 rounded-xl border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between',
                  isParsing
                    ? 'border-[#EAE6E0] bg-ivory/80'
                    : 'border-emerald-200 bg-emerald-50/60'
                )}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                      isParsing
                        ? 'bg-midnight/10 text-midnight'
                        : 'bg-emerald-100 text-emerald-700'
                    )}
                  >
                    {isParsing ? (
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    ) : (
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-midnight">
                      {resumeFile.name}
                    </p>
                    <p className="text-xs text-graphite">
                      {isParsing
                        ? 'Parsing resume...'
                        : `${formatFileSize(resumeFile.size)}${parseSucceeded ? ' · Details auto-filled' : ''}`}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    disabled={isParsing}
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-lg border border-[#DEDCE0] bg-white px-3 py-1.5 text-xs font-semibold text-midnight transition-colors hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    disabled={isParsing}
                    onClick={handleRemoveResume}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100/70 disabled:cursor-not-allowed disabled:opacity-50"
                    aria-label="Remove uploaded resume"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            )}

            <input
              id="resume-upload-input"
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="hidden"
              onChange={handleFileInputChange}
            />

            {resumeError && (
              <p
                role="alert"
                className="flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{resumeError}</span>
              </p>
            )}
          </section>

          <hr className="border-[#EAE6E0]" />

          {/* Candidate Information Fields */}
          <section className="space-y-5" aria-labelledby="personal-info-heading">
            <h2
              id="personal-info-heading"
              className="text-base font-semibold text-midnight"
            >
              My Information
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PROFILE_FIELDS.map((field) => {
                const inputId = `candidate-${field.key}`;
                const errorMessage = errors[field.key];
                const isAutoFilled = Boolean(autoFilled[field.key]);

                return (
                  <div key={field.key} className="w-full space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={inputId}
                        className="text-sm font-medium text-midnight"
                      >
                        {field.label}
                        {field.required && (
                          <span className="ml-0.5 text-coral" aria-hidden="true">
                            *
                          </span>
                        )}
                      </label>

                      {isAutoFilled && (
                        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          Auto-filled
                        </span>
                      )}
                    </div>

                    <input
                      id={inputId}
                      name={field.key}
                      type={field.type}
                      value={form[field.key]}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
                      required={field.required}
                      aria-invalid={Boolean(errorMessage)}
                      className={cn(
                        'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-midnight placeholder:text-slate-400',
                        'transition-colors duration-150',
                        'focus:outline-none focus:ring-2 focus:ring-coral/25 focus:border-coral',
                        errorMessage
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : isAutoFilled
                          ? 'border-emerald-300 bg-emerald-50/20'
                          : 'border-slate-300 hover:border-slate-400'
                      )}
                    />

                    {errorMessage && (
                      <p role="alert" className="text-xs font-medium text-red-600">
                        {errorMessage}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <hr className="border-[#EAE6E0]" />

          {/* Consent Checkboxes */}
          <section className="space-y-4" aria-labelledby="consent-heading">
            <h2 id="consent-heading" className="sr-only">
              Privacy and Communication Preferences
            </h2>

            <label
              htmlFor="privacy-accepted"
              className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-midnight"
            >
              <input
                id="privacy-accepted"
                type="checkbox"
                checked={form.privacyAccepted}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    privacyAccepted: e.target.checked,
                  }));
                  setSavedSuccessfully(false);
                }}
                className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-coral focus:ring-coral"
                required
              />
              <span>
                I have read the Yogyata Privacy Statement and acknowledge the terms and
                conditions. <span className="font-semibold text-coral">*</span>
              </span>
            </label>

            <label
              htmlFor="marketing-resubscribe"
              className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-graphite"
            >
              <input
                id="marketing-resubscribe"
                type="checkbox"
                checked={form.marketingResubscribe}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    marketingResubscribe: e.target.checked,
                  }));
                  setSavedSuccessfully(false);
                }}
                className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-coral focus:ring-coral"
              />
              <span>
                If you&apos;ve previously unsubscribed from emails and would like to receive
                emails from Yogyata Careers, please select this checkbox to resubscribe.
              </span>
            </label>
          </section>

          {/* Inline Success Banner */}
          {savedSuccessfully && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-900"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">Profile saved successfully</p>
                <p className="text-xs text-emerald-800">
                  Your details have been captured in this Stage 1 demo. Submitted payload
                  was logged to the browser console.
                </p>
              </div>
            </div>
          )}

          {/* Submit Action */}
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-graphite">
              {isParsing
                ? 'Please wait while your resume is being parsed.'
                : !form.privacyAccepted
                ? 'Accept the Privacy Statement above to enable saving.'
                : 'Ready to save your candidate profile.'}
            </p>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={!canSubmit}
              className="w-full sm:w-auto sm:min-w-44"
            >
              Save Profile
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
