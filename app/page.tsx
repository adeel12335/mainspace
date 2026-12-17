import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/JsonLd";
import { HeroForm } from "@/components/HeroForm";
import { Kinetic } from "@/components/Kinetic";
import { RichText } from "@/components/RichText";
import { FAQ } from "@/content/faq";
import { GUIDE_ROWS } from "@/content/indexes";
import { getDoc } from "@/lib/content";
import { faqLd } from "@/lib/schema";
import { PHONE, PHONE_HREF, SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "/",
  "Wikipedia consulting and page help | Mainspace Advisory",
  "A Wikipedia consultancy that tells you honestly if you qualify, writes neutral drafts for review and requests corrections. Paid editing always disclosed.",
);

/* Line icons, drawn on a 24px grid, stroke only. */
const ICONS = {
  verdict: (
    <>
      <path d="M7 3.5h7l4 4v13H7z" />
      <path d="M14 3.5v4h4" />
      <path className="icon-accent" d="m9.8 14 1.9 1.9 3.5-3.6" />
    </>
  ),
  public: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.4 5.2 3.4 8.5s-1 6.1-3.4 8.5c-2.4-2.4-3.4-5.2-3.4-8.5S9.6 5.9 12 3.5Z" />
    </>
  ),
  honest: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path className="icon-accent" d="m8.8 12 2.2 2.2 4.3-4.4" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path className="icon-accent" d="m15 15 5.5 5.5" />
    </>
  ),
  draft: (
    <>
      <path d="m4 16 9-9 4 4-9 9-4 1v-5Zm9-9 2-2a2.8 2.8 0 0 1 4 4l-2 2" />
      <path className="icon-accent" d="M12 20h8" />
    </>
  ),
  fix: (
    <>
      <path d="M4 5.5h10M4 10h7M4 14.5h5" />
      <path className="icon-accent" d="m13 19 1-3.6 5.3-5.3a1.8 1.8 0 0 1 2.5 2.5l-5.3 5.3L13 19Z" />
    </>
  ),
  watch: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle className="icon-accent" cx="12" cy="12" r="3" />
    </>
  ),
  teach: (
    <>
      <path d="M3.5 5h17v11h-17z" />
      <path className="icon-accent" d="M8 20h8M12 16v4" />
    </>
  ),
};

const PROMISES = [
  {
    title: "An honest verdict first",
    text: "You get an honest notability verdict before you pay for any writing.",
    icon: ICONS.verdict,
  },
  {
    title: "Everything in public",
    text: "Every request we make on Wikipedia is disclosed and public, so you can read it.",
    icon: ICONS.public,
  },
  {
    title: "No false guarantees",
    text: "We won't guarantee what volunteers decide, and we'll tell you so in writing.",
    icon: ICONS.honest,
  },
];

const SERVICES = [
  {
    title: "Notability assessment",
    text: "Before anything is written, we read what's been published about you and tell you in writing whether an article is likely to be accepted.",
    href: "/services/notability-assessment",
    img: "/assets/source-assessment.webp",
    alt: "Two people at a table turning the pages of printed documents",
    position: "50% 56%",
    icon: ICONS.search,
  },
  {
    title: "New articles",
    text: "If the sources are there, we write a neutral draft with every claim cited and submit it for review by a volunteer editor.",
    href: "/services/wikipedia-page-creation",
    img: "/assets/research-drafting.webp",
    alt: "A woman standing at a desk, working at a laptop",
    position: "50% 43%",
    icon: ICONS.draft,
  },
  {
    title: "Corrections and updates",
    text: "A wrong job title or an unsourced claim: we ask Wikipedia's editors to fix it on the article's talk page, with sources, and follow up.",
    href: "/services/wikipedia-page-corrections",
    img: "/assets/article-review.webp",
    alt: "A person holding an annotated printed document and a pen",
    position: "50% 58%",
    icon: ICONS.fix,
  },
  {
    title: "Monitoring",
    text: "We watch your article and tell you when something changes and what can be done about it.",
    href: "/services/wikipedia-monitoring",
    // Photo by Solé Gomez, Pexels image 35580877.
    img: "/assets/article-monitoring.webp",
    alt: "A laptop open to a Wikipedia article beside notes on a desk",
    position: "50% 50%",
    icon: ICONS.watch,
  },
  {
    title: "Training",
    text: "We show communications teams how Wikipedia works and how to ask for changes without making things worse.",
    href: "/services/wikipedia-training",
    // Photo by Mikhail Nilov, Pexels image 9301305.
    img: "/assets/team-training.webp",
    alt: "Two colleagues reviewing a laptop together at a table",
    position: "50% 46%",
    icon: ICONS.teach,
  },
];

