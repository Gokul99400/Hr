import { Menu, Search } from 'lucide-react';
import { ROLE_CONFIGS } from '../../config/roleNavigation';
import { useAuth } from '../../context/useAuth';
import type { UserRole } from '../../types/roles';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';
import { NotificationDropdown } from './NotificationDropdown';
import { ProfileDropdown } from './ProfileDropdown';

interface AppTopbarProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
  activeRole: UserRole;
  onSelectRole?: (role: UserRole) => void;
  onOpenMobileMenu: () => void;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
}

/**
 * Responsive dashboard topbar with breadcrumbs, search, notifications, and profile menu.
 */
export function AppTopbar({
  title,
  breadcrumbs,
  activeRole,
  onSelectRole,
  onOpenMobileMenu,
  searchQuery = '',
  onSearchChange,
}: AppTopbarProps) {
  const { user } = useAuth();
  const roleConfig = ROLE_CONFIGS[activeRole];
  const isMatchingRole = Boolean(user && user.role === activeRole);
  const displayName = isMatchingRole && user ? user.name : roleConfig.sampleUserName;
  const displayEmail = isMatchingRole && user ? user.email : roleConfig.sampleEmail;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile menu button + Title/Breadcrumbs */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label="Open navigation sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <Breadcrumbs items={breadcrumbs} />
            <p className="truncate text-sm font-bold text-navy-900 sm:text-base">
              {title}
            </p>
          </div>
        </div>

        {/* Right: Search + Notifications + Profile */}
        <div className="flex shrink-0 items-center gap-2.5">
          {onSearchChange && (
            <div className="relative hidden md:block w-56 lg:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search candidates, jobs..."
                aria-label="Search dashboard"
                className="h-10 w-full rounded-xl border border-slate-200 bg-surface-bg pl-9 pr-3 text-xs text-navy-900 placeholder:text-slate-400 focus:border-violet-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-600/20"
              />
            </div>
          )}

          <NotificationDropdown />

          <ProfileDropdown
            userName={displayName}
            roleLabel={roleConfig.shortLabel}
            email={displayEmail}
            activeRole={activeRole}
            onSelectRole={onSelectRole}
          />
        </div>
      </div>
    </header>
  );
}
