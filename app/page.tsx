import Image from "next/image";
import Link from "next/link";

import { HeroForm } from "@/components/HeroForm";
import { HeroMotif } from "@/components/HeroMotif";
import { Particles } from "@/components/Particles";
import { Kinetic } from "@/components/Kinetic";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "/",
  "Wikipedia consulting and page help | Mainspace Advisory",
  "A Wikipedia consultancy that tells you honestly if you qualify, writes neutral drafts for review and requests corrections. Paid editing always disclosed.",
);

const STATS = [
  { n: 68, label: "per cent of drafts in one review sample were declined" },
  { n: 15, label: "per cent of business drafts were approved" },
  { n: 6, label: "per cent of tech company drafts were approved" },
];

const MARQUEE = [
  "Notability",
  "Reliable sources",
  "Independent coverage",
  "Neutral tone",
  "Disclosed paid editing",
  "Articles for Creation",
];

const PHOTO_SERVICES = [
  {
    no: "01",
    title: "Notability assessment",
    text: "Before anything is written, we read what's been published about you and tell you in writing whether an article is likely to be accepted.",
    href: "/services/notability-assessment",
    img: "/assets/source-assessment.webp",
    alt: "Two people at a table turning the pages of printed documents",
    w: 840,
    h: 561,
  },
  {
    no: "02",
    title: "New articles",
    text: "If the sources are there, we write a neutral draft with every claim cited and submit it for review by a volunteer editor.",
    href: "/services/wikipedia-page-creation",
    img: "/assets/research-drafting.webp",
    alt: "A woman standing at a desk, working at a laptop",
    w: 840,
    h: 560,
  },
  {
    no: "03",
    title: "Corrections and updates",
    text: "A wrong job title or an unsourced claim: we ask Wikipedia's editors to fix it on the article's talk page, with sources, and follow up.",
    href: "/services/wikipedia-page-corrections",
    img: "/assets/article-review.webp",
    alt: "A person holding an annotated printed document and a pen",
    w: 560,
    h: 840,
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
        <path d="M3 25h22" />
        <path d="M6 25V6h10v19" />
        <path d="M16 12h6v13" />
        <path d="M9 10h4M9 14h4M9 18h4" />
      </>
    ),
  },
  {
    label: "Executives and founders",
    href: "/who-we-help/executives-and-founders",
    icon: (
      <>
        <circle cx="14" cy="9" r="5" />
        <path d="M4 25c0-5.5 4.5-9 10-9s10 3.5 10 9" />
      </>
    ),
  },
  {
    label: "Academics and researchers",
    href: "/who-we-help/academics",
    icon: (
      <>
        <path d="M14 5 2 11l12 6 12-6z" />
        <path d="M7 14v6c0 2 3.5 3.5 7 3.5s7-1.5 7-3.5v-6" />
        <path d="M26 11v7" />
      </>
    ),
  },
  {
    label: "Authors and artists",
    href: "/who-we-help/authors-and-artists",
    icon: (
      <>
        <path d="M4 24h5L24 9l-5-5L4 19z" />
        <path d="m17 6 5 5" />
        <path d="M4 24h20" />
      </>
    ),
  },
  {
    label: "Nonprofits and foundations",
    href: "/who-we-help/nonprofits",
    icon: <path d="M14 24S4 18 4 11.5A5.5 5.5 0 0 1 14 8a5.5 5.5 0 0 1 10 3.5C24 18 14 24 14 24Z" />,
  },
];

