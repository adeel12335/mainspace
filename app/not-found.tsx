import Link from "next/link";

import { SubHero } from "@/components/ArticlePage";
import { Motion } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = {
  title: "Page not found | Mainspace Advisory",
  // Without its own description this page inherits the layout default, which is
  // the 25-word boilerplate and runs past the 160-character limit.
  description: "That page isn't here. The link may be old, or the address may have a typo.",
};

export default function NotFound() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
      <SubHero
        trail={[{ label: "Page not found", href: null }]}
        eyebrow="404"
        h1="This page isn't here"
        lead="The link may be old, or the address may have a typo. Wikipedia editors would call this a red link."
      />
      {/* The buttons had no heading over them, which left the group unnamed and
          skipped from h1 straight to the footer's h3s. */}
      <div className="wrap section">
        <h2>Where to go instead</h2>
        <div className="actions" style={{ marginTop: 22 }}>
          <Link className="btn" href="/">
            Home <i aria-hidden="true" />
          </Link>
          <Link className="btn btn--ghost" href="/services">
            Services
          </Link>
          <Link className="btn btn--ghost" href="/contact">
            Contact
          </Link>
        </div>
      </div>
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
