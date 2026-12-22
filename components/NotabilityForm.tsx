"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { CAPTCHA_FAILED, getCaptchaToken, preloadCaptcha } from "@/components/RecaptchaField";
import { toast } from "@/components/Toaster";
import { submitInquiry } from "@/lib/submit-inquiry";
import { track } from "@/lib/track";
import { EMAIL } from "@/lib/site";

/**
 * The form stores the enquiry, then confirms. If storing it fails, the same
 * text can still be opened in the visitor's own email app.
 */

const MESSAGES = {
  email: "Please add your email so we can reply.",
  subject: "Please tell us who or what the article would be about.",
  existingLink: "That link doesn't look right. Please check it and try again.",
  coverage: "That link doesn't look right. Please check it and try again.",
  consent: "Please confirm this before sending.",
} as const;

type Field = keyof typeof MESSAGES;

/** null for empty, false for unusable, otherwise the tidied URL. */
function tidyUrl(value: FormDataEntryValue | null): string | null | false {
  const raw = String(value ?? "").trim();
  if (!raw) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    return url.hostname.includes(".") ? url.href : false;
  } catch {
    return false;
  }
}

const TYPES = ["Company", "Person", "Academic", "Author or artist", "Nonprofit", "Other"];
const EXISTING = ["Yes", "No", "Not sure"];

