import { createHmac, timingSafeEqual } from "crypto";

const COOKIE = "ms_admin";
const TWELVE_HOURS = 60 * 60 * 12;

function env(name: string): string {
  return process.env[name] ?? "";
}

export function adminConfigured(): boolean {
  return Boolean(env("ADMIN_PASSWORD") && env("ADMIN_SECRET"));
}

export function passwordMatches(input: string): boolean {
  const expected = env("ADMIN_PASSWORD");
  const given = Buffer.from(input);
  const stored = Buffer.from(expected);
  if (!expected || given.length !== stored.length) return false;
  return timingSafeEqual(given, stored);
}

export function sessionToken(): string {
  const exp = Date.now() + TWELVE_HOURS * 1000;
  const payload = `ok.${exp}`;
  const sig = createHmac("sha256", env("ADMIN_SECRET")).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function sessionValid(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [mark, exp, sig] = parts;
  if (mark !== "ok" || Number(exp) < Date.now()) return false;
  const expected = createHmac("sha256", env("ADMIN_SECRET")).update(`${mark}.${exp}`).digest("hex");
  const given = Buffer.from(sig);
  const stored = Buffer.from(expected);
  if (given.length !== stored.length) return false;
  return timingSafeEqual(given, stored);
}

export const ADMIN_COOKIE = COOKIE;
export const ADMIN_MAX_AGE = TWELVE_HOURS;
