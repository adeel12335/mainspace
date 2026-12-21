import Link from "next/link";

import { FooterColumn } from "@/components/FooterColumn";
import {
  BOILERPLATE,
  EMAIL,
  FOOTER_COLUMNS,
  LOCATION,
  PHONE,
  PHONE_HREF,
  WHATSAPP,
  WHATSAPP_HREF,
} from "@/lib/site";

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const MAIL = "M3 6.5h18v11H3zM3.5 7l8.5 6.5L20.5 7";
const CALL =
  "M5 4h3.2l1.6 4.2-2 1.3a11 11 0 0 0 6.7 6.7l1.3-2 4.2 1.6V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z";
const CHAT =
  "M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5zM9 10.5h.01M12 10.5h.01M15 10.5h.01";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-cta">
        <p>
          <strong>Not sure if you qualify?</strong> Send us the best three articles written about you.
          The written assessment is free.
        </p>
        <Link className="btn btn--light" href="/notability-check">
          Start a notability check <i aria-hidden="true" />
        </Link>
      </div>

      <div className="wrap footer-main">
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label="Mainspace Advisory home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-reverse.svg" alt="Mainspace Advisory" width={664} height={129} />
          </Link>
          <p>{BOILERPLATE}</p>
          <ul className="footer-contact">
            <li>
              <a href={`mailto:${EMAIL}`}>
                <Icon d={MAIL} />
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={PHONE_HREF}>
                <Icon d={CALL} />
                <span>
                  <span className="sr-only">Call </span>
                  {PHONE}
                </span>
              </a>
            </li>
            <li>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                <Icon d={CHAT} />
                <span>
                  {WHATSAPP} <span className="footer-contact-tag">WhatsApp</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <FooterColumn key={col.heading} heading={col.heading} links={col.links} />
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
        <p>&copy; {new Date().getFullYear()} Mainspace Advisory. {LOCATION}</p>
        <ul>
          <li>
            <Link href="/privacy">Privacy policy</Link>
          </li>
          <li>
            <Link href="/terms">Terms and conditions</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
