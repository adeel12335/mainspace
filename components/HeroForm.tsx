"use client";

import { useRef, useState } from "react";

import { toast } from "@/components/Toaster";
import { submitInquiry } from "@/lib/submit-inquiry";
import { EMAIL } from "@/lib/site";

const MESSAGES = {
  email: "Please add your email so we can reply.",
  subject: "Please tell us who or what the article would be about.",
} as const;

type Field = keyof typeof MESSAGES;

/**
 * The homepage check. It saves the enquiry here. The longer form is still
 * available for people who already have links to send.
 */
export function HeroForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const [invalid, setInvalid] = useState<Field[]>([]);
  const [sending, setSending] = useState(false);
  const [received, setReceived] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  const clear = (field: Field) => setInvalid((prev) => prev.filter((item) => item !== field));
  const bad = (field: Field) => (invalid.includes(field) ? "field-group is-invalid" : "field-group");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFailed(null);

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const failures: Field[] = [];

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) failures.push("email");
    if (!subject) failures.push("subject");

    if (failures.length) {
      setInvalid(failures);
      toast({
        tone: "err",
        title: "Check the form",
        text: failures.map((field) => MESSAGES[field]).join(" "),
      });
      formRef.current?.querySelector<HTMLElement>(`[data-field="${failures[0]}"] input`)?.focus();
      return;
    }

    const message = [
      "Notability check request",
      "",
      `Name: ${name || "not given"}`,
      `Reply email: ${email}`,
      `Subject of the article: ${subject}`,
      "",
      "Sent from the homepage form.",
    ].join("\n");

    setSending(true);
    const saved = await submitInquiry({
      kind: "notability",
      name,
      email,
      subject,
      message,
      website: String(data.get("website") ?? ""),
      payload: { source: "homepage" },
    });
    setSending(false);

    if (!saved.ok) {
      setFailed(saved.error);
      toast({ tone: "err", title: "Not sent", text: saved.error });
      return;
    }

    setInvalid([]);
    setReceived(true);
    toast({
      tone: "ok",
      title: "Check received",
      text: "We'll reply to the email you gave us. The assessment is free.",
    });
    window.setTimeout(() => doneRef.current?.focus(), 0);
  };

  if (received) {
    return (
      <div className="hero-form form-card" id="start-check" tabIndex={-1}>
        <div className="done">
          <span className="done-tick" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m4 12.5 5.5 5.5L20 7" />
            </svg>
          </span>
          <h2 ref={doneRef} tabIndex={-1}>
            Check received
          </h2>
          <p>We have your check and will reply to the email you gave us. The assessment is free.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="hero-form form-card" id="start-check" tabIndex={-1}>
      <div className="hero-form-head">
        <h2 id="hero-form-title">Check if you qualify</h2>
        <p>The assessment is free. We reply to the email you give us.</p>
      </div>

      <form ref={formRef} aria-labelledby="hero-form-title" onSubmit={onSubmit} noValidate>
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="hf-website">Website</label>
          <input id="hf-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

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
          <p className="field-error" id="hf-email-error">
            {MESSAGES.email}
          </p>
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
          <p className="field-error" id="hf-subject-error">
            {MESSAGES.subject}
          </p>
        </div>

        {failed && (
          <div className="form-alert is-on" role="alert">
            <span>
              {failed} You can also email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </span>
          </div>
        )}

        <button className="btn btn--block" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Send the check"} <i aria-hidden="true" />
        </button>
        <p className="hero-form-foot">We don&apos;t share what you send us.</p>
      </form>
    </div>
  );
}
