import { useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  FileDropzone,
  Input,
} from '../components/ui';
import { MOCK_JOBS } from '../data/mockJobs';

/**
 * Public Job Details page with full role requirements and an interactive
 * sample application + resume upload section.
 */
export function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const job = MOCK_JOBS.find((item) => item.id === id);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!job) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <EmptyState
          title="Job Posting Not Found"
          description="This sample job listing may have been removed or the URL is incorrect."
          actionLabel="Back to Job Board"
          onAction={() => {
            window.location.href = '/jobs';
          }}
        />
      </div>
    );
  }

  const handleQuickApply = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!fullName.trim() || !email.trim()) {
      setFormError('Please enter your full name and email address.');
      return;
    }
    if (!resumeFile) {
      setFormError('Please attach your resume (PDF or DOCX) before applying.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/jobs"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Job Board
      </Link>

      {/* Job Header Banner */}
      <Card className="bg-navy-900 text-white border-navy-800">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan">{job.category}</Badge>
              <Badge variant="violet">{job.employmentType}</Badge>
              <span className="text-xs text-slate-300">Posted {job.postedAt}</span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {job.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
              <span className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-cyan-400" />
                {job.company}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-cyan-400" />
                {job.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-cyan-400" />
                {job.experienceLevel}
              </span>
              <span className="flex items-center gap-1.5 font-mono text-cyan-300">
                <Clock className="h-4 w-4" />
                {job.salaryRange}
              </span>
            </div>
          </div>

          <a href="#apply" className="shrink-0">
            <Button size="lg" variant="primary">
              Apply Now
            </Button>
          </a>
        </div>
      </Card>

      {/* Main Content + Apply Sidebar */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Full Details */}
        <div className="space-y-6 lg:col-span-7">
          <Card className="space-y-4">
            <h2 className="text-lg font-bold text-navy-900">Job Description</h2>
            <p className="text-sm leading-relaxed text-slate-600">{job.description}</p>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-lg font-bold text-navy-900">Key Responsibilities</h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {job.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-lg font-bold text-navy-900">Required Skills</h2>
            <div className="flex flex-wrap gap-2">
              {job.requiredSkills.map((skill) => (
                <Badge key={skill} variant="violet">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-lg font-bold text-navy-900">
              Qualifications &amp; Experience
            </h2>
            <p className="rounded-xl bg-surface-bg px-4 py-3 text-sm font-medium text-navy-900 border border-slate-200">
              {job.experienceRequirement}
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              {job.qualifications.map((qual) => (
                <li key={qual} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                  <span>{qual}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Right: Quick Apply Form */}
        <div id="apply" className="lg:col-span-5">
          <Card className="sticky top-24 space-y-5">
            <div className="space-y-1">
              <Badge variant="cyan">Sample Application Form</Badge>
              <h2 className="text-xl font-bold text-navy-900">
                Apply for this Role
              </h2>
              <p className="text-xs text-slate-500">
                Upload your resume locally to preview the application flow (no backend upload yet).
              </p>
            </div>

            {submitted ? (
              <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-navy-900">
                    Demo Application Prepared!
                  </h3>
                  <p className="text-xs text-slate-600">
                    Thank you, <strong>{fullName}</strong>. Your resume (
                    <strong>{resumeFile?.name}</strong>) was validated locally for{' '}
                    <strong>{job.title}</strong>.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <Link to="/register">
                    <Button size="sm" variant="primary">
                      Create Full Candidate Account
                    </Button>
                  </Link>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setResumeFile(null);
                    }}
                  >
                    Reset Demo
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuickApply} className="space-y-4">
                <Input
                  label="Full Name"
                  placeholder="Aarav Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="aarav@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <FileDropzone
                  selectedFile={resumeFile}
                  onFileSelect={setResumeFile}
                />

                {formError && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                    {formError}
                  </p>
                )}

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Submit Sample Application
                </Button>

                <p className="text-center text-xs text-slate-500">
                  Want to save your profile?{' '}
                  <Link
                    to="/register"
                    className="font-semibold text-violet-600 hover:underline"
                  >
                    Register as a Candidate
                  </Link>
                </p>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
