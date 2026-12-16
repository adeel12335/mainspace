import Link from "next/link";

import { BOILERPLATE, FOOTER_COLUMNS } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="footer-mark" aria-hidden="true">
        Mainspace
      </span>

      <div className="wrap footer-top">
        <div>
          <Link href="/" className="footer-logo" aria-label="Mainspace Advisory home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-reverse.svg" alt="Mainspace Advisory" width={664} height={129} />
          </Link>
        </div>
        <p>{BOILERPLATE}</p>
      </div>

      <div className="wrap footer-cols">
        {FOOTER_COLUMNS.map((col) => (
          <div className="footer-col" key={col.heading}>
            <h4>{col.heading}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("mailto:") ? (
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

        REQUIRED BEFORE LAUNCH by Wikipedia's paid-contribution disclosure policy:
        a link here to the Wikipedia user page of every person who edits for Mainspace
        Advisory, with each user page linking back to this site. That requirement is
        separate from the note above and still stands.

        BEFORE LAUNCH: registered company name, number and address, if you want them shown.
      */}
      <div className="wrap footer-legal">
        <p className="footer-copy">&copy; {new Date().getFullYear()} Mainspace Advisory.</p>
        {/* Neither licence demands credit, but naming the source is the decent thing. */}
        <p className="footer-credit">
          Photography from{" "}
          <a href="https://www.pexels.com/" rel="noopener nofollow" target="_blank">
            Pexels
          </a>{" "}
          and{" "}
          <a href="https://unsplash.com/" rel="noopener nofollow" target="_blank">
            Unsplash
          </a>
          , used under their free licences.
        </p>
      </div>
    </footer>
  );
}
