import { createContext, useContext } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import type { Business, Profile } from '@/types/auth';

export interface SignUpInput {
  fullName: string;
  businessName: string;
  email: string;
  password: string;
}

export type AuthResult =
  | { success: true; needsEmailConfirmation: boolean }
  | { success: false; error: string };

export interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  business: Business | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (input: SignUpInput) => Promise<AuthResult>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
