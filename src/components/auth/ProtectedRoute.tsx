import type { ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../types/roles';
import { Button, Card } from '../ui';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
}

/**
 * Guards dashboard routes so unauthenticated visitors are redirected to /login.
 * Optionally restricts access to specific user roles.
 */
export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="flex min-h-screen items-center justify-center yogyata-page-bg px-4">
        <Card className="max-w-md text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold text-navy-900">Access Restricted</h1>
          <p className="text-sm text-slate-600">
            Your current demo role does not have permission to view this page.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link to="/">
              <Button variant="outline" size="sm">
                Go Home
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="primary" size="sm">
                Switch Role
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