export function NotabilityForm() {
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


  const clear = (name: string) =>
    setInvalid((prev) => prev.filter((f) => f !== (name as Field)));

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAlert(null);
    setFailed(false);

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const failures: Field[] = [];

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) failures.push("email");
    if (!subject) failures.push("subject");

    const existingLink = tidyUrl(data.get("existingLink"));
    if (existingLink === false) failures.push("existingLink");

    const coverage: string[] = [];
    let badCoverage = false;
    String(data.get("coverage") ?? "")
      .split(/\r?\n/)
      .forEach((line) => {
        const tidy = tidyUrl(line);
        if (tidy === false) badCoverage = true;
        else if (tidy) coverage.push(tidy);
      });
    if (badCoverage) failures.push("coverage");

    if (!data.get("consent")) failures.push("consent");

    if (failures.length) {
      setInvalid(failures);
      toast({
        tone: "err",
        title: "Check the form",
        text: failures.map((field) => MESSAGES[field]).join(" "),
      });
      formRef.current
        ?.querySelector<HTMLElement>(`[data-field="${failures[0]}"] input, [data-field="${failures[0]}"] textarea`)
        ?.focus();
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const lines = [
      "Notability check request",
      "",
      `Name: ${name || "not given"}`,
      `Reply email: ${email}`,
      `Subject of the article: ${subject}`,
      `Type: ${data.get("type") ?? "not given"}`,
      `Existing article or draft: ${data.get("existing") ?? "not given"}`,
    ];
    if (existingLink) lines.push(`Link to it: ${existingLink}`);

    if (coverage.length) {
      lines.push("", `Best coverage (${coverage.length}):`);
      coverage.slice(0, 10).forEach((link, i) => lines.push(`${i + 1}. ${link}`));
      if (coverage.length > 10) {
        lines.push(`(${coverage.length - 10} more links were left out; the form asks for ten.)`);
      }
    }

    const notes = String(data.get("notes") ?? "").trim();
    if (notes) lines.push("", "Anything else:", notes);

    const heard = String(data.get("heardFrom") ?? "").trim();
    if (heard) lines.push("", `Heard about us from: ${heard}`);

    lines.push(
      "",
      "I understand that Mainspace Advisory can't guarantee that Wikipedia will publish an article.",
    );

    const body = lines.join("\n");
    setSending(true);
    const captcha = await getCaptchaToken("notability");
    // No token means the spam check couldn't run; offer the email route as for any failure.
    const saved = !captcha
      ? { ok: false as const, error: CAPTCHA_FAILED }
      : await submitInquiry({
          kind: "notability",
          name,
          email,
          subject,
          message: body,
          website: String(data.get("website") ?? ""),
          payload: {
            type: String(data.get("type") ?? ""),
            existing: String(data.get("existing") ?? ""),
            existingLink: existingLink || "",
            coverage: coverage.slice(0, 10),
            notes,
            heardFrom: heard,
          },
          captcha,
        });
    setSending(false);

    if (!saved.ok) {
      setFailed(true);
      setAlert(saved.error);
      setDraft(body);
      setMailto(
        `mailto:${EMAIL}?subject=${encodeURIComponent(`Notability check: ${subject}`)}` +
          `&body=${encodeURIComponent(body.split("\n").join("\r\n"))}`,
      );
      toast({ tone: "err", title: "Not sent", text: saved.error });
      return;
    }

    track("generate_lead", { form_name: "notability_check" });
    setInvalid([]);
    setReceived(true);
    toast({
      tone: "ok",
      title: "Check received",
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
          <label htmlFor="nc-website">Website</label>
          <input id="nc-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="form-row">
          <div className="field-group">
            <label htmlFor="nc-name">Your name</label>
            <input id="nc-name" name="name" autoComplete="name" maxLength={140} />
          </div>
          <div className={bad("email")} data-field="email">
            <label htmlFor="nc-email">
              Email <span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id="nc-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              onInput={() => clear("email")}
            />
            <p className="field-error">{MESSAGES.email}</p>
          </div>
        </div>

        <div className={bad("subject")} data-field="subject">
          <label htmlFor="nc-subject">
            Who or what is the article about? <span className="req" aria-hidden="true">*</span>
          </label>
          <input id="nc-subject" name="subject" maxLength={180} onInput={() => clear("subject")} />
          <p className="field-error">{MESSAGES.subject}</p>
        </div>

        <fieldset className="field-group">
          <legend>Type</legend>
          <div className="choice">
            {TYPES.map((t, i) => (
              <label key={t}>
                <input type="radio" name="type" value={t} defaultChecked={i === 0} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="field-group">
          <legend>Is there already a Wikipedia article or draft?</legend>
          <div className="choice">
            {EXISTING.map((t) => (
              <label key={t}>
                <input type="radio" name="existing" value={t} defaultChecked={t === "Not sure"} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={bad("existingLink")} data-field="existingLink">
          <label htmlFor="nc-existing-link">Link to the article or draft, if there is one</label>
          <input
            id="nc-existing-link"
            name="existingLink"
            type="url"
            inputMode="url"
            maxLength={500}
            placeholder="https://en.wikipedia.org/wiki/..."
            onInput={() => clear("existingLink")}
          />
          <p className="field-error">{MESSAGES.existingLink}</p>
        </div>

        <div className={bad("coverage")} data-field="coverage">
          <label htmlFor="nc-coverage">The best coverage about the subject (up to ten links)</label>
          <textarea
            id="nc-coverage"
            name="coverage"
            rows={6}
            maxLength={4000}
            placeholder="One link per line."
            onInput={() => clear("coverage")}
          />
          <p className="field-hint">
            One link per line. Articles written about the subject, not by the subject.
          </p>
          <p className="field-error">{MESSAGES.coverage}</p>
        </div>

        <div className="field-group">
          <label htmlFor="nc-notes">
            Anything else we should know <span className="optional">(optional)</span>
          </label>
          <textarea id="nc-notes" name="notes" rows={3} maxLength={3000} />
        </div>

        <div className="field-group">
          <label htmlFor="nc-source">
            How did you hear about us? <span className="optional">(optional)</span>
          </label>
          <input id="nc-source" name="heardFrom" maxLength={180} />
        </div>

        <div className={bad("consent")} data-field="consent">
          <label className="consent" htmlFor="nc-consent">
            <input
              id="nc-consent"
              name="consent"
              type="checkbox"
              onChange={() => clear("consent")}
            />
            <span>
              I understand that Mainspace Advisory can&apos;t guarantee that Wikipedia will publish
              an article.
            </span>
          </label>
          <p className="field-error">{MESSAGES.consent}</p>
        </div>

        <div className="form-actions">
          <button className="btn" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send"} <i aria-hidden="true" />
          </button>
        </div>

        <p className="form-foot">
          We&apos;ll reply within a few hours. We don&apos;t share what you send us. If we work together, Wikipedia&apos;s rules require
          us to name you as our client on Wikipedia, and we&apos;ll remind you before that happens.
        </p>
      </form>

      <noscript>
        <p>
          This form needs JavaScript. You can email your notability check straight to{" "}
          <Link className="text-link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </Link>{" "}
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
            Check received
          </h2>
          <p>We have your notability check and will reply within a few hours, to the email address you gave us. We have also sent you a confirmation email.</p>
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
            Here is your notability check. Open it in your email app to send it to us, or copy it and
            send it yourself.
          </p>
          <div className="done-preview">
            <label htmlFor="nc-draft">Message</label>
            <textarea id="nc-draft" rows={12} readOnly value={draft} />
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
