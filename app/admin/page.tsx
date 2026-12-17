import type { Metadata } from "next";
import { cookies } from "next/headers";

import { login, logout } from "@/app/admin/actions";
import { ADMIN_COOKIE, adminConfigured, sessionValid } from "@/lib/admin-session";
import { listInquiries } from "@/lib/inquiries";
import { EMAIL } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Enquiries | Mainspace Advisory",
  robots: { index: false, follow: false },
};

function when(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date);
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const jar = await cookies();
  const signedIn = adminConfigured() && sessionValid(jar.get(ADMIN_COOKIE)?.value);

  let rows: Awaited<ReturnType<typeof listInquiries>> = [];
  let failed = false;
  if (signedIn) {
    try {
      rows = await listInquiries();
    } catch {
      failed = true;
    }
  }

  return (
    <main id="main" className="section">
      <div className="wrap admin-wrap">
        <p className="tag">Private</p>
        <h1>Enquiries</h1>

        {!adminConfigured() && (
          <p className="lead">The admin password is not set on the server yet.</p>
        )}

        {adminConfigured() && !signedIn && (
          <form className="panel admin-login" action={login}>
            {error && (
              <p className="form-alert is-on" role="alert">
                That password is not right.
              </p>
            )}
            <div className="field-group">
              <label htmlFor="admin-password">Password</label>
              <input id="admin-password" name="password" type="password" autoComplete="current-password" required />
            </div>
            <button className="btn" type="submit">
              Sign in <i aria-hidden="true" />
            </button>
          </form>
        )}

        {signedIn && (
          <>
            <div className="admin-bar">
              <p>
                {rows.length} saved. New ones are also sent to {EMAIL}.
              </p>
              <form action={logout}>
                <button className="btn btn--ghost" type="submit">
                  Sign out
                </button>
              </form>
            </div>
            {failed && <p className="form-alert is-on">The enquiry list could not be loaded.</p>}
            {!failed && rows.length === 0 && <p>No enquiries yet.</p>}
            <ul className="admin-list">
              {rows.map((row) => (
                <li key={row.id}>
                  <p className="admin-meta">
                    <span>{when(row.created_at)} UTC</span>
                    <span>{row.kind}</span>
                    {(row.topic || row.subject) && <span>{row.topic || row.subject}</span>}
                  </p>
                  <h2>{row.name || "Name not given"}</h2>
                  <p>
                    <a href={`mailto:${row.email}`}>{row.email}</a>
                    {row.organisation ? ` · ${row.organisation}` : ""}
                  </p>
                  {row.message && <pre>{row.message}</pre>}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}
