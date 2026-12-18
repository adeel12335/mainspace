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

let loading: Promise<void> | null = null;

function loadRecaptcha(): Promise<void> {
  if (window.grecaptcha?.execute) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>("script[data-recaptcha='1']");
    const script = existing ?? document.createElement("script");
    const done = () => {
      if (window.grecaptcha?.execute) resolve();
      else reject(new Error("reCAPTCHA did not load"));
    };
    script.addEventListener("load", done, { once: true });
    script.addEventListener("error", () => reject(new Error("reCAPTCHA did not load")), { once: true });
    if (!existing) {
      script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
      script.async = true;
      script.dataset.recaptcha = "1";
      document.head.appendChild(script);
    }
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
    return await new Promise((resolve) => {
      grecaptcha.ready(() => {
        grecaptcha.execute(RECAPTCHA_SITE_KEY, { action }).then(resolve).catch(() => resolve(""));
      });
    });
  } catch {
    return "";
  }
}
