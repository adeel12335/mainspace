import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/JsonLd";
import { HeroForm } from "@/components/HeroForm";
import { DraftOdds } from "@/components/DraftOdds";
import { Kinetic } from "@/components/Kinetic";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "/",
  "Wikipedia consulting and page help | Mainspace Advisory",
  "A Wikipedia consultancy that tells you honestly if you qualify, writes neutral drafts for review and requests corrections. Paid editing always disclosed.",
);

const PHOTO_SERVICES = [
  {
    title: "Notability assessment",
    text: "Before anything is written, we read what's been published about you and tell you in writing whether an article is likely to be accepted.",
    href: "/services/notability-assessment",
    img: "/assets/source-assessment.webp",
    alt: "Two people at a table turning the pages of printed documents",
    position: "50% 56%",
  },
  {
    title: "New articles",
    text: "If the sources are there, we write a neutral draft with every claim cited and submit it for review by a volunteer editor.",
    href: "/services/wikipedia-page-creation",
    img: "/assets/research-drafting.webp",
    alt: "A woman standing at a desk, working at a laptop",
    position: "50% 43%",
  },
  {
    title: "Corrections and updates",
    text: "A wrong job title or an unsourced claim: we ask Wikipedia's editors to fix it on the article's talk page, with sources, and follow up.",
    href: "/services/wikipedia-page-corrections",
    img: "/assets/article-review.webp",
    alt: "A person holding an annotated printed document and a pen",
    position: "50% 58%",
  },
  {
    title: "Monitoring",
    text: "We watch your article and tell you when something changes and what can be done about it.",
    href: "/services/wikipedia-monitoring",
    // Photo by Solé Gomez, Pexels image 35580877.
    img: "/assets/article-monitoring.webp",
    alt: "A laptop open to a Wikipedia article beside notes on a desk",
    position: "50% 50%",
  },
  {
    title: "Training",
    text: "We show communications teams how Wikipedia works and how to ask for changes without making things worse.",
    href: "/services/wikipedia-training",
    // Photo by Mikhail Nilov, Pexels image 9301305.
    img: "/assets/team-training.webp",
    alt: "Two colleagues reviewing a laptop together at a table",
    position: "50% 46%",
  },
];

const PROMISES = [
  "You get an honest notability verdict before you pay for any writing.",
  "Every request we make on Wikipedia is disclosed and public, so you can read it.",
  "We won't guarantee what volunteers decide, and we'll tell you so in writing.",
];

const WONT = [
  "We won't edit articles about our clients directly when Wikipedia's conflict of interest guideline says to ask other editors.",
  "We won't use hidden accounts or ask anyone to vote in deletion discussions for us.",
  "We won't try to remove criticism that is accurate and well sourced.",
  "We won't take payment for a draft when the sources aren't there yet; we'll tell you what kind of coverage is missing.",
];

