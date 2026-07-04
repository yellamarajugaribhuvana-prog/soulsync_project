import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
export const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export const SUPABASE_NOT_CONFIGURED_MESSAGE = 'Supabase is not configured. Copy .env.example to .env and set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.';

const noopQuery = {
  select: () => noopQuery,
  eq: () => noopQuery,
  order: () => noopQuery,
  limit: () => noopQuery,
  insert: () => noopQuery,
  update: () => noopQuery,
  delete: () => noopQuery,
  maybeSingle: async () => ({ data: null, error: { message: SUPABASE_NOT_CONFIGURED_MESSAGE } }),
  single: async () => ({ data: null, error: { message: SUPABASE_NOT_CONFIGURED_MESSAGE } }),
};

const createDummySupabase = () => ({
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signInWithPassword: async () => ({ data: null, error: { message: SUPABASE_NOT_CONFIGURED_MESSAGE } }),
    signUp: async () => ({ data: null, error: { message: SUPABASE_NOT_CONFIGURED_MESSAGE } }),
    signOut: async () => ({ error: null }),
  },
  from: () => noopQuery,
}) as any;

export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : createDummySupabase();
