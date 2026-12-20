import "server-only";
import { headers } from "next/headers";

// Simple per-instance rate limit (best-effort spam protection): `max` tries per 10 minutes per IP address.
const hits = new Map<string, number[]>();

export async function tooMany(action: string, max = 5) {
  const h = await headers();
  const key = `${action}:${(h.get("x-forwarded-for") ?? "unknown").split(",")[0].trim()}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}