const AUDIENCES = [
  {
    label: "Companies",
    href: "/who-we-help/companies",
    icon: (
      <>
        <path d="M3 21h18M5 21V7l8-3v17m0-12h6v12" />
        <path className="icon-accent" d="M8.5 9h1m-1 3.5h1m-1 3.5h1m6.5-3.5h1m-1 3.5h1" />
      </>
    ),
  },
  {
    label: "Executives and founders",
    href: "/who-we-help/executives-and-founders",
    icon: (
      <>
        <circle cx="12" cy="7" r="3.25" />
        <path d="M5 20v-1a5.5 5.5 0 0 1 5.5-5.5h3A5.5 5.5 0 0 1 19 19v1H5Z" />
        <path className="icon-accent" d="m10 14 2 2 2-2m-2 2v4" />
      </>
    ),
  },
  {
    label: "Academics and researchers",
    href: "/who-we-help/academics",
    icon: (
      <>
        <path d="m2.5 9 9.5-4.5L21.5 9 12 13.5 2.5 9Z" />
        <path d="M6.5 11v5c1.4 2.7 9.6 2.7 11 0v-5" />
        <path className="icon-accent" d="M21.5 9v7" />
      </>
    ),
  },
  {
    label: "Authors and artists",
    href: "/who-we-help/authors-and-artists",
    icon: (
      <>
        <path d="m4 16 9-9 4 4-9 9-4 1v-5Zm9-9 2-2a2.8 2.8 0 0 1 4 4l-2 2" />
        <path className="icon-accent" d="M12 20h8" />
      </>
    ),
  },
  {
    label: "Nonprofits and foundations",
    href: "/who-we-help/nonprofits",
    icon: (
      <>
        <path d="M12 15 5.4 8.7a3.5 3.5 0 0 1 5-4.9L12 5.4l1.6-1.6a3.5 3.5 0 0 1 5 4.9L12 15Z" />
        <path className="icon-accent" d="M5 15v2.5L9 21m10-6v2.5L15 21" />
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Services",
          itemListElement: PHOTO_SERVICES.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: service.title,
              description: service.text,
              url: `${SITE}${service.href}/`,
              provider: { "@id": `${SITE}/#organization` },
            },
          })),
        }}
      />
      {/* ------------------------------ hero ------------------------------ */}
      <section className="hero" aria-labelledby="headline">
        <div className="hero-media" aria-hidden="true">
          <Image src="/assets/advisory-boardroom.webp" fill alt="" priority sizes="(max-width: 719px) 100vw, 82vw" />
        </div>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow eyebrow--light">Wikipedia consultancy</p>
            <Kinetic as="h1" id="headline" text="Wikipedia consulting that follows Wikipedia's rules" />
            <p className="lead">
              We&apos;ll tell you honestly whether you qualify for a Wikipedia article. If you do, we
              write a neutral, well-sourced draft and take it through Wikipedia&apos;s own review
              process, with our paid role disclosed from the first edit.
            </p>
            <div className="actions">
              <a className="btn hero-jump" href="#start-check">
                Check if I qualify <i aria-hidden="true" />
              </a>
              <Link className="btn btn--light" href="/services/wikipedia-page-corrections">
                Fix an existing article
              </Link>
            </div>

            {/*
              A claim the reader can test, which is the one thing competitors
              cannot copy: Beutler Ink says it was first to comply, which nobody
              can check, and we are a new firm so we cannot say it anyway. What
              is true from day one is that the work happens in public.
              The content spec's own positioning calls these "promises a client
              can check for themselves".
            */}
            <p className="hero-claim">
              <span>Every request we make for you is public on Wikipedia.</span> Read it before
              anyone decides.
            </p>
          </div>

          <HeroForm />
        </div>
      </section>

      {/* -------------------------- the problem --------------------------- */}
      <section className="home-risk section" aria-labelledby="risk-title">
        <div className="wrap">
          <div className="risk-head">
            <div className="reveal">
              <p className="eyebrow">The problem</p>
              <Kinetic
                as="h2"
                id="risk-title"
                text="Most paid Wikipedia pages don't last"
                style={{ marginTop: 16 }}
              />
              <div className="risk-copy">
                <p>
                  Wikipedia is written by volunteers, and they&apos;re very good at spotting a page
                  someone paid for. Articles that read like an ad get deleted, sometimes within hours.
                  Editors who hide that they were paid get blocked, and their work is often removed
                  with them.
                </p>
                <p>
                  Most drafts fail even before that. In one sample of 1,009 drafts submitted for review
                  in late 2025, about two in three were declined. For business drafts, only 15% were
                  approved. The usual reason was that the subject didn&apos;t yet meet Wikipedia&apos;s
                  notability test.
                </p>
                <p>
                  So when a firm sells you a &quot;guaranteed&quot; page, it&apos;s selling something no
                  one can deliver. What a good consultant can do is tell you early whether you qualify,
                  then make the strongest honest case to Wikipedia&apos;s editors.
                </p>
              </div>
            </div>
            <aside className="risk-data" aria-label="Draft review statistics">
              <DraftOdds />
              <p className="stat-source">
                Source:{" "}
                <a
                  href="https://www.luminodigital.com/wikipedia-afc-approval-rates-report"
                  rel="noopener nofollow"
                  target="_blank"
                >
                  Lumino&apos;s Articles for Creation audit
                </a>
                , 1,009 submissions sampled in September and October 2025. Notability was the reason
                given on 57% of the declines. Lumino is a Wikipedia consultancy, like us.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* --------------------------- what we do --------------------------- */}
      <section className="home-services section" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="sec-head sec-head--solo reveal">
            <div>
              <p className="eyebrow">Services</p>
              <Kinetic as="h2" id="services-title" text="What we do" style={{ marginTop: 16 }} />
            </div>
            <Link className="alink" href="/services">
              See all services <i aria-hidden="true" />
            </Link>
          </div>

          <div className="cards">
            {PHOTO_SERVICES.map((s) => (
              <article className="card" key={s.href}>
                <div className="card-media">
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 680px) 90vw, (max-width: 1370px) 29vw, 400px"
                    style={{ objectPosition: s.position }}
                  />
                </div>
                <div className="card-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Link className="alink" href={s.href} aria-label={`Read more about ${s.title.toLowerCase()}`}>
                    Read more <i aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- promises ----------------------------- */}
      <section className="home-standards section" aria-labelledby="promises-title">
        <div className="wrap">
          <p className="eyebrow eyebrow--light">Editing standards</p>
          <Kinetic
            as="h2"
            id="promises-title"
            text="Three things we promise"
            style={{ marginTop: 16, marginBottom: "clamp(28px,3.4vw,44px)" }}
          />
          <ul className="promises">
            {PROMISES.map((text) => (
              <li className="promise" key={text}>{text}</li>
            ))}
          </ul>
          <div className="wont">
            <h3>What we won&apos;t do</h3>
            <ul>
              {WONT.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* --------------------------- who we help -------------------------- */}
      <section className="home-audience band-soft section" id="who-we-help" aria-labelledby="audience-title">
        <div className="wrap">
          <p className="eyebrow reveal">Who we help</p>
          <Kinetic as="h2" id="audience-title" text="Who we work with" style={{ marginTop: 16 }} />
          <div className="audience reveal">
            {AUDIENCES.map((a) => (
              <Link href={a.href} key={a.href}>
                <span className="aud-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" focusable="false">{a.icon}</svg>
                </span>
                {a.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------- why it matters ------------------------ */}
      <section className="home-approach section" aria-labelledby="why-title">
        <div className="wrap approach-inner">
          <figure className="editorial-photo approach-photo">
            <Image
              src="/assets/reading-room.webp"
              alt="A reading room with rows of desks surrounded by library shelves"
              fill
              sizes="(max-width: 719px) 90vw, (max-width: 1370px) 44vw, 580px"
            />
          </figure>
          <div className="approach-copy reveal" data-d="1">
            <p className="eyebrow">Why it matters</p>
            <Kinetic
              as="h2"
              id="why-title"
              text="Why Wikipedia is worth getting right"
              style={{ marginTop: 16 }}
            />
            <p className="lead">
              Your Wikipedia article is often one of the first results when someone searches your
              name. Search engines draw on it for the information panels beside results, and AI
              assistants learn from it. An error there tends to spread. Fixing it at the source, the
              right way, is usually the most lasting fix there is.
            </p>
            <Link className="btn btn--ghost" href="/how-we-work">
              See how we work <i aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/*
        No proof section here, and that is the decision rather than an omission.
        The content spec asks for a client quote or a number you can stand behind,
        and says to leave the section out entirely rather than run a thin or
        invented one. There is nothing to put in it yet, so it stays out.

        When there is: one or two quotes, named, with permission in writing.
        See LAUNCH-CHECKLIST.md.
      */}

      {/* ------------------------------ cta ------------------------------- */}
      <section className="home-cta cta" aria-labelledby="cta-title">
        <div className="wrap cta-inner">
          <div>
            <Kinetic as="h2" id="cta-title" text="Not sure if you qualify?" />
            {/* BEFORE LAUNCH: add "It's free." or the price to the end of the line below. */}
            <p>
              Send us the best three articles written about you (not by you). We&apos;ll tell you
              what we think.
            </p>
          </div>
          <Link className="btn btn--light" href="/notability-check">
            Start a notability check <i aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
