import nodemailer, { type Transporter } from "nodemailer";

import { EMAIL, LOCATION, PHONE, SITE, SITE_NAME, WHATSAPP } from "@/lib/site";

/**
 * The two emails an enquiry sends: a notification to the firm's inbox, and an
 * acknowledgement to the person who wrote. Templates are plain functions so
 * tests/inquiry-mail.test.ts can render and check every one of them.
 *
 * The acknowledgement goes to an address anyone can type into the form, so it
 * repeats nothing the sender wrote except a cleaned first name. Echoing the
 * message, subject or links back would let a stranger use this form to send
 * their own text to someone else's inbox.
 */

export type MailInquiry = {
  kind: "contact" | "notability";
  name: string | null;
  email: string;
  organisation: string | null;
  topic: string | null;
  subject: string | null;
  message: string;
  payload: Record<string, unknown> | null;
};

export type Mail = {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  headers?: Record<string, string>;
};

/** What the site promises everywhere: keep in step with the forms and FAQ. */
export const REPLY_TIME = "within a few hours";

const NAVY = "#081e35";
const BLUE = "#0b50e5";
const INK = "#1d2b3a";
const MUTED = "#5b6b7c";
const LINE = "#e3e8ef";
const TINT = "#f3f6fb";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * The first word of the name, letters only, or null. Anything that looks like
 * a link, an address or markup is dropped rather than cleaned, because a
 * greeting is not worth the risk of carrying someone else's text.
 */
