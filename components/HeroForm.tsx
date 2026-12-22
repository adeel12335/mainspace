"use client";

import { useRef, useState } from "react";

import { CAPTCHA_FAILED, getCaptchaToken, preloadCaptcha } from "@/components/RecaptchaField";
import { toast } from "@/components/Toaster";
import { submitInquiry } from "@/lib/submit-inquiry";
import { track } from "@/lib/track";
import { EMAIL } from "@/lib/site";

const MESSAGES = {
  name: "Please add your name.",
  email: "Please add your email so we can reply.",
  phone: "Please add a phone number we can call.",
  case: "Please tell us about the case.",
} as const;

type Field = keyof typeof MESSAGES;

/**
 * The homepage check. Name, email, phone and the case are saved together.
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
    const phone = String(data.get("phone") ?? "").trim();
    const caseText = String(data.get("case") ?? "").trim();
    const failures: Field[] = [];

    if (!name) failures.push("name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) failures.push("email");
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15 || /[a-z]/i.test(phone)) failures.push("phone");
    if (!caseText) failures.push("case");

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

    const subject = caseText.split("\n")[0].slice(0, 180);
    const message = [
      "Notability check request",
      "",
      `Name: ${name}`,
      `Reply email: ${email}`,
      `Phone: ${phone}`,
      "",
      "Case:",
      caseText,
      "",
      "Sent from the homepage form.",
    ].join("\n");

    setSending(true);
    const captcha = await getCaptchaToken("homepage");
    if (!captcha) {
      setSending(false);
      const text = CAPTCHA_FAILED;
      setFailed(text);
      toast({ tone: "err", title: "Not sent", text });
      return;
    }
    const saved = await submitInquiry({
      kind: "notability",
      name,
      email,
      subject,
      message,
      website: String(data.get("website") ?? ""),
      payload: { source: "homepage", phone },
      captcha,
    });
    setSending(false);

    if (!saved.ok) {
      setFailed(saved.error);
      toast({ tone: "err", title: "Not sent", text: saved.error });
      return;
    }

    track("generate_lead", { form_name: "homepage_check" });
    setInvalid([]);
    setReceived(true);
    toast({
      tone: "ok",
      title: "Check received",
      text: "We'll reply within a few hours. The assessment is free.",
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
          <p>We have your check and will reply within a few hours, to the email you gave us. The assessment is free.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="hero-form form-card" id="start-check" tabIndex={-1}>
      <div className="hero-form-head">
        <h2 id="hero-form-title">Check if you qualify</h2>
        <p>The assessment is free. We reply within a few hours.</p>
      </div>

      <form
        onFocus={preloadCaptcha}
        onPointerDown={preloadCaptcha} ref={formRef} aria-labelledby="hero-form-title" onSubmit={onSubmit} noValidate>
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="hf-website">Website</label>
          <input id="hf-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className={bad("name")} data-field="name">
          <label htmlFor="hf-name">
            Name <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="hf-name"
            name="name"
            autoComplete="name"
            maxLength={140}
            required
            aria-invalid={invalid.includes("name")}
            aria-describedby={invalid.includes("name") ? "hf-name-error" : undefined}
            onInput={() => clear("name")}
          />
          <p className="field-error" id="hf-name-error">
            {MESSAGES.name}
          </p>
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

        <div className={`${bad("phone")} hero-span`} data-field="phone">
          <label htmlFor="hf-phone">
            Phone <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="hf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            required
            aria-invalid={invalid.includes("phone")}
            aria-describedby={invalid.includes("phone") ? "hf-phone-error" : undefined}
            onInput={() => clear("phone")}
          />
          <p className="field-error" id="hf-phone-error">
            {MESSAGES.phone}
          </p>
        </div>

        <div className={`${bad("case")} hero-span`} data-field="case">
          <label htmlFor="hf-case">
            Case <span className="req" aria-hidden="true">*</span>
          </label>
          <textarea
            id="hf-case"
            name="case"
            rows={4}
            maxLength={4000}
            required
            aria-invalid={invalid.includes("case")}
            aria-describedby={invalid.includes("case") ? "hf-case-error" : undefined}
            onInput={() => clear("case")}
          />
          <p className="field-error" id="hf-case-error">
            {MESSAGES.case}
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
