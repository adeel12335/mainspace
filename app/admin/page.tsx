import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";

import { changePassword, login, logout } from "@/app/admin/actions";
import { ADMIN_COOKIE, adminConfigured, sessionValid } from "@/lib/admin-session";
import { authState } from "@/lib/desk-password";
import { listInquiries, type InquiryRow } from "@/lib/inquiries";
import { EMAIL } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Desk | Mainspace Advisory",
  robots: { index: false, follow: false },
};

function asDate(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function when(value: Date | string) {
  const date = asDate(value);
  if (!date) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(date);
}

function label(kind: string) {
  return kind === "notability" ? "Notability" : "Contact";
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; kind?: string; notice?: string }>;
}) {
  const { error, kind: rawKind, notice } = await searchParams;
  const kind = rawKind === "contact" || rawKind === "notability" ? rawKind : "";
  const jar = await cookies();
  const state = await authState();
  const signedIn = adminConfigured() && sessionValid(jar.get(ADMIN_COOKIE)?.value, state.generation);

  let rows: InquiryRow[] = [];
  let failed = false;
  if (signedIn) {
    try {
      rows = await listInquiries();
    } catch {
      failed = true;
    }
  }

  const contact = rows.filter((row) => row.kind === "contact").length;
  const notability = rows.filter((row) => row.kind === "notability").length;
  const shown = kind ? rows.filter((row) => row.kind === kind) : rows;
  const latest = rows[0];

  return (
    <main id="main" className="desk-main">
      <header className="desk-top">
        <p className="desk-brand">
          <span>Mainspace</span> Desk
        </p>
        {signedIn && (
          <div className="desk-tools">
            <details className="desk-pass" open={Boolean(notice) || undefined}>
              <summary>Password</summary>
              <form action={changePassword}>
                {notice === "saved" && <p className="desk-note">Password saved. Use the new one next time.</p>}
                {notice === "wrong" && (
                  <p className="desk-alert" role="alert">
                    The current password is not right.
                  </p>
                )}
                {notice === "short" && (
                  <p className="desk-alert" role="alert">
                    Use at least 10 characters.
                  </p>
                )}
                {notice === "mismatch" && (
                  <p className="desk-alert" role="alert">
                    The new passwords do not match.
                  </p>
                )}
                {notice === "failed" && (
                  <p className="desk-alert" role="alert">
                    The password could not be saved.
                  </p>
                )}
                <label htmlFor="desk-current">Current password</label>
                <input id="desk-current" name="current" type="password" autoComplete="current-password" required />
                <label htmlFor="desk-next">New password</label>
                <input id="desk-next" name="next" type="password" autoComplete="new-password" required minLength={10} />
                <label htmlFor="desk-confirm">Confirm new password</label>
                <input id="desk-confirm" name="confirm" type="password" autoComplete="new-password" required minLength={10} />
                <button className="desk-go" type="submit">
                  Save password
                </button>
              </form>
            </details>
            <form action={logout}>
              <button className="desk-out" type="submit">
                Sign out
              </button>
            </form>
          </div>
        )}
      </header>

      {!adminConfigured() && (
        <section className="desk-card desk-login">
          <h1>The desk password is not set yet.</h1>
        </section>
      )}

      {adminConfigured() && !signedIn && (
        <section className="desk-card desk-login">
          <p className="desk-kicker">Private</p>
          <h1>Open the desk</h1>
          <p className="desk-lead">Enquiries from the site forms land here, and in {EMAIL}.</p>
          <form action={login}>
            {error && (
              <p className="desk-alert" role="alert">
                That password is not right.
              </p>
            )}
            <label htmlFor="admin-password">Password</label>
            <input id="admin-password" name="password" type="password" autoComplete="current-password" required />
            <button className="desk-go" type="submit">
              Sign in
            </button>
          </form>
        </section>
      )}

      {signedIn && (
        <div className="desk-grid">
          <section className="desk-lime">
            <p className="desk-kicker">Inbox</p>
            {failed ? (
              <p className="desk-lime-copy">The enquiry list could not be loaded.</p>
            ) : (
              <>
                <h1>{rows.length}</h1>
                <p className="desk-lime-copy">
                  {rows.length === 1 ? "enquiry saved" : "enquiries saved"}. New ones are also sent to {EMAIL}.
                </p>
              </>
            )}
            {latest && (
              <p className="desk-latest">
                Latest: {latest.name || "Name not given"}
                {(latest.topic || latest.subject) && ` · ${latest.topic || latest.subject}`}
              </p>
            )}
            <a className="desk-mail" href={`mailto:${EMAIL}`}>
              Open {EMAIL}
            </a>
          </section>

          <section className="desk-card desk-split" aria-label="Enquiry types">
            <h2>By form</h2>
            <div className="desk-pills">
              <p>
                <strong>{failed ? "n/a" : contact}</strong>
                <span>Contact</span>
              </p>
              <p>
                <strong>{failed ? "n/a" : notability}</strong>
                <span>Notability</span>
              </p>
            </div>
          </section>

          <section className="desk-card desk-inbox">
            <div className="desk-inbox-bar">
              <h2>Enquiries</h2>
              <nav aria-label="Filter enquiries">
                <Link href="/admin/" aria-current={kind ? undefined : "page"}>
                  All
                </Link>
                <Link href="/admin/?kind=contact" aria-current={kind === "contact" ? "page" : undefined}>
                  Contact
                </Link>
                <Link href="/admin/?kind=notability" aria-current={kind === "notability" ? "page" : undefined}>
                  Notability
                </Link>
              </nav>
            </div>

            {failed && <p className="desk-alert">The enquiry list could not be loaded.</p>}
            {!failed && shown.length === 0 && <p className="desk-empty">Nothing in this view yet.</p>}

            <div className="desk-list">
              {shown.map((row) => (
                <details key={row.id} className="desk-item">
                  <summary>
                    <span className="desk-who">
                      <strong>{row.name || "Name not given"}</strong>
                      <span>{row.email}</span>
                    </span>
                    <span className={`desk-kind desk-kind--${row.kind}`}>{label(row.kind)}</span>
                    <time dateTime={asDate(row.created_at)?.toISOString()}>{when(row.created_at)} UTC</time>
                    <span className="desk-mark" aria-hidden="true" />
                  </summary>
                  <div className="desk-body">
                    {(row.organisation || row.topic || row.subject) && (
                      <p className="desk-facts">
                        {row.organisation && <span>{row.organisation}</span>}
                        {(row.topic || row.subject) && <span>{row.topic || row.subject}</span>}
                      </p>
                    )}
                    {row.message && <pre>{row.message}</pre>}
                    <a href={`mailto:${row.email}`}>Reply to {row.email}</a>
                  </div>
                </details>
              ))}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
