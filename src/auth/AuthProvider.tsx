import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import type { Business, Profile } from '@/types/auth';
import {
  AuthContext,
  type AuthResult,
  type SignUpInput,
} from './authContext';

function toAuthErrorMessage(message: string): string {
  if (/failed to fetch|networkerror|fetch failed/i.test(message)) {
    return 'Network error. Please check your connection and try again.';
  }
  if (/invalid login credentials/i.test(message)) {
    return 'Invalid email or password.';
  }
  if (/user already registered/i.test(message)) {
    return 'An account with this email already exists. Try signing in.';
  }
  if (/password/i.test(message) && /at least|should be|too weak/i.test(message)) {
    return 'Your password is too weak. Use at least 6 characters.';
  }
  if (/rate limit/i.test(message)) {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  return message;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const loadingDataRef = useRef(false);

  const loadUserData = useCallback(async (user: User) => {
    if (loadingDataRef.current) return;
    loadingDataRef.current = true;
    try {
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('id, business_id, full_name, role, created_at')
        .eq('id', user.id)
        .maybeSingle();

      if (profileError) {
        setProfile(null);
        return;
      }

      if (profileData) {
        setProfile(profileData as Profile);
        const { data: businessData } = await supabase
          .from('businesses')
          .select('id, name, created_at')
          .eq('id', (profileData as Profile).business_id)
          .maybeSingle();
        setBusiness((businessData as Business) ?? null);
      } else {
        setProfile(null);
        setBusiness(null);
      }
    } finally {
      loadingDataRef.current = false;
    }
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (!data.session) {
        setLoading(false);
      } else {
        void loadUserData(data.session.user).finally(() => setLoading(false));
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession);
      if (event === 'SIGNED_OUT' || !nextSession) {
        setProfile(null);
        setBusiness(null);
        setLoading(false);
        return;
      }
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        void loadUserData(nextSession.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [loadUserData]);

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) return { success: false, error: toAuthErrorMessage(error.message) };
        if (data.session) await loadUserData(data.session.user);
        return { success: true, needsEmailConfirmation: false };
      } catch (err) {
        return {
          success: false,
          error: toAuthErrorMessage(
            err instanceof Error ? err.message : 'Unexpected error.'
          ),
        };
      }
    },
    [loadUserData]
  );

  const signUp = useCallback(
    async (input: SignUpInput): Promise<AuthResult> => {
      try {
        const { data, error } = await supabase.auth.signUp({
          email: input.email,
          password: input.password,
          options: {
            data: {
              full_name: input.fullName,
              business_name: input.businessName,
            },
          },
        });
        if (error) return { success: false, error: toAuthErrorMessage(error.message) };
        // When email confirmation is enabled, session is null until verified.
        return {
          success: true,
          needsEmailConfirmation: data.session === null,
        };
      } catch (err) {
        return {
          success: false,
          error: toAuthErrorMessage(
            err instanceof Error ? err.message : 'Unexpected error.'
          ),
        };
      }
    },
    []
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setProfile(null);
    setBusiness(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        profile,
        business,
        loading,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
