import mysql, { type Pool, type ResultSetHeader } from "mysql2/promise";
import nodemailer from "nodemailer";

import { verifyCaptcha } from "@/lib/recaptcha";
import { EMAIL } from "@/lib/site";

export type InquiryKind = "contact" | "notability";

type InquiryInput = {
  kind: InquiryKind;
  name: string | null;
  email: string;
  organisation: string | null;
  topic: string | null;
  subject: string | null;
  message: string;
  payload: Record<string, unknown> | null;
};

type SaveResult =
  | { ok: true }
  | { ok: false; status: number; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const recent = new Map<string, number[]>();

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error("Database is not configured");
  return value;
}

function clip(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

let pool: Pool | null = null;
let schemaReady: Promise<void> | null = null;

function getPool(): Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DATABASE_HOST || "127.0.0.1",
      port: Number(process.env.DATABASE_PORT || 3306),
      user: env("DATABASE_USER"),
      password: env("DATABASE_PASSWORD"),
      database: env("DATABASE_NAME"),
      waitForConnections: true,
      connectionLimit: 4,
      charset: "utf8mb4",
    });
  }
  return pool;
}

async function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = getPool()
      .query(
        `CREATE TABLE IF NOT EXISTS inquiries (
          id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
          kind VARCHAR(32) NOT NULL,
          name VARCHAR(140) NULL,
          email VARCHAR(254) NOT NULL,
          organisation VARCHAR(180) NULL,
          topic VARCHAR(80) NULL,
          subject VARCHAR(180) NULL,
          message TEXT NULL,
          payload JSON NULL,
          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (id),
          KEY idx_inquiries_created (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
      )
      .then(() => undefined)
      .catch((error) => {
        schemaReady = null;
        throw error;
      });
  }
  await schemaReady;
}

function limited(email: string): boolean {
  const now = Date.now();
  const hits = (recent.get(email) ?? []).filter((at) => now - at < 10 * 60 * 1000);
  if (hits.length >= 5) {
    recent.set(email, hits);
    return true;
  }
  hits.push(now);
  recent.set(email, hits);
  return false;
}

function readInquiry(body: unknown): InquiryInput | SaveResult {
  if (!body || typeof body !== "object") {
    return { ok: false, status: 400, error: "Please check the form and try again." };
  }
  const data = body as Record<string, unknown>;
  if (typeof data.website === "string" && data.website.trim()) {
    return { ok: true };
  }

  const kind = data.kind === "contact" || data.kind === "notability" ? data.kind : null;
  const email = clip(data.email, 254);
  const message = clip(data.message, 8000);
  if (!kind || !email || !EMAIL_RE.test(email) || !message) {
    return { ok: false, status: 400, error: "Please check the form and try again." };
  }
  if (limited(email.toLowerCase())) {
    return { ok: false, status: 429, error: "Please wait a few minutes before sending another message." };
  }

  let payload: Record<string, unknown> | null = null;
  if (data.payload && typeof data.payload === "object" && !Array.isArray(data.payload)) {
    const encoded = JSON.stringify(data.payload);
    if (encoded.length > 8000) {
      return { ok: false, status: 400, error: "Please check the form and try again." };
    }
    payload = data.payload as Record<string, unknown>;
  }

  return {
    kind,
    name: clip(data.name, 140),
    email,
    organisation: clip(data.organisation, 180),
    topic: clip(data.topic, 80),
    subject: clip(data.subject, 180),
    message,
    payload,
  };
}

async function notify(inquiry: InquiryInput): Promise<void> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return;

  const transport = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 465),
    secure: (process.env.SMTP_PORT || "465") === "465",
    auth: { user, pass },
  });
  const subject =
    inquiry.kind === "notability"
      ? `Notability check: ${inquiry.subject || "new enquiry"}`
      : `Enquiry: ${inquiry.topic || "new message"}`;
  await transport.sendMail({
    from: process.env.SMTP_FROM || user,
    to: EMAIL,
    replyTo: inquiry.email,
    subject,
    text: inquiry.message,
  });
}

export async function saveInquiry(body: unknown): Promise<SaveResult> {
  if (body && typeof body === "object" && typeof (body as { website?: unknown }).website === "string") {
    if ((body as { website: string }).website.trim()) return { ok: true };
  }
  const captcha = await verifyCaptcha(
    body && typeof body === "object" ? (body as { captcha?: unknown }).captcha : "",
  );
  if (!captcha.ok) return captcha;

  const parsed = readInquiry(body);
  if ("ok" in parsed) return parsed;

  await ensureSchema();
  await getPool().execute<ResultSetHeader>(
    `INSERT INTO inquiries (kind, name, email, organisation, topic, subject, message, payload)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      parsed.kind,
      parsed.name,
      parsed.email,
      parsed.organisation,
      parsed.topic,
      parsed.subject,
      parsed.message,
      parsed.payload ? JSON.stringify(parsed.payload) : null,
    ],
  );

  try {
    await notify(parsed);
  } catch {
    /* The enquiry is already stored. A mail failure must not lose it. */
  }
  return { ok: true };
}

export type InquiryRow = {
  id: number;
  kind: string;
  name: string | null;
  email: string;
  organisation: string | null;
  topic: string | null;
  subject: string | null;
  message: string | null;
  created_at: Date | string;
};

export async function listInquiries(limit = 100): Promise<InquiryRow[]> {
  const size = Math.min(Math.max(limit, 1), 200);
  await ensureSchema();
  const [rows] = await getPool().query(
    `SELECT id, kind, name, email, organisation, topic, subject, message, created_at
     FROM inquiries ORDER BY id DESC LIMIT ${size}`,
  );
  return rows as InquiryRow[];
}
