import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * FUNCHATGAMING — Supabase client (Phase 1 foundation only).
 *
 * Uses ONLY the publishable key. Never import the service-role / secret key
 * in frontend code. Real auth / OAuth / publishing must wait for a
 * backend-capable host — GitHub Pages is static-only.
 *
 * When env vars are missing (default in this prototype), returns null so
 * the UI can show a clear "not configured" state instead of crashing.
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export function isSupabaseConfigured(): boolean {
  return supabaseUrl.length > 0 && supabaseKey.length > 0;
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, supabaseKey);
  }
  return cachedClient;
}

export function getSupabaseStatus(): { configured: boolean; urlHost: string } {
  let urlHost = "not set";
  try {
    urlHost = supabaseUrl ? new URL(supabaseUrl).host : "not set";
  } catch {
    urlHost = "invalid URL";
  }
  return { configured: isSupabaseConfigured(), urlHost };
}

/**
 * Builds the public Auth health endpoint for a Supabase project URL.
 * Returns null for empty or invalid URLs. Pure helper — unit tested.
 */
export function buildSupabaseHealthUrl(projectUrl: string): string | null {
  if (!projectUrl) return null;
  try {
    const parsed = new URL(projectUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return `${parsed.origin}/auth/v1/health`;
  } catch {
    return null;
  }
}

export type SupabaseProbeState = "not-configured" | "checking" | "online" | "offline";

/**
 * Real, read-only reachability probe (no auth, no data access).
 * Calls the public Auth health endpoint with the publishable key.
 */
export async function probeSupabase(signal?: AbortSignal): Promise<Exclude<SupabaseProbeState, "checking">> {
  const healthUrl = buildSupabaseHealthUrl(supabaseUrl);
  if (!healthUrl || !supabaseKey) return "not-configured";
  try {
    const response = await fetch(healthUrl, { headers: { apikey: supabaseKey }, signal, cache: "no-store" });
    return response.ok ? "online" : "offline";
  } catch {
    return "offline";
  }
}
