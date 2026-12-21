"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import type { FooterLink } from "@/lib/site";

/** Phones fold each link column away under its heading; wider screens show it open. */
const FOLD = "(max-width: 620px)";

export function FooterColumn({ heading, links }: { heading: string; links: FooterLink[] }) {
  // Open on the server and on first paint, so every link is there without
  // JavaScript and the markup matches; phones fold the column after load.
  // The footer sits far below the fold, so nobody sees it change.
  const [open, setOpen] = useState(true);
  const [folds, setFolds] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(FOLD);
    const apply = () => {
      setFolds(mq.matches);
      setOpen(!mq.matches);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <details
      className="footer-col"
      open={open}
      onToggle={(e) => {
        const now = (e.currentTarget as HTMLDetailsElement).open;
        if (now !== open) setOpen(now);
      }}
    >
      <summary
        tabIndex={folds ? undefined : -1}
        onClick={(e) => {
          if (!folds) e.preventDefault();
        }}
      >
        {/* h3, not h4: the deepest heading in the page content above is an h2,
            so an h4 here would skip a level in the outline screen readers use. */}
        <h3>{heading}</h3>
      </summary>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
