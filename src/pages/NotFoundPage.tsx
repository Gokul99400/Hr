import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, LayoutDashboard } from 'lucide-react';
import { Badge, Button, Card } from '../components/ui';

/**
 * Friendly 404 Not Found page for unknown URLs.
 */
export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center px-4 py-12">
      <Card className="w-full text-center space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-cyan-400">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <Badge variant="violet">404 · Page Not Found</Badge>
          <h1 className="text-2xl font-bold text-navy-900">
            We couldn&apos;t find that page
          </h1>
          <p className="text-sm text-slate-600">
            The link you followed may be broken or the page has not been built yet.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/">
            <Button variant="outline" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back to Home
            </Button>
          </Link>
          <Link to="/dashboard-preview">
            <Button variant="primary" leftIcon={<LayoutDashboard className="h-4 w-4" />}>
              Open Dashboard Preview
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
