import Link from "next/link";

import { Kinetic } from "@/components/Kinetic";
import { RichText } from "@/components/RichText";
import type { Crumb, Cta, DocPage, RailLink, Section } from "@/lib/types";

export const GUIDE_AUTHOR = "Mainspace Advisory";
export const GUIDE_UPDATED = "15 December 2026";

export function Crumbs({ trail }: { trail: Crumb[] }) {
  return (
    <p className="crumbs">
      <Link href="/">Home</Link>
      {trail.map((c) => (
        <span key={c.label}>
          {" "}
          <span aria-hidden="true">/</span>{" "}
          {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
        </span>
      ))}
    </p>
  );
}

export function SubHero({
  trail,
  eyebrow,
  h1,
  lead,
  image,
}: {
  trail: Crumb[];
  eyebrow: string;
  h1: string;
  lead: string;
  image?: { src: string; alt: string };
}) {
  return (
    <header className={image ? "sub-hero sub-hero--photo" : "sub-hero"}>
      {image ? (
        <div className="sub-hero-media" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* A sub-hero sits above the fold, so lazy-loading it would only delay
              the largest paint. */}
          <img src={image.src} alt="" fetchPriority="high" decoding="async" />
        </div>
      ) : null}
      <span className="grain" aria-hidden="true" />
      <div className="wrap">
        <Crumbs trail={trail} />
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <Kinetic as="h1" text={h1} accentLast />
        <p className="lead">{lead}</p>
      </div>
    </header>
  );
}

export function LinksCard({ heading, items }: { heading: string; items: RailLink[] }) {
  return (
    <div className="rail-card">
      <h2>{heading}</h2>
      <ul className="rail-links">
        {items.map((item) => (
          <li key={item.href}>
            <Link className="alink" href={item.href}>
              {item.label} <i aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CtaCard({ cta }: { cta: Cta }) {
  return (
    <div className="rail-card rail-card--cta">
      <h2>{cta.heading}</h2>
      <p>{cta.note}</p>
      <Link className="btn btn--block" href={cta.href}>
        {cta.label} <i aria-hidden="true" />
      </Link>
    </div>
  );
}

function SectionBlock({ section, updated }: { section: Section; updated?: string }) {
  return (
    <section>
      {section.byline && (
        <p className="byline">
          By {GUIDE_AUTHOR}. Last updated {updated ?? GUIDE_UPDATED}.
        </p>
      )}
      {section.h2 && <h2>{section.h2}</h2>}

      {section.paragraphs?.map((p, i) => (
        <p key={i}>
          <RichText text={p} />
        </p>
      ))}

      {section.list && (
        <ul className="plain-list">
          {section.list.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      )}

      {section.steps && (
        <ol className="steps-list">
          {section.steps.map((step, i) => (
            <li key={i}>
              <span className="step-n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p>
                <RichText text={step} />
              </p>
            </li>
          ))}
        </ol>
      )}

      {section.policyLinks && (
        <ul className="policy-links">
          {section.policyLinks.map((link) => (
            <li key={link.href}>
              <a className="text-link" href={link.href} rel="noopener">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function ArticlePage({ page }: { page: DocPage }) {
  return (
    <>
      <SubHero
        trail={page.trail}
        eyebrow={page.eyebrow}
        h1={page.h1}
        lead={page.lead}
        image={page.image}
      />

      <div className="section">
        <div className="wrap doc-layout">
          <div className="article-flow">
            {page.sections.map((section, i) => (
              <SectionBlock key={i} section={section} updated={page.updated?.label} />
            ))}
          </div>

          <aside className="rail" aria-label="Next step">
            <CtaCard cta={page.cta} />
            {page.rail && <LinksCard heading={page.rail.heading} items={page.rail.items} />}
          </aside>
        </div>
      </div>
    </>
  );
}
