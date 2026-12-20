import "server-only";
import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

export const dbConfigured = Boolean(url && key);

/* The secret key has full access, so this file must only ever run on the server ("server-only" enforces that).
   `revalidate` caches public pages for that many seconds; without it every call reads the database. */
export function db(revalidate?: number) {
  if (!url || !key) throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY are not set");
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => fetch(input, { ...init, ...(revalidate ? { next: { revalidate } } : { cache: "no-store" }) }) },
  });
}
