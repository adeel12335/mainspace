"use client";

import { useRef, useState } from "react";

import { CAPTCHA_FAILED, getCaptchaToken, preloadCaptcha } from "@/components/RecaptchaField";
import { toast } from "@/components/Toaster";
import { submitInquiry } from "@/lib/submit-inquiry";
import { track } from "@/lib/track";
import { EMAIL } from "@/lib/site";

const MESSAGES = {
  email: "Please add your email so we can reply.",
  message: "Please tell us how we can help.",
} as const;

type Field = keyof typeof MESSAGES;

const TOPICS = ["New article", "Correction", "Monitoring", "Training", "Something else"];

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const [invalid, setInvalid] = useState<Field[]>([]);
  const [alert, setAlert] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const [mailto, setMailto] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [received, setReceived] = useState(false);


  const clear = (name: Field) => setInvalid((prev) => prev.filter((f) => f !== name));

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAlert(null);
    setFailed(false);

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const failures: Field[] = [];

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) failures.push("email");
    if (!message) failures.push("message");

    if (failures.length) {
      setInvalid(failures);
      toast({
        tone: "err",
        title: "Check the form",
        text: failures.map((field) => MESSAGES[field]).join(" "),
      });
      formRef.current
        ?.querySelector<HTMLElement>(
          `[data-field="${failures[0]}"] input, [data-field="${failures[0]}"] textarea`,
        )
        ?.focus();
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const topic = String(data.get("topic") ?? "Something else");
    const org = String(data.get("organisation") ?? "").trim();
    const lines = [`Name: ${name || "not given"}`, `Reply email: ${email}`];
    if (org) lines.push(`Organisation: ${org}`);
    lines.push(`What they need: ${topic}`, "", message);
    const body = lines.join("\n");

    setSending(true);
    const captcha = await getCaptchaToken("contact");
    // No token means the spam check couldn't run; offer the email route as for any failure.
    const saved = !captcha
      ? { ok: false as const, error: CAPTCHA_FAILED }
      : await submitInquiry({
          kind: "contact",
          name,
          email,
          organisation: org,
          topic,
          message: body,
          website: String(data.get("website") ?? ""),
          captcha,
        });
    setSending(false);

    if (!saved.ok) {
      setFailed(true);
      setAlert(saved.error);
      setDraft(body);
      setMailto(
        `mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${topic}`)}` +
          `&body=${encodeURIComponent(body.split("\n").join("\r\n"))}`,
      );
      toast({ tone: "err", title: "Not sent", text: saved.error });
      return;
    }

    track("generate_lead", { form_name: "contact" });
    setInvalid([]);
    setReceived(true);
    toast({
      tone: "ok",
      title: "Message received",
      text: "We'll reply within a few hours, to the email you gave us.",
    });
    window.setTimeout(() => doneRef.current?.focus(), 0);
  };

  const copy = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Copied.");
    } catch {
      setStatus("Select the message above and use your device's copy command.");
    }
  };

  const bad = (f: Field) => (invalid.includes(f) ? "field-group is-invalid" : "field-group");

  return (
    <div className="panel reveal">
      {(alert || failed) && (
        <div className="form-alert is-on" role="alert">
          {failed ? (
            <span>
              {alert ?? "Something went wrong on our side. Please try again."} You can also email us
              at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </span>
          ) : (
            alert
          )}
        </div>
      )}

      <form
        onFocus={preloadCaptcha}
        onPointerDown={preloadCaptcha} ref={formRef} onSubmit={onSubmit} hidden={draft !== null || received} noValidate>
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="c-website">Website</label>
          <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="form-row">
          <div className="field-group">
            <label htmlFor="c-name">Name</label>
            <input id="c-name" name="name" autoComplete="name" maxLength={140} />
          </div>
          <div className={bad("email")} data-field="email">
            <label htmlFor="c-email">
              Email <span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id="c-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              onInput={() => clear("email")}
            />
            <p className="field-error">{MESSAGES.email}</p>
          </div>
        </div>

        <div className="field-group">
          <label htmlFor="c-org">
            Organisation <span className="optional">(optional)</span>
          </label>
          <input id="c-org" name="organisation" autoComplete="organization" maxLength={180} />
        </div>

        <div className="field-group">
          <label htmlFor="c-topic">What can we help with?</label>
          <select id="c-topic" name="topic" defaultValue={TOPICS[0]}>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className={bad("message")} data-field="message">
          <label htmlFor="c-message">
            Message <span className="req" aria-hidden="true">*</span>
          </label>
          <textarea
            id="c-message"
            name="message"
            rows={6}
            maxLength={4000}
            onInput={() => clear("message")}
          />
          <p className="field-error">{MESSAGES.message}</p>
        </div>

        <div className="form-actions">
          <button className="btn" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send message"} <i aria-hidden="true" />
          </button>
        </div>
      </form>

      <noscript>
        <p>
          This form needs JavaScript. You can write to us at{" "}
          <a className="text-link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>{" "}
          instead.
        </p>
      </noscript>

      {received && (
        <div className="done">
          <span className="done-tick" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m4 12.5 5.5 5.5L20 7" />
            </svg>
          </span>
          <h2 ref={doneRef} tabIndex={-1}>
            Message received
          </h2>
          <p>We have your message and will reply within a few hours, to the email address you gave us. We have also sent you a confirmation email.</p>
        </div>
      )}

      {draft !== null && (
        <div className="done">
          <span className="done-tick" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m4 12.5 5.5 5.5L20 7" />
            </svg>
          </span>
          <h2 ref={doneRef} tabIndex={-1}>
            Check and send
          </h2>
          <p>
            Here is your message. Open it in your email app to send it to us, or copy it and send it
            yourself.
          </p>
          <div className="done-preview">
            <label htmlFor="c-draft">Message</label>
            <textarea id="c-draft" rows={10} readOnly value={draft} />
          </div>
          <div className="draft-actions">
            <a className="btn" href={mailto}>
              Open email app <i aria-hidden="true" />
            </a>
            <button className="btn btn--ghost" type="button" onClick={copy}>
              Copy
            </button>
            <button
              className="link-button"
              type="button"
              onClick={() => {
                setDraft(null);
                setStatus("");
              }}
            >
              Edit details
            </button>
          </div>
          <p className="status" role="status">
            {status}
          </p>
        </div>
      )}
    </div>
  );
}