/* The figures from the one study the section cites. Nothing here is derived:
   68% is a decline rate and the two below it are approval rates, so the
   labels, not the layout, carry which is which. */
const ODDS = [
  { n: 68, label: "of 1,009 drafts sent for review were declined" },
  { n: 15, label: "of business drafts were approved" },
  { n: 6, label: "of tech company drafts were approved" },
  { n: 57, label: "of declines gave notability as the reason" },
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
    icon: ICONS.draft,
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

/* Told once, on /how-we-work; borrowed here so the two can't drift apart. */
const PROCESS = getDoc("/how-we-work").sections[0].steps ?? [];

const GUIDES = GUIDE_ROWS.slice(0, 3).map((g) => ({ ...g, image: getDoc(g.href).image }));

const pad = (n: number) => String(n).padStart(2, "0");

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
      {children}
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Services",
          itemListElement: SERVICES.map((service, index) => ({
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
      <JsonLd data={faqLd(FAQ.slice(0, 6))} />
      {/* ------------------------------ hero ------------------------------ */}
      <section className="hero-c" aria-labelledby="headline">
        <div className="hero-c-media" aria-hidden="true">
          <Image src="/assets/advisory-boardroom.webp" fill alt="" priority sizes="100vw" />
        </div>
        <div className="wrap hero-c-inner">
          <div className="hero-c-copy">
            <p className="tag tag--light">Wikipedia consultancy</p>
            <Kinetic
              as="h1"
              id="headline"
              text="Wikipedia consulting that follows Wikipedia's rules"
              accent={["Wikipedia's", "rules"]}
            />
            <p className="lead">
              We&apos;ll tell you honestly whether you qualify for a Wikipedia article. If you do, we
              write a neutral, well-sourced draft and take it through Wikipedia&apos;s own review
              process, with our paid role disclosed from the first edit.
            </p>
            <div className="actions">
              <a className="btn hero-jump" href="#start-check">
                Check if I qualify <i aria-hidden="true" />
              </a>
              <Link className="btn btn--outline-light" href="/services/wikipedia-page-corrections">
                Fix an existing article <i aria-hidden="true" />
              </Link>
            </div>
            <ul className="hero-checks">
              <li>Verdict before any writing</li>
              <li>Paid role always disclosed</li>
              <li>Every request public</li>
            </ul>
          </div>

          <HeroForm />
        </div>
      </section>

      {/* ------------------------- promise boxes -------------------------- */}
      <section className="features" aria-label="Three things we promise">
        <div className="wrap">
          <ul className="features-grid">
            {PROMISES.map((p, i) => (
              <li className="feature reveal" key={p.title} data-d={i || undefined}>
                <span className="feature-ico">
                  <Icon>{p.icon}</Icon>
                </span>
                <div>
                  <h2>{p.title}</h2>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ----------------------------- about ------------------------------ */}
      <section className="about-c section" aria-labelledby="why-title">
        <div className="wrap about-c-inner">
          <div className="collage reveal">
            <figure className="collage-main">
              <Image
                src="/assets/reading-room.webp"
                alt="A reading room with rows of desks surrounded by library shelves"
                fill
                sizes="(max-width: 900px) 90vw, 520px"
              />
            </figure>
            <figure className="collage-small">
              <Image
                src="/assets/editorial-method.webp"
                alt="An editor reading through printed source material"
                fill
                sizes="(max-width: 900px) 50vw, 280px"
              />
            </figure>
            <div className="collage-badge">
              <strong>100%</strong>
              <span>of our Wikipedia requests are disclosed and public</span>
            </div>
          </div>

          <div className="about-c-copy reveal" data-d="1">
            <p className="tag">Why it matters</p>
            <Kinetic
              as="h2"
              id="why-title"
              text="Why Wikipedia is worth getting right"
              accent={["getting", "right"]}
            />
            <p className="lead">
              Your Wikipedia article is often one of the first results when someone searches your
              name. Search engines draw on it for the information panels beside results, and AI
              assistants learn from it. An error there tends to spread. Fixing it at the source, the
              right way, is usually the most lasting fix there is.
            </p>
            <ul className="checklist">
              <li>A written notability verdict</li>
              <li>Neutral drafts, every claim cited</li>
              <li>Requests made openly on talk pages</li>
              <li>Follow-up through Wikipedia&apos;s review</li>
            </ul>
            <div className="actions">
              <Link className="btn" href="/how-we-work">
                See how we work <i aria-hidden="true" />
              </Link>
              <Link className="alink" href="/about">
                About Mainspace <i aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- services ----------------------------- */}
      <section className="services-c section band-tint" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="head-row reveal">
            <div>
              <p className="tag">Our services</p>
              <Kinetic as="h2" id="services-title" text="What we do" accent={["do"]} />
            </div>
            <p className="lead">
              Everything we do on Wikipedia happens in public, under our disclosed accounts. You can
              read every request we make for you, and every reply from Wikipedia&apos;s editors.
            </p>
          </div>

          <div className="svc-cards">
            {SERVICES.map((s, i) => (
              <article className="svc-card reveal" key={s.href} data-d={(i % 3) || undefined}>
                <div className="svc-card-media">
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 400px"
                    style={{ objectPosition: s.position }}
                  />
                  <span className="svc-card-no" aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                </div>
                <div className="svc-card-body">
                  <span className="svc-card-ico">
                    <Icon>{s.icon}</Icon>
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                  <p>{s.text}</p>
                  <span className="alink" aria-hidden="true">
                    Read more <i />
                  </span>
                </div>
              </article>
            ))}

            <article className="svc-card svc-card--cta reveal" data-d="2">
              <div className="svc-card-body">
                <span className="svc-card-ico">
                  <Icon>{ICONS.verdict}</Icon>
                </span>
                <h3>Not sure where to start?</h3>
                <p>
                  Most clients start with a notability assessment. It tells you, and us, which of the
                  other services make sense.
                </p>
                <Link className="btn btn--light" href="/services">
                  See all services <i aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ---------------------------- the odds ---------------------------- */}
      <section className="odds-band section" aria-labelledby="risk-title">
        <span className="grain" aria-hidden="true" />
        <div className="wrap odds-band-inner">
          <div className="reveal">
            <p className="tag tag--light">The problem</p>
            <Kinetic
              as="h2"
              id="risk-title"
              text="Most paid Wikipedia pages don't last"
              accent={["don't", "last"]}
            />
            <div className="odds-copy">
              <p>
                Wikipedia is written by volunteers, and they&apos;re very good at spotting a page
                someone paid for. Articles that read like an ad get deleted, sometimes within hours.
                Editors who hide that they were paid get blocked, and their work is often removed with
                them.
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

          <div>
            <ul className="counters" aria-label="Draft review statistics">
              {ODDS.map((o, i) => (
                <li className="counter reveal" key={o.label} data-d={i || undefined}>
                  <p className="counter-num">
                    {/* Rendered at its real value so it reads with no JS;
                        Motion.tsx counts it up from 0 instead. */}
                    <b className="count" data-n={o.n}>
                      {o.n}
                    </b>
                    <span>%</span>
                  </p>
                  <p className="counter-label">{o.label}</p>
                </li>
              ))}
            </ul>
            <p className="stat-source">
              Source:{" "}
              <a
                href="https://www.luminodigital.com/wikipedia-afc-approval-rates-report"
                rel="noopener nofollow"
                target="_blank"
              >
                Lumino&apos;s Articles for Creation audit
              </a>
              , 1,009 submissions sampled in September and October 2025. Lumino is a Wikipedia
              consultancy, like us.
            </p>
          </div>
        </div>
      </section>

      {/* ----------------------------- process ---------------------------- */}
      <section className="process-c section" aria-labelledby="flow-title">
        <div className="wrap">
          <div className="head-center reveal">
            <p className="tag">How we work</p>
            <Kinetic
              as="h2"
              id="flow-title"
              text="From first email to a published article"
              accent={["published", "article"]}
            />
            <p className="lead">
              The process is slow and public. Here is what happens, in order, and who makes the
              decision at each step.
            </p>
          </div>

          <ol className="timeline">
            {PROCESS.map((step, i) => (
              <li className="tl-step reveal" key={i} data-d={(i % 4) || undefined}>
                <span className="tl-no" aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <p>
                  <RichText text={step} />
                </p>
              </li>
            ))}
          </ol>

          <div className="center-actions">
            <Link className="btn" href="/how-we-work">
              Read the full process <i aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* --------------------------- who we help -------------------------- */}
      <section className="who-c section band-tint" id="who-we-help" aria-labelledby="audience-title">
        <div className="wrap">
          <div className="head-row reveal">
            <div>
              <p className="tag">Who we help</p>
              <Kinetic as="h2" id="audience-title" text="Who we work with" accent={["with"]} />
            </div>
            <Link className="btn btn--outline" href="/who-we-help/companies">
              Start with companies <i aria-hidden="true" />
            </Link>
          </div>

          <ul className="who-cards">
            {AUDIENCES.map((a, i) => (
              <li key={a.href} className="reveal" data-d={i || undefined}>
                <Link className="who-card" href={a.href}>
                  <span className="who-ico">
                    <Icon>{a.icon}</Icon>
                  </span>
                  <span className="who-label">{a.label}</span>
                  <span className="who-go" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------- faq ------------------------------ */}
      <section className="faq-c section" aria-labelledby="faq-title">
        <div className="wrap faq-c-inner">
          <div className="reveal">
            <p className="tag">FAQ</p>
            <Kinetic as="h2" id="faq-title" text="Questions clients ask" accent={["ask"]} />
            <p className="lead">
              Straight answers about paid editing, notability, review times and what we can and
              can&apos;t promise.
            </p>
            <div className="faq-card">
              <p className="faq-card-title">Still have a question?</p>
              <p>
                For corrections, monitoring, training or a question, write to us here.
              </p>
              <Link className="btn" href="/contact">
                Contact us <i aria-hidden="true" />
              </Link>
              <p className="faq-card-phone">
                Or call{" "}
                <a href={PHONE_HREF}>{PHONE}</a>
              </p>
            </div>
          </div>

          <div className="acc">
            {FAQ.slice(0, 6).map((f, i) => (
              <details className="acc-item" key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>
                  <RichText text={f.a} />
                </p>
              </details>
            ))}
            <Link className="alink" href="/faq">
              See every question <i aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------ cta ------------------------------- */}
      <section className="cta-c" aria-labelledby="cta-title">
        <div className="wrap">
          <div className="cta-c-box">
            <div>
              <Kinetic as="h2" id="cta-title" text="Not sure if you qualify?" accent={["qualify?"]} />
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
        </div>
      </section>

      {/* ----------------------------- guides ----------------------------- */}
      <section className="guides-c section band-tint" aria-labelledby="guides-title">
        <div className="wrap">
          <div className="head-row reveal">
            <div>
              <p className="tag">Guides</p>
              <Kinetic as="h2" id="guides-title" text="Wikipedia guides" accent={["guides"]} />
              <p className="lead" style={{ marginTop: 14, maxWidth: "52ch" }}>
                What we would tell you if you called and asked. No sign-up, and nothing held back for
                a sales call.
              </p>
            </div>
            <Link className="btn btn--outline" href="/guides">
              All guides <i aria-hidden="true" />
            </Link>
          </div>

          <div className="guide-cards">
            {GUIDES.map((g, i) => (
              <article className="guide-card reveal" key={g.href} data-d={i || undefined}>
                {g.image && (
                  <div className="guide-card-media">
                    <Image
                      src={g.image.src}
                      alt={g.image.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 400px"
                    />
                    <span className="guide-card-tag">Guide</span>
                  </div>
                )}
                <div className="guide-card-body">
                  <h3>
                    <Link href={g.href}>{g.title}</Link>
                  </h3>
                  <p>{g.summary}</p>
                  <span className="alink" aria-hidden="true">
                    Read the guide <i />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
