import Link from "next/link";

import { SubHero } from "@/components/ArticlePage";

export const metadata = {
  title: "Page not found | Mainspace Advisory",
  // Without its own description this page inherits the layout default, which is
  // the 25-word boilerplate and runs past the 160-character limit.
  description: "That page isn't here. The link may be old, or the address may have a typo.",
};

export default function NotFound() {
  return (
    <>
      <SubHero
        trail={[{ label: "Page not found", href: null }]}
        eyebrow="404"
        h1="This page isn't here"
        lead="The link may be old, or the address may have a typo. Wikipedia editors would call this a red link."
      />
      <div className="wrap section">
        <div className="actions">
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
    </>
  );
}
