import { createContext } from 'react';
import type { UserRole } from '../types/roles';

/**
 * FRONTEND DEMO ONLY:
 * This mock authentication context simulates login/logout and role switching
 * for Stage 3 UI development. Do not treat this as production authentication.
 */
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isDemo: true;
}

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (params: { email: string; role: UserRole; remember?: boolean }) => void;
  registerCandidate: (params: { name: string; email: string }) => void;
  switchDemoRole: (role: UserRole) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
