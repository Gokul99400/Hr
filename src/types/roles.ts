import type { LucideIcon } from 'lucide-react';

/**
 * The five core user roles defined in YOGYATA_FRONTEND_BLUEPRINT.md.
 */
export type UserRole = 'candidate' | 'recruiter' | 'reviewer' | 'hr' | 'admin';

export interface RoleNavItem {
  id: string;
  label: string;
  to: string;
  icon: LucideIcon;
  badge?: string;
}

export interface RoleConfig {
  id: UserRole;
  label: string;
  shortLabel: string;
  sampleUserName: string;
  sampleEmail: string;
  navItems: RoleNavItem[];
}
