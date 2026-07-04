import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { supabase, isSupabaseConfigured, SUPABASE_NOT_CONFIGURED_MESSAGE } from '../lib/supabase';
import type { Profile } from '../types/database';
import type { User } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  isSupabaseConfigured: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
}

const DEMO_USERS_KEY = 'soulSyncDemoUsers';
const DEMO_SESSION_KEY = 'soulSyncDemoSession';

interface DemoUserRecord {
  id: string;
  email: string;
  password: string;
  profile: Profile;
}

const getDemoUsers = (): Record<string, DemoUserRecord> => {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(DEMO_USERS_KEY) ?? '{}');
  } catch {
    return {};
  }
};

const saveDemoUsers = (users: Record<string, DemoUserRecord>) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
};

const getDemoSessionEmail = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(DEMO_SESSION_KEY);
};

const setDemoSessionEmail = (email: string | null) => {
  if (typeof window === 'undefined') return;
  if (email) localStorage.setItem(DEMO_SESSION_KEY, email);
  else localStorage.removeItem(DEMO_SESSION_KEY);
};

const makeDemoUser = (id: string, email: string, fullName: string): User => ({
  id,
  email,
  app_metadata: { provider: 'demo' },
  user_metadata: { full_name: fullName },
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  confirmed_at: new Date().toISOString(),
  last_sign_in_at: new Date().toISOString(),
} as unknown as User);

const makeDemoProfile = (id: string, fullName: string): Profile => ({
  id,
  full_name: fullName,
  avatar_url: '',
  phone: '',
  role: 'user',
  language: 'en',
  theme: 'light',
  referral_code: `DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
  referred_by: '',
  reward_points: 120,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
});

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const saveProfileToDemoUser = (updatedProfile: Profile) => {
    const users = getDemoUsers();
    const email = Object.keys(users).find((key) => users[key].id === updatedProfile.id);
    if (!email) return;
    users[email].profile = updatedProfile;
    saveDemoUsers(users);
  };

  const fetchProfile = async (userId: string) => {
    if (!isSupabaseConfigured) {
      const users = getDemoUsers();
      const record = Object.values(users).find((item) => item.id === userId);
      setProfile(record?.profile ?? null);
      return;
    }
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
    setProfile(data);
  };

  useEffect(() => {
    if (!isSupabaseConfigured) {
      const sessionEmail = getDemoSessionEmail();
      const users = getDemoUsers();
      const record = sessionEmail ? users[sessionEmail] : undefined;
      if (record) {
        setUser(makeDemoUser(record.id, record.email, record.profile.full_name));
        setProfile(record.profile);
      }
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        (async () => { await fetchProfile(session.user.id); })();
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!isSupabaseConfigured) {
      const users = getDemoUsers();
      const record = users[email.toLowerCase()];
      if (!record || record.password !== password) {
        return { error: 'Invalid email or password for demo mode.' };
      }
      const demoUser = makeDemoUser(record.id, record.email, record.profile.full_name);
      setUser(demoUser);
      setProfile(record.profile);
      setDemoSessionEmail(record.email);
      return { error: null };
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message ?? null };
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    if (!isSupabaseConfigured) {
      const users = getDemoUsers();
      const emailKey = email.toLowerCase();
      if (users[emailKey]) {
        return { error: 'A demo account with this email already exists.' };
      }
      const id = `demo_${Math.random().toString(36).slice(2, 10)}`;
      const profile = makeDemoProfile(id, fullName);
      users[emailKey] = { id, email: emailKey, password, profile };
      saveDemoUsers(users);
      const demoUser = makeDemoUser(id, emailKey, fullName);
      setUser(demoUser);
      setProfile(profile);
      setDemoSessionEmail(emailKey);
      return { error: null };
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    return { error: error?.message ?? null };
  };

  const signOut = async () => {
    if (!isSupabaseConfigured) {
      setDemoSessionEmail(null);
      setUser(null);
      setProfile(null);
      return;
    }
    await supabase.auth.signOut();
    setProfile(null);
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return;
    if (!isSupabaseConfigured) {
      const updatedProfile = { ...profile, ...updates } as Profile;
      setProfile(updatedProfile);
      saveProfileToDemoUser(updatedProfile);
      return;
    }
    const { data } = await supabase.from('profiles').update(updates).eq('id', user.id).select().maybeSingle();
    if (data) setProfile(data);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, isSupabaseConfigured, signIn, signUp, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
