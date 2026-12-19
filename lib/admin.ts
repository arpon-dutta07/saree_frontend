import { createHash, createHmac, timingSafeEqual } from "crypto";

// One shared password (ADMIN_PASSWORD) guards /admin. The cookie holds a
// value derived from it, so changing the password signs everyone out.

export const ADMIN_COOKIE = "aarohi-admin";

export const adminReady = () => Boolean(process.env.ADMIN_PASSWORD);

export const adminToken = () =>
  createHmac("sha256", process.env.ADMIN_PASSWORD ?? "").update("aarohi-admin").digest("hex");

export function passwordMatches(input: string) {
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(process.env.ADMIN_PASSWORD ?? "").digest();
  return adminReady() && timingSafeEqual(a, b);
}

export function isAdmin(cookieValue: string | undefined) {
  if (!adminReady() || !cookieValue) return false;
  const a = Buffer.from(cookieValue);
  const b = Buffer.from(adminToken());
  return a.length === b.length && timingSafeEqual(a, b);
}