export default function HomePage() {
  return (
    <>
      {/* ------------------------------ hero ------------------------------ */}
      <section className="hero hero--split" aria-labelledby="headline">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/advisory-boardroom.webp" className="hero-bg" alt="" fetchPriority="high" />
        <span className="grain" aria-hidden="true" />
        <Particles />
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
              <Link className="btn" href="/notability-check">
                Check if I qualify <i aria-hidden="true" />
              </Link>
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
      <section className="deliverable section" aria-labelledby="risk-title">
        <div className="wrap">
          <div className="risk-head">
            <div className="reveal">
              <p className="eyebrow eyebrow--light">The problem</p>
              <Kinetic
                as="h2"
                id="risk-title"
                text="Most paid Wikipedia pages don't last"
                style={{ marginTop: 16 }}
              />
            </div>
            <div className="risk-copy reveal" data-d="1">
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

          <div className="stats">
            {STATS.map((s, i) => (
              <div className="stat reveal" key={s.n} data-d={i || undefined}>
                <b className="gauge-num" data-n={s.n}>
                  0
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <p className="stat-source reveal">
            Source: Wikify, a sample of 1,009 Articles for Creation submissions from late 2025.
          </p>
          <div className="motif-wrap" aria-hidden="true">
            <HeroMotif />
          </div>
        </div>
      </section>

      {/* ---------------------------- marquee ----------------------------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={i} style={{ display: "contents" }}>
              <span>{word}</span>
              <em />
            </span>
          ))}
        </div>
      </div>

      {/* --------------------------- what we do --------------------------- */}
      <section className="wrap section" id="services" aria-labelledby="services-title">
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
          {PHOTO_SERVICES.map((s, i) => (
            <article className="card reveal" key={s.no} data-d={i || undefined}>
              <div className="card-media">
                <Image src={s.img} alt={s.alt} width={s.w} height={s.h} />
                <span className="card-no" aria-hidden="true">
                  {s.no}
                </span>
              </div>
              <div className="card-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <Link className="alink" href={s.href}>
                  Read more <i aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="cards cards--pair">
          <article className="card card--row reveal">
            <div className="card-panel" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <path d="M3 24S11 11 24 11s21 13 21 13-8 13-21 13S3 24 3 24Z" />
                <circle cx="24" cy="24" r="6" />
              </svg>
              <span className="card-no">04</span>
            </div>
            <div className="card-body">
              <h3>Monitoring</h3>
              <p>
                We watch your article and tell you when something changes and what can be done about
                it.
              </p>
              <Link className="alink" href="/services/wikipedia-monitoring">
                Read more <i aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="card card--row reveal" data-d="1">
            <div className="card-panel" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <path d="M24 13 5 6v28l19 7 19-7V6z" />
                <path d="M24 13v28" />
              </svg>
              <span className="card-no">05</span>
            </div>
            <div className="card-body">
              <h3>Training</h3>
              <p>
                We show communications teams how Wikipedia works and how to ask for changes without
                making things worse.
              </p>
              <Link className="alink" href="/services/wikipedia-training">
                Read more <i aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* --------------------------- promises ----------------------------- */}
      <section className="band-soft section" aria-labelledby="promises-title">
        <div className="wrap">
          <p className="eyebrow reveal">Our promises</p>
          <Kinetic
            as="h2"
            id="promises-title"
            text="Three things we promise"
            style={{ marginTop: 16, marginBottom: "clamp(28px,3.4vw,44px)" }}
          />
          <div className="promises">
            {PROMISES.map((text, i) => (
              <div className="promise reveal" key={i} data-d={i || undefined}>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------ what we won't do ------------------------ */}
      <section className="wrap section" aria-labelledby="wont-title">
        <div className="wont reveal">
          <h2 id="wont-title">What we won&apos;t do</h2>
          <ul>
            {WONT.map((text, i) => (
              <li key={i}>{text}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* --------------------------- who we help -------------------------- */}
      <section className="band-soft section" id="who-we-help" aria-labelledby="audience-title">
        <div className="wrap">
          <p className="eyebrow reveal">Who we help</p>
          <Kinetic as="h2" id="audience-title" text="Who we work with" style={{ marginTop: 16 }} />
          <div className="audience reveal">
            {AUDIENCES.map((a) => (
              <Link href={a.href} key={a.href}>
                <span className="aud-ico" aria-hidden="true">
                  <svg viewBox="0 0 28 28">{a.icon}</svg>
                </span>
                {a.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------- why it matters ------------------------ */}
      <section className="section" aria-labelledby="why-title">
        <div className="wrap approach-inner">
          <figure className="approach-media reveal">
            <Image
              className="wipe"
              src="/assets/review-workspace.webp"
              alt="Two colleagues reading printed articles and checking sources at a desk"
              width={734}
              height={1100}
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
        BEFORE LAUNCH: a proof section. The content spec asks for one or two client
        quotes, with permission, or numbers you can stand behind. It also says: if
        you have none at launch, leave this section out, because a thin or invented
        proof section does more harm than no section. So it is omitted.
      */}

      {/* ------------------------------ cta ------------------------------- */}
      <section className="cta" aria-labelledby="cta-title">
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
