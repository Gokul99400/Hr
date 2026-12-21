import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { ROLE_CONFIGS } from '../../config/roleNavigation';
import type { UserRole } from '../../types/roles';
import { cn } from '../../utils/cn';

interface AppSidebarProps {
  activeRole: UserRole;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

/**
 * Deep Navy left sidebar shared across all five YOGYATA user roles.
 * Supports desktop collapse/expand and mobile slide-over drawer.
 */
export function AppSidebar({
  activeRole,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: AppSidebarProps) {
  const { pathname, hash } = useLocation();
  const roleConfig = ROLE_CONFIGS[activeRole];
  const currentFullPath = `${pathname}${hash}`;

  const renderSidebarContent = (isMobileDrawer: boolean) => {
    const isCompact = collapsed && !isMobileDrawer;

    return (
      <div className="flex h-full flex-col yogyata-sidebar">
        {/* Branding Header */}
        <div className="flex h-16 items-center justify-between border-b border-navy-800 px-4">
          <Link
            to="/"
            onClick={onCloseMobile}
            className={cn(
              'flex items-center gap-3 overflow-hidden',
              isCompact && 'justify-center w-full'
            )}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-[0_0_18px_-4px_rgba(124,58,237,0.65)]">
              <Sparkles className="h-5 w-5 text-cyan-400" aria-hidden="true" />
            </div>
            {!isCompact && (
              <div className="min-w-0 leading-tight">
                <span className="block truncate text-sm font-extrabold tracking-wider text-white">
                  YOGYATA
                </span>
                <span className="block truncate text-[9px] font-medium tracking-[0.16em] text-cyan-400">
                  INTELLIGENT TALENT
                </span>
              </div>
            )}
          </Link>

          {isMobileDrawer && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-navy-800 hover:text-white"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Active Role Pill */}
        {!isCompact && (
          <div className="mx-3 mt-4 rounded-xl border border-navy-800 bg-navy-800/60 px-3 py-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Active Workspace Role
            </p>
            <p className="mt-0.5 truncate text-xs font-semibold text-cyan-400">
              {roleConfig.label}
            </p>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Dashboard Navigation">
          {roleConfig.navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.to === currentFullPath ||
              (item.id === 'overview' && pathname === '/dashboard-preview' && !hash);

            return (
              <Link
                key={item.id}
                to={item.to}
                onClick={onCloseMobile}
                title={isCompact ? item.label : undefined}
                className={cn(
                  'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                  isCompact && 'justify-center px-2',
                  isActive
                    ? 'bg-violet-600/20 text-white shadow-[inset_3px_0_0_0_#7C3AED]'
                    : 'text-slate-300 hover:bg-navy-800/80 hover:text-white'
                )}
              >
                <Icon
                  className={cn(
                    'h-4.5 w-4.5 shrink-0 transition-colors',
                    isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-cyan-400'
                  )}
                  aria-hidden="true"
                />
                {!isCompact && (
                  <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <span className="rounded-full bg-navy-800 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-400">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Collapse Toggle */}
        {!isMobileDrawer && (
          <div className="border-t border-navy-800 p-3">
            <button
              type="button"
              onClick={onToggleCollapse}
              className={cn(
                'flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-navy-800 hover:text-white cursor-pointer',
                isCompact && 'justify-center px-2'
              )}
              aria-label={isCompact ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCompact ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <>
                  <ChevronLeft className="h-4 w-4" />
                  <span>Collapse Sidebar</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        className={cn(
          'hidden lg:block shrink-0 transition-all duration-200',
          collapsed ? 'w-20' : 'w-64'
        )}
      >
        <div className="sticky top-0 h-screen">{renderSidebarContent(false)}</div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-68 max-w-[82vw] h-full shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
