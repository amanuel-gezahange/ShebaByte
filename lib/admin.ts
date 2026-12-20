import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/* One password protects /admin. Signing in stores a signed, expiring cookie; changing the password signs everyone out. */

const COOKIE = "sb_admin";
const HOURS = 12;
const password = process.env.ADMIN_PASSWORD ?? "";
export const adminConfigured = password.length >= 12;

const same = (a: string, b: string) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
const sign = (expires: number) => createHmac("sha256", password).update(`admin:${expires}`).digest("hex");

export const checkPassword = (given: string) => adminConfigured && same(given, password);

export async function startSession() {
  const expires = Date.now() + HOURS * 3600_000;
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/admin", maxAge: HOURS * 3600,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin() {
  if (!adminConfigured) return false;
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return Number(expires) > Date.now() && same(signature ?? "", sign(Number(expires)));
}
