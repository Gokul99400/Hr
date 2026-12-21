import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye } from 'lucide-react';
import { Badge, Button, Card, Input } from '../../components/ui';
import { MOCK_RECRUITER_JOBS } from '../../data/mockRecruiterJobs';
import { DashboardLayout } from '../../layouts/DashboardLayout';

interface JobFormErrors {
  title?: string;
  department?: string;
  description?: string;
  skills?: string;
  location?: string;
  deadline?: string;
}

/**
 * Create / Edit Job Posting Page with validation and live preview (Stage 5).
 */
export function CreateJobPage() {
  const { id } = useParams<{ id: string }>();
  const existingJob = id
    ? MOCK_RECRUITER_JOBS.find((j) => j.id === id)
    : undefined;
  const isEditMode = Boolean(existingJob);
  const navigate = useNavigate();

  const [title, setTitle] = useState(existingJob?.title || '');
  const [department, setDepartment] = useState(existingJob?.department || 'Engineering');
  const [description, setDescription] = useState(existingJob?.description || '');
  const [responsibilities, setResponsibilities] = useState(
    existingJob?.responsibilities.join('\n') || ''
  );
  const [requiredSkills, setRequiredSkills] = useState(
    existingJob?.requiredSkills.join(', ') || ''
  );
  const [qualifications, setQualifications] = useState(
    existingJob?.qualifications.join('\n') || ''
  );
  const [experienceLevel, setExperienceLevel] = useState(
    existingJob?.experienceLevel || 'Mid Level'
  );
  const [employmentType, setEmploymentType] = useState(
    existingJob?.employmentType || 'Full-time'
  );
  const [location, setLocation] = useState(existingJob?.location || '');
  const [openings, setOpenings] = useState(String(existingJob?.openings || 1));
  const [deadline, setDeadline] = useState(existingJob?.deadline || 'Jan 30, 2027');

  const [previewMode, setPreviewMode] = useState(false);
  const [errors, setErrors] = useState<JobFormErrors>({});
  const [savedNotice, setSavedNotice] = useState(false);

  const validate = (): boolean => {
    const next: JobFormErrors = {};
    if (title.trim().length < 3) next.title = 'Job title must be at least 3 characters.';
    if (!department.trim()) next.department = 'Department is required.';
    if (description.trim().length < 15)
      next.description = 'Please provide a brief job description (15+ characters).';
    if (!requiredSkills.trim()) next.skills = 'List at least one required skill.';
    if (!location.trim()) next.location = 'Location is required.';
    if (!deadline.trim()) next.deadline = 'Application deadline is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSavedNotice(true);
  };

  return (
    <DashboardLayout
      title={isEditMode ? 'Edit Job Posting' : 'Create New Job'}
      description="Define clear role requirements so AI screening can surface accurate evidence. (Frontend Demo)"
      breadcrumbs={[
        { label: 'Recruiter Portal', to: '/recruiter/dashboard' },
        { label: 'Job Management', to: '/recruiter/jobs' },
        { label: isEditMode ? 'Edit Job' : 'Create Job' },
      ]}
      activeRole="recruiter"
      actions={
        <>
          <Link to="/recruiter/jobs">
            <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back to Jobs
            </Button>
          </Link>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setPreviewMode((prev) => !prev)}
            leftIcon={<Eye className="h-4 w-4" />}
          >
            {previewMode ? 'Back to Editor' : 'Preview Posting'}
          </Button>
        </>
      }
    >
      {savedNotice && (
        <Card className="border-emerald-200 bg-emerald-50/70">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-900">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span>
                {isEditMode
                  ? `Sample job "${title}" updated locally!`
                  : `Sample job "${title}" validated and ready!`}
              </span>
            </div>
            <Button size="sm" variant="primary" onClick={() => navigate('/recruiter/jobs')}>
              Return to Job Management
            </Button>
          </div>
        </Card>
      )}

      {previewMode ? (
        <Card className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="violet">{department || 'Department'}</Badge>
            <Badge variant="cyan">{employmentType}</Badge>
            <Badge variant="neutral">{experienceLevel}</Badge>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-900">
              {title || 'Untitled Job Posting'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {location || 'Location TBD'} · {openings} Opening(s) · Deadline: {deadline}
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-navy-900">Description</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {description || 'No description entered yet.'}
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-navy-900">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {requiredSkills
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean)
                .map((skill) => (
                  <Badge key={skill} variant="violet">
                    {skill}
                  </Badge>
                ))}
            </div>
          </div>
        </Card>
      ) : (
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Job Title"
                placeholder="e.g., Senior Frontend Engineer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                error={errors.title}
                required
              />
              <Input
                label="Department"
                placeholder="e.g., Engineering, Design, Product"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                error={errors.department}
                required
              />
              <Input
                label="Location"
                placeholder="e.g., Bengaluru (Hybrid) or Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                error={errors.location}
                required
              />
              <Input
                label="Application Deadline"
                placeholder="e.g., Jan 30, 2027"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                error={errors.deadline}
                required
              />

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-navy-900">
                  Experience Level
                </label>
                <select
                  value={experienceLevel}
                  onChange={(e) =>
                    setExperienceLevel(e.target.value as typeof experienceLevel)
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
                >
                  <option value="Entry Level">Entry Level</option>
                  <option value="Mid Level">Mid Level</option>
                  <option value="Senior Level">Senior Level</option>
                  <option value="Lead">Lead</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-navy-900">
                    Employment Type
                  </label>
                  <select
                    value={employmentType}
                    onChange={(e) =>
                      setEmploymentType(e.target.value as typeof employmentType)
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
                <Input
                  label="Openings"
                  type="number"
                  min={1}
                  value={openings}
                  onChange={(e) => setOpenings(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-navy-900">
                Job Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Summarize the role, mission, and team..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20"
              />
              {errors.description && (
                <p className="text-xs font-medium text-red-600">{errors.description}</p>
              )}
            </div>

            <Input
              label="Required Skills (comma-separated)"
              placeholder="React, TypeScript, Tailwind CSS, REST APIs"
              value={requiredSkills}
              onChange={(e) => setRequiredSkills(e.target.value)}
              error={errors.skills}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-navy-900">
                  Responsibilities (one per line)
                </label>
                <textarea
                  rows={3}
                  value={responsibilities}
                  onChange={(e) => setResponsibilities(e.target.value)}
                  placeholder="Architect reusable UI components..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-navy-900">
                  Qualifications (one per line)
                </label>
                <textarea
                  rows={3}
                  value={qualifications}
                  onChange={(e) => setQualifications(e.target.value)}
                  placeholder="B.Tech in CS or equivalent..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-violet-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <Link to="/recruiter/jobs">
                <Button variant="outline" size="sm">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" variant="primary" size="md">
                {isEditMode ? 'Save Changes (Demo)' : 'Publish Job (Demo)'}
              </Button>
            </div>
          </form>
        </Card>
      )}
    </DashboardLayout>
  );
}
