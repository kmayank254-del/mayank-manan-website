import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client using the public anon key.
 * Row Level Security on the database decides what this key may do
 * (for booking_requests: insert only, never read).
 */
export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
