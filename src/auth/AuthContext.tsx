import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { Database } from '@/lib/database.types';

export type AppRole = Database['public']['Tables']['users']['Row']['role'];

export type AppUser = {
  id: string;
  email: string;
  fullName: string;
  role: AppRole;
  isActive: boolean;
};

export type Permissions = {
  canView: boolean;
  canAdd: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canManageUsers: boolean;
};

export function permissionsForRole(role: AppRole | null, isActive: boolean): Permissions {
  if (!role || !isActive) return { canView: false, canAdd: false, canEdit: false, canDelete: false, canManageUsers: false };
  if (role === 'admin') return { canView: true, canAdd: true, canEdit: true, canDelete: true, canManageUsers: true };
  if (role === 'supervisor') return { canView: true, canAdd: true, canEdit: true, canDelete: false, canManageUsers: false };
  return { canView: true, canAdd: false, canEdit: false, canDelete: false, canManageUsers: false };
}

type AuthContextValue = {
  user: AppUser | null;
  permissions: Permissions;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

const publicUser: AppUser = {
  id: 'public-workspace',
  email: '',
  fullName: 'Administrator',
  role: 'admin',
  isActive: true,
};

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const value = useMemo<AuthContextValue>(() => ({
    user: publicUser,
    permissions: permissionsForRole(publicUser.role, publicUser.isActive),
    loading: false,
    signIn: async () => undefined,
    signUp: async () => undefined,
    signOut: async () => undefined,
  }), []);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthContextProvider');
  return context;
}
