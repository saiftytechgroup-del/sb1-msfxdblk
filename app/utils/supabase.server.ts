import { createClient, type SupabaseClient } from "@supabase/supabase-js";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
/** Returns null if envs are missing so the build never crashes. */
export const admin: SupabaseClient | null =
  url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
export default admin;