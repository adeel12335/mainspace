"use client";

import { RECAPTCHA_SITE_KEY } from "@/lib/site";

type Grecaptcha = {
  ready: (callback: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

/** Shown when the spam check cannot run in the visitor's browser. */
export const CAPTCHA_FAILED =
  "Our spam check didn't load, so this wasn't sent. Please try again in a moment.";

/** How long to wait for Google before giving up, so the button never sticks on "Sending". */
const WAIT_MS = 12000;

let loading: Promise<void> | null = null;

function loadRecaptcha(): Promise<void> {
  if (window.grecaptcha?.ready) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise<void>((resolve, reject) => {
    // A script tag that already failed can't load again, so start with a fresh one.
    document.querySelector("script[data-recaptcha='1']")?.remove();
    const script = document.createElement("script");
    const timer = window.setTimeout(() => reject(new Error("reCAPTCHA timed out")), WAIT_MS);
    script.addEventListener(
      "load",
      () => {
        window.clearTimeout(timer);
        // api.js defines ready() at once; execute() arrives a moment later,
        // which is why getCaptchaToken waits on ready() before calling it.
        if (window.grecaptcha?.ready) resolve();
        else reject(new Error("reCAPTCHA did not load"));
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => {
        window.clearTimeout(timer);
        reject(new Error("reCAPTCHA did not load"));
      },
      { once: true },
    );
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
    script.async = true;
    script.dataset.recaptcha = "1";
    document.head.appendChild(script);
  }).catch((error) => {
    // Forget the failure, so the next try (a second click on Send) loads it again.
    loading = null;
    throw error;
  });
  return loading;
}

/**
 * Loads the reCAPTCHA script. Forms call this when someone first focuses or
 * taps them, not when the page opens: the script is about 880 KB and only a
 * visitor who is about to send needs it. getCaptchaToken still loads it on
 * send if this never ran.
 */
export function preloadCaptcha(): void {
  void loadRecaptcha().catch(() => undefined);
}

/** Asks Google for a token. Returns an empty string when the check cannot run. */
export async function getCaptchaToken(action: "homepage" | "contact" | "notability"): Promise<string> {
  try {
    await loadRecaptcha();
    const grecaptcha = window.grecaptcha;
    if (!grecaptcha) return "";
    return await new Promise<string>((resolve) => {
      const timer = window.setTimeout(() => resolve(""), WAIT_MS);
      const finish = (token: string) => {
        window.clearTimeout(timer);
        resolve(token);
      };
      grecaptcha.ready(() => {
        grecaptcha.execute(RECAPTCHA_SITE_KEY, { action }).then(finish).catch(() => finish(""));
      });
    });
  } catch {
    return "";
  }
}
