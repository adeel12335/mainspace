const ALLOWED_HOSTS = new Set([
  "mainspaceadvisory.com",
  "www.mainspaceadvisory.com",
  "localhost",
  "127.0.0.1",
]);

// reCAPTCHA v3 has no box to tick, so the message says what happened instead.
export const CAPTCHA_MESSAGE = "Our spam check stopped this message. Please try again in a moment.";

type Verify =
  | { ok: true }
  | { ok: false; status: number; error: string };

/**
 * Checks a reCAPTCHA token with Google. The secret is read at runtime so a
 * build does not bake it into the server bundle.
 */
export async function verifyCaptcha(token: unknown): Promise<Verify> {
  const secret = process.env["RECAPTCHA_SECRET"];
  if (!secret) {
    return { ok: false, status: 500, error: "Something went wrong on our side. Please try again." };
  }
  const response = typeof token === "string" ? token.trim() : "";
  if (!response || response.length > 4000) {
    return { ok: false, status: 400, error: CAPTCHA_MESSAGE };
  }

  try {
    const result = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response }),
      signal: AbortSignal.timeout(8000),
    });
    const data = (await result.json()) as {
      success?: boolean;
      hostname?: string;
      score?: number;
      action?: string;
    };
    const hostOk = !data.hostname || ALLOWED_HOSTS.has(data.hostname);
    const scoreOk = typeof data.score !== "number" || data.score >= 0.5;
    const actionOk =
      typeof data.action !== "string" ||
      data.action === "" ||
      data.action === "homepage" ||
      data.action === "contact" ||
      data.action === "notability";
    if (data.success === true && hostOk && scoreOk && actionOk) return { ok: true };
  } catch {
    return { ok: false, status: 500, error: "Something went wrong on our side. Please try again." };
  }
  return { ok: false, status: 400, error: CAPTCHA_MESSAGE };
}
