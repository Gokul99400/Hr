import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, Search } from 'lucide-react';
import { Badge, Button, Card, Input, LoadingSpinner } from '../components/ui';

/**
 * Interactive preview of the Stage 1 YOGYATA Design System & reusable UI components.
 */
export function UiPreviewPage() {
  const [sampleEmail, setSampleEmail] = useState('');

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="violet">Stage 1 · Design System</Badge>
          <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">
            YOGYATA UI Component Foundation
          </h1>
          <p className="text-sm text-slate-600">
            Reusable building blocks styled with Deep Navy, Electric Violet, Cyan, and Soft Off-White.
          </p>
        </div>

        <Link to="/">
          <Button variant="outline" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Back to Welcome
          </Button>
        </Link>
      </div>

      {/* Color Tokens */}
      <Card>
        <h2 className="mb-4 text-lg font-semibold text-navy-900">Brand Color Palette</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="mb-2 h-12 rounded-lg bg-navy-900" />
            <p className="text-sm font-semibold text-navy-900">Deep Navy</p>
            <p className="font-mono text-xs text-slate-500">#0F172A</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="mb-2 h-12 rounded-lg bg-violet-600" />
            <p className="text-sm font-semibold text-navy-900">Electric Violet</p>
            <p className="font-mono text-xs text-slate-500">#7C3AED</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="mb-2 h-12 rounded-lg bg-cyan-500" />
            <p className="text-sm font-semibold text-navy-900">Cyan Accent</p>
            <p className="font-mono text-xs text-slate-500">#06B6D4</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="mb-2 h-12 rounded-lg border border-slate-200 bg-surface-bg" />
            <p className="text-sm font-semibold text-navy-900">Soft Off-White</p>
            <p className="font-mono text-xs text-slate-500">#F8FAFC</p>
          </div>
        </div>
      </Card>

      {/* Buttons & Badges */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-navy-900">Buttons</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary Action</Button>
            <Button variant="secondary">Secondary Navy</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" isLoading>
              Loading
            </Button>
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-navy-900">Status Badges &amp; Loader</h2>
          <div className="flex flex-wrap gap-2">
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="violet">AI Assisted</Badge>
            <Badge variant="cyan">92% Match</Badge>
            <Badge variant="success">Shortlisted</Badge>
            <Badge variant="warning">Pending Review</Badge>
            <Badge variant="danger">Declined</Badge>
          </div>
          <div className="pt-2">
            <LoadingSpinner label="Analyzing candidate profile..." />
          </div>
        </Card>
      </div>

      {/* Inputs */}
      <Card className="space-y-4">
        <h2 className="text-lg font-semibold text-navy-900">Input Fields</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Work Email"
            type="email"
            placeholder="recruiter@yogyata.ai"
            value={sampleEmail}
            onChange={(e) => setSampleEmail(e.target.value)}
            leftIcon={<Mail className="h-4 w-4" />}
            helperText="Sample input field with icon and helper text."
          />
          <Input
            label="Search Candidates"
            placeholder="Filter by React, TypeScript, Python..."
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>
      </Card>
    </div>
  );
}
