import { useState, type ReactNode } from 'react';
import { AppSidebar } from '../components/layout/AppSidebar';
import { AppTopbar } from '../components/layout/AppTopbar';
import type { BreadcrumbItem } from '../components/layout/Breadcrumbs';
import type { UserRole } from '../types/roles';

interface DashboardLayoutProps {
  title: string;
  topbarTitle?: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  activeRole: UserRole;
  onSelectRole?: (role: UserRole) => void;
  actions?: ReactNode;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  children: ReactNode;
}

/**
 * Shared application shell for all five YOGYATA user roles.
 * Combines Deep Navy AppSidebar, responsive AppTopbar, and Soft Off-White content area.
 */
export function DashboardLayout({
  title,
  topbarTitle,
  description,
  breadcrumbs,
  activeRole,
  onSelectRole,
  actions,
  searchQuery,
  onSearchChange,
  children,
}: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen yogyata-page-bg text-navy-900">
      <AppSidebar
        activeRole={activeRole}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopbar
          title={topbarTitle ?? title}
          breadcrumbs={breadcrumbs}
          activeRole={activeRole}
          onSelectRole={onSelectRole}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl space-y-6">
            {/* Page Heading + Action Area */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-navy-900">
                  {title}
                </h1>
                {description && (
                  <p className="text-sm text-slate-600">{description}</p>
                )}
              </div>

              {actions && (
                <div className="flex flex-wrap items-center gap-2.5">
                  {actions}
                </div>
              )}
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