export function firstName(name: string | null | undefined): string | null {
  if (!name) return null;
  const first = name.trim().split(/\s+/)[0] ?? "";
  if (!first || /[@/\\:.<>]|www|http/i.test(first)) return null;
  const clean = first.replace(/[^\p{L}\p{M}'’-]/gu, "").slice(0, 30);
  if (!/\p{L}/u.test(clean)) return null;
  return clean.charAt(0).toLocaleUpperCase() + clean.slice(1);
}

/**
 * Wikipedia user page links, read from WIKIPEDIA_USER_PAGES (comma or newline
 * separated). They are kept out of the repository on purpose: the firm sends
 * them to people who get in touch rather than publishing them. Only real
 * Wikipedia user pages are accepted.
 */
export function userPages(raw = process.env.WIKIPEDIA_USER_PAGES): string[] {
  if (!raw) return [];
  return raw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter((s) => /^https:\/\/[a-z-]+\.wikipedia\.org\/wiki\/User:[^\s/<>"']+$/i.test(s))
    .slice(0, 10);
}

function userPageLabel(url: string): string {
  const name = decodeURIComponent(url.split("/wiki/User:")[1] ?? "").replace(/_/g, " ");
  return name || url;
}

/* ------------------------------------------------------------------------ */
/* Shared HTML frame: table layout and inline styles, which is what email    */
/* clients reliably render. No images, so nothing is blocked or tracked.     */
/* ------------------------------------------------------------------------ */

function frame(opts: { preheader: string; body: string; footer: string }): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<title>${escapeHtml(SITE_NAME)}</title>
</head>
<body style="margin:0;padding:0;background:${TINT};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(opts.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${TINT};">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border:1px solid ${LINE};border-radius:12px;">
<tr><td style="background:${NAVY};border-radius:12px 12px 0 0;padding:22px 32px;">
<span style="font-family:${FONT};font-size:20px;font-weight:800;letter-spacing:-0.3px;color:#ffffff;">Mainspace</span>
<span style="font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:2.5px;color:#8db3ff;text-transform:uppercase;padding-left:6px;">Advisory</span>
</td></tr>
<tr><td style="padding:32px;font-family:${FONT};font-size:16px;line-height:1.6;color:${INK};">
${opts.body}
</td></tr>
<tr><td style="padding:20px 32px 28px;border-top:1px solid ${LINE};font-family:${FONT};font-size:13px;line-height:1.6;color:${MUTED};">
${opts.footer}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

function p(html: string): string {
  return `<p style="margin:0 0 16px;">${html}</p>`;
}

function button(href: string, label: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 24px;"><tr><td style="background:${BLUE};border-radius:8px;">
<a href="${escapeHtml(href)}" style="display:inline-block;padding:13px 22px;font-family:${FONT};font-size:15px;font-weight:700;color:#ffffff;text-decoration:none;">${escapeHtml(label)}</a>
</td></tr></table>`;
}

function link(href: string, label: string): string {
  return `<a href="${escapeHtml(href)}" style="color:${BLUE};text-decoration:underline;">${escapeHtml(label)}</a>`;
}

const SIGNATURE_TEXT = [`The ${SITE_NAME} team`, `${SITE.replace(/^https?:\/\//, "")} · Call ${PHONE} · WhatsApp ${WHATSAPP}`, LOCATION].join("\n");

const SIGNATURE_HTML = p(
  `The ${escapeHtml(SITE_NAME)} team<br><span style="color:${MUTED};font-size:14px;">${link(SITE + "/", SITE.replace(/^https?:\/\//, ""))} · Call ${escapeHtml(PHONE)}<br>WhatsApp ${escapeHtml(WHATSAPP)}<br>${escapeHtml(LOCATION)}</span>`,
);

/* ------------------------------------------------------------------------ */
/* 1. Acknowledgement to the person who wrote                                */
/* ------------------------------------------------------------------------ */

export function acknowledgementMail(inquiry: MailInquiry, pages: string[] = userPages()): Mail {
  const name = firstName(inquiry.name);
  const notability = inquiry.kind === "notability";
  const what = notability ? "your request for a notability check" : "your message";
  const subject = notability ? "We've received your notability check" : "We've received your message";

  const greetingText = name ? `Hi ${name},` : "Hello,";
  const lines: string[] = [
    greetingText,
    "",
    `Thanks for getting in touch with ${SITE_NAME}. We've received ${what} and will reply ${REPLY_TIME}.`,
    "",
  ];
  if (notability) {
    lines.push(
      "If you know of any more coverage of the subject, reply to this email with the links. Articles written about the subject, not by them, are the ones that count.",
      "",
    );
  }
  lines.push(
    "One thing to know now: Wikipedia's rules require paid editors to disclose who they work for, so if we take on your project, your name will appear on Wikipedia as our client. We'll always check with you before anything is posted.",
    "",
  );
  if (pages.length) {
    lines.push("Our editors' Wikipedia accounts, where you can read our editing history:");
    pages.forEach((url) => lines.push(`- ${url}`));
  } else {
    lines.push("Reply to this email and we'll send you links to our editors' Wikipedia accounts, so you can read our editing history.");
  }
  lines.push(
    "",
    notability
      ? `While you wait, our guide explains how we'll look at your sources: ${SITE}/guides/do-i-qualify-for-a-wikipedia-page/`
      : `While you wait, these are the questions clients ask most: ${SITE}/faq/`,
    "",
    SIGNATURE_TEXT,
    "",
    `You're receiving this because this address was entered on ${SITE.replace(/^https?:\/\//, "")}. If that wasn't you, you can ignore this email.`,
  );

  const accounts = pages.length
    ? p("Our editors' Wikipedia accounts, where you can read our editing history:") +
      `<ul style="margin:0 0 16px;padding-left:20px;">${pages
        .map((url) => `<li style="margin:0 0 6px;">${link(url, userPageLabel(url))}</li>`)
        .join("")}</ul>`
    : p("Reply to this email and we'll send you links to our editors' Wikipedia accounts, so you can read our editing history.");

  const body = [
    p(`<strong style="font-size:18px;">${escapeHtml(greetingText)}</strong>`),
    p(`Thanks for getting in touch with ${escapeHtml(SITE_NAME)}. We've received ${escapeHtml(what)} and will reply <strong>${escapeHtml(REPLY_TIME)}</strong>.`),
    notability
      ? p("If you know of any more coverage of the subject, reply to this email with the links. Articles written <em>about</em> the subject, not by them, are the ones that count.")
      : "",
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 20px;"><tr><td style="background:${TINT};border-left:3px solid ${BLUE};border-radius:0 8px 8px 0;padding:16px 18px;font-size:15px;line-height:1.6;">
<strong>One thing to know now.</strong> Wikipedia's rules require paid editors to disclose who they work for, so if we take on your project, your name will appear on Wikipedia as our client. We'll always check with you before anything is posted.
</td></tr></table>`,
    accounts,
    notability
      ? p("While you wait, our guide explains how we'll look at your sources.") +
        button(`${SITE}/guides/do-i-qualify-for-a-wikipedia-page/`, "Do I qualify for a Wikipedia article?")
      : p("While you wait, these are the questions clients ask most.") + button(`${SITE}/faq/`, "Questions clients ask"),
    SIGNATURE_HTML,
  ].join("\n");

  return {
    to: inquiry.email,
    replyTo: EMAIL,
    subject,
    text: lines.join("\n"),
    html: frame({
      preheader: `We'll reply ${REPLY_TIME}.`,
      body,
      footer: `You're receiving this because this address was entered on ${link(SITE + "/", SITE.replace(/^https?:\/\//, ""))}. If that wasn't you, you can ignore this email.`,
    }),
    // RFC 3834: tells mail servers and out-of-office tools not to answer an
    // automatic reply, so two autoresponders can't loop.
    headers: { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" },
  };
}

/* ------------------------------------------------------------------------ */
/* 2. Notification to the firm's inbox                                       */
/* ------------------------------------------------------------------------ */

function payloadRows(payload: Record<string, unknown> | null): Array<[string, string]> {
  if (!payload) return [];
  const labels: Record<string, string> = {
    source: "Form",
    phone: "Phone",
    type: "Type",
    existing: "Existing article",
    existingLink: "Article or draft",
    coverage: "Coverage sent",
    notes: "Anything else",
    heardFrom: "Heard about us from",
  };
  const rows: Array<[string, string]> = [];
  for (const [key, value] of Object.entries(payload)) {
    if (value === null || value === undefined || value === "") continue;
    const text = Array.isArray(value)
      ? value.map(String).filter(Boolean).join("\n")
      : typeof value === "object"
        ? JSON.stringify(value)
        : String(value);
    if (!text.trim()) continue;
    rows.push([labels[key] ?? key, text.slice(0, 2000)]);
  }
  return rows;
}

export function notificationMail(inquiry: MailInquiry): Mail {
  const notability = inquiry.kind === "notability";
  const subject = notability
    ? `Notability check: ${(inquiry.subject || "new enquiry").replace(/[\r\n]+/g, " ").slice(0, 120)}`
    : `Enquiry: ${(inquiry.topic || "new message").replace(/[\r\n]+/g, " ").slice(0, 120)}`;

  const rows: Array<[string, string]> = [
    ["Kind", notability ? "Notability check" : "Contact form"],
    ["Name", inquiry.name || "(not given)"],
    ["Email", inquiry.email],
  ];
  if (inquiry.organisation) rows.push(["Organisation", inquiry.organisation]);
  if (inquiry.topic) rows.push(["Topic", inquiry.topic]);
  if (inquiry.subject) rows.push(["Article about", inquiry.subject]);
  rows.push(...payloadRows(inquiry.payload));

  const text = [
    subject,
    "",
    ...rows.map(([k, v]) => `${k}: ${v.includes("\n") ? "\n" + v : v}`),
    "",
    "Message:",
    inquiry.message,
    "",
    `Reply to this email to answer ${inquiry.email} directly. The promise on the site is a reply ${REPLY_TIME}.`,
    `All enquiries: ${SITE}/admin/`,
  ].join("\n");

  const table = rows
    .map(
      ([k, v]) => `<tr>
<td style="padding:9px 12px 9px 0;border-bottom:1px solid ${LINE};font-size:13px;font-weight:700;color:${MUTED};vertical-align:top;white-space:nowrap;">${escapeHtml(k)}</td>
<td style="padding:9px 0;border-bottom:1px solid ${LINE};font-size:15px;color:${INK};white-space:pre-wrap;word-break:break-word;">${escapeHtml(v)}</td>
</tr>`,
    )
    .join("\n");

  const body = [
    p(`<strong style="font-size:18px;">${escapeHtml(notability ? "New notability check" : "New enquiry")}</strong><br><span style="color:${MUTED};font-size:14px;">Reply ${escapeHtml(REPLY_TIME)}: that is what the site promises. Replying to this email answers the sender directly.</span>`),
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;">${table}</table>`,
    p(`<strong>Message</strong>`),
    `<div style="margin:0 0 20px;padding:16px 18px;background:${TINT};border-radius:8px;font-size:15px;line-height:1.6;white-space:pre-wrap;word-break:break-word;">${escapeHtml(inquiry.message)}</div>`,
    button(`${SITE}/admin/`, "Open the enquiries desk"),
  ].join("\n");

  return {
    to: EMAIL,
    replyTo: inquiry.email,
    subject,
    text,
    html: frame({
      preheader: `${inquiry.name || inquiry.email}: ${notability ? inquiry.subject || "notability check" : inquiry.topic || "enquiry"}`,
      body,
      footer: `Sent by the enquiry form on ${link(SITE + "/", SITE.replace(/^https?:\/\//, ""))}. The enquiry is also saved on the desk.`,
    }),
  };
}

/* ------------------------------------------------------------------------ */
/* Sending                                                                    */
/* ------------------------------------------------------------------------ */

export function smtpTransport(): Transporter | null {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 465),
    secure: (process.env.SMTP_PORT || "465") === "465",
    auth: { user, pass },
    // Fail in seconds, not minutes: the visitor is waiting on the form.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

/**
 * Sends both emails. Each failure is caught on its own: the enquiry is already
 * saved, and a bounced acknowledgement must not stop the inbox copy (or the
 * other way round). Returns what was sent, for tests and logs.
 */
export async function sendInquiryMails(
  inquiry: MailInquiry,
  transport: Transporter | null = smtpTransport(),
  from = process.env.SMTP_FROM || process.env.SMTP_USER || EMAIL,
): Promise<{ notification: boolean; acknowledgement: boolean }> {
  const sent = { notification: false, acknowledgement: false };
  if (!transport) return sent;
  const fromHeader = `"${SITE_NAME}" <${from}>`;

  try {
    await transport.sendMail({ from: fromHeader, ...notificationMail(inquiry) });
    sent.notification = true;
  } catch (error) {
    console.error("Enquiry notification failed:", error instanceof Error ? error.message : error);
  }
  try {
    await transport.sendMail({ from: fromHeader, ...acknowledgementMail(inquiry) });
    sent.acknowledgement = true;
  } catch (error) {
    console.error("Enquiry acknowledgement failed:", error instanceof Error ? error.message : error);
  }
  return sent;
}
