import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Home, LogOut, Palette, User } from 'lucide-react';
import { ROLE_CONFIGS } from '../../config/roleNavigation';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../types/roles';
import { cn } from '../../utils/cn';

interface ProfileDropdownProps {
  userName: string;
  roleLabel: string;
  email?: string;
  activeRole: UserRole;
  onSelectRole?: (role: UserRole) => void;
}

/**
 * Topbar user profile menu with optional demo role switcher for Stage 2 previewing.
 */
export function ProfileDropdown({
  userName,
  roleLabel,
  email,
  activeRole,
  onSelectRole,
}: ProfileDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const initials = userName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white py-1.5 pl-1.5 pr-2.5 transition-colors hover:bg-slate-50 cursor-pointer"
        aria-label="Open profile menu"
        aria-expanded={open}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-xs font-bold text-cyan-400">
          {initials || <User className="h-4 w-4" />}
        </div>
        <div className="hidden text-left sm:block">
          <p className="text-xs font-semibold leading-tight text-navy-900">
            {userName}
          </p>
          <p className="text-[11px] leading-tight text-slate-500">{roleLabel}</p>
        </div>
        <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl z-50">
          <div className="border-b border-slate-100 px-3 py-2.5">
            <p className="text-sm font-semibold text-navy-900">{userName}</p>
            <p className="text-xs text-slate-500">{roleLabel}</p>
            {email && <p className="mt-0.5 text-[11px] text-slate-400">{email}</p>}
          </div>

          {onSelectRole && (
            <div className="border-b border-slate-100 py-2">
              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Preview Sidebar Role
              </p>
              {(Object.keys(ROLE_CONFIGS) as UserRole[]).map((roleKey) => {
                const cfg = ROLE_CONFIGS[roleKey];
                const isSelected = roleKey === activeRole;
                return (
                  <button
                    key={roleKey}
                    type="button"
                    onClick={() => {
                      onSelectRole(roleKey);
                      setOpen(false);
                    }}
                    className={cn(
                      'flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs transition-colors cursor-pointer',
                      isSelected
                        ? 'bg-violet-50 font-semibold text-violet-700'
                        : 'text-slate-700 hover:bg-slate-50'
                    )}
                  >
                    <span>{cfg.shortLabel}</span>
                    {isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div className="pt-1.5 space-y-0.5">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <Home className="h-3.5 w-3.5 text-slate-400" />
              Welcome Page
            </Link>
            <Link
              to="/design-system"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <Palette className="h-3.5 w-3.5 text-slate-400" />
              Design System
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                logout();
                navigate('/login');
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out (Demo)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
