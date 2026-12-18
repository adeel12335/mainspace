import Link from "next/link";

import { BOILERPLATE, FOOTER_COLUMNS, LOCATION } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div>
          <Link href="/" className="footer-logo" aria-label="Mainspace Advisory home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-reverse.svg" alt="Mainspace Advisory" width={664} height={129} />
          </Link>
        </div>
        <p>{BOILERPLATE}</p>
        <div className="footer-cta">
          <p className="footer-cta-title">Not sure if you qualify?</p>
          <p>
            Send us the best three articles written about you (not by you). We&apos;ll tell you what
            we think. The written assessment is free.
          </p>
          <Link className="btn btn--light" href="/notability-check">
            Start a notability check <i aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="wrap footer-cols">
        {FOOTER_COLUMNS.map((col) => (
          <div className="footer-col" key={col.heading}>
            {/* h3, not h4: the deepest heading in the page content above is an
                h2, so an h4 here skips a level and breaks the outline a screen
                reader navigates by. */}
            <h3>{col.heading}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("https:") ? (
                    <a className="mail" href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  ) : link.href.startsWith("mailto:") || link.href.startsWith("tel:") ? (
                    <a className="mail" href={link.href}>
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/*
        The independence and trademark note the content spec puts here (section 32)
        was removed at the client's request.

        Wikipedia user page links: Wikipedia's paid-contribution disclosure policy asks
        for a link here to the user page of every person who edits for Mainspace
        Advisory. On 18 December 2026 the client decided to send those links privately
        to each client who gets in touch instead of publishing them. The site's copy
        says exactly that; if the decision changes, the links go here and on /about.

        BEFORE LAUNCH: registered company name, number and address, if you want them shown.
      */}
      <div className="wrap footer-legal">
        <p className="footer-copy">&copy; {new Date().getFullYear()} Mainspace Advisory. {LOCATION}</p>
      </div>
    </footer>
  );
}
