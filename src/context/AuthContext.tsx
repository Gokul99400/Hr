import { useState, type ReactNode } from 'react';
import { ROLE_CONFIGS } from '../config/roleNavigation';
import type { UserRole } from '../types/roles';
import { AuthContext, type AuthUser } from './auth-context';

export type { AuthUser };

const STORAGE_KEY = 'yogyata_demo_auth_user';

function readStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());

  const persistUser = (nextUser: AuthUser | null, remember = true) => {
    setUser(nextUser);
    try {
      if (nextUser && remember) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const login = ({
    email,
    role,
    remember = true,
  }: {
    email: string;
    role: UserRole;
    remember?: boolean;
  }) => {
    const roleInfo = ROLE_CONFIGS[role];
    const demoUser: AuthUser = {
      id: `demo-${role}`,
      name: roleInfo.sampleUserName,
      email: email.trim() || roleInfo.sampleEmail,
      role,
      isDemo: true,
    };
    persistUser(demoUser, remember);
  };

  const registerCandidate = ({ name, email }: { name: string; email: string }) => {
    const demoCandidate: AuthUser = {
      id: 'demo-candidate-new',
      name: name.trim() || ROLE_CONFIGS.candidate.sampleUserName,
      email: email.trim(),
      role: 'candidate',
      isDemo: true,
    };
    persistUser(demoCandidate, true);
  };

  const switchDemoRole = (role: UserRole) => {
    const roleInfo = ROLE_CONFIGS[role];
    const nextUser: AuthUser = {
      id: `demo-${role}`,
      name: roleInfo.sampleUserName,
      email: roleInfo.sampleEmail,
      role,
      isDemo: true,
    };
    persistUser(nextUser, true);
  };

  const logout = () => {
    persistUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        registerCandidate,
        switchDemoRole,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
