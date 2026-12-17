import { createHmac, timingSafeEqual } from "crypto";

const COOKIE = "ms_admin";
const TWELVE_HOURS = 60 * 60 * 12;

function env(name: string): string {
  return process.env[name] ?? "";
}

export function adminConfigured(): boolean {
  return Boolean(env("ADMIN_PASSWORD") && env("ADMIN_SECRET"));
}

export function sessionToken(generation: number): string {
  const exp = Date.now() + TWELVE_HOURS * 1000;
  const payload = `ok.${exp}.${generation}`;
  const sig = createHmac("sha256", env("ADMIN_SECRET")).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function sessionValid(token: string | undefined, generation: number): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 4) return false;
  const [mark, exp, gen, sig] = parts;
  if (mark !== "ok" || Number(exp) < Date.now() || Number(gen) !== generation) return false;
  const expected = createHmac("sha256", env("ADMIN_SECRET")).update(`${mark}.${exp}.${gen}`).digest("hex");
  const given = Buffer.from(sig);
  const stored = Buffer.from(expected);
  if (given.length !== stored.length) return false;
  return timingSafeEqual(given, stored);
}

export const ADMIN_COOKIE = COOKIE;
export const ADMIN_MAX_AGE = TWELVE_HOURS;
