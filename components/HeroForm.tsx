"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

export const HANDOFF_KEY = "mainspace:notability-start";

/**
 * The short front door. It takes the three things we always need, stores them
 * for the full form to pick up and sends the visitor there.
 *
 * The handoff goes through sessionStorage rather than the URL on purpose: a
 * name and an email are personal data and have no business in a query string,
 * a browser history entry or a server log.
 */
export function HeroForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [invalid, setInvalid] = useState<string[]>([]);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();

    const failures: string[] = [];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) failures.push("email");
    if (!subject) failures.push("subject");

    if (failures.length) {
      setInvalid(failures);
      formRef.current
        ?.querySelector<HTMLElement>(`[data-field="${failures[0]}"] input`)
        ?.focus();
      return;
    }

    try {
      sessionStorage.setItem(HANDOFF_KEY, JSON.stringify({ name, email, subject }));
    } catch {
      /* private mode: the full form simply starts empty */
    }
    router.push("/notability-check");
  };

  const clear = (field: string) => setInvalid((prev) => prev.filter((f) => f !== field));
  const bad = (f: string) => (invalid.includes(f) ? "field-group is-invalid" : "field-group");

  return (
    <div className="hero-form form-card" id="start-check" tabIndex={-1}>
      <div className="hero-form-head">
        <h2 id="hero-form-title">Check if you qualify</h2>
        <p>Start here. You can add sources in the next step.</p>
      </div>

      <form ref={formRef} aria-labelledby="hero-form-title" onSubmit={onSubmit} noValidate>
        <div className="field-group">
          <label htmlFor="hf-name">Your name</label>
          <input id="hf-name" name="name" autoComplete="name" maxLength={140} />
        </div>

        <div className={bad("email")} data-field="email">
          <label htmlFor="hf-email">
            Email <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="hf-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={invalid.includes("email")}
            aria-describedby={invalid.includes("email") ? "hf-email-error" : undefined}
            onInput={() => clear("email")}
          />
          <p className="field-error" id="hf-email-error">Please add your email so we can reply.</p>
        </div>

        <div className={bad("subject")} data-field="subject">
          <label htmlFor="hf-subject">
            Who or what is the article about? <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="hf-subject"
            name="subject"
            maxLength={180}
            required
            aria-invalid={invalid.includes("subject")}
            aria-describedby={invalid.includes("subject") ? "hf-subject-error" : undefined}
            onInput={() => clear("subject")}
          />
          <p className="field-error" id="hf-subject-error">Please tell us who or what the article would be about.</p>
        </div>

        <button className="btn btn--block" type="submit">
          Start the check <i aria-hidden="true" />
        </button>
        <p className="hero-form-foot">
Nothing is sent until you review your details.
        </p>
      </form>
    </div>
  );
}
