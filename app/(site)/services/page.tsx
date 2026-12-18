import Image from "next/image";
import Link from "next/link";

import { SubHero } from "@/components/ArticlePage";
import { JsonLd } from "@/components/JsonLd";
import { Kinetic } from "@/components/Kinetic";
import { NavIcon } from "@/components/NavIcons";
import { RichText } from "@/components/RichText";
import { FAQ } from "@/content/faq";
import { SERVICE_ROWS } from "@/content/indexes";
import { getDoc } from "@/lib/content";
import { PHONE, PHONE_HREF, WHATSAPP, WHATSAPP_HREF, breadcrumbLd, pageMeta } from "@/lib/site";

const URL = "/services";
const TRAIL = [{ label: "Services", href: null }];

export const metadata = pageMeta(
  URL,
  "Wikipedia consulting services | Mainspace Advisory",
  "Wikipedia consulting services: notability assessments, new page drafts, correction requests, monitoring and training, all within Wikipedia's rules.",
);

/* Photography and the longer line for each service. The title and summary
   come from content/indexes.ts, so this page and the index can't drift. */
const EXTRA: Record<string, { img: string; alt: string; position: string; icon: string; text: string }> = {
  "/services/notability-assessment": {
    img: "/assets/source-assessment.webp",
    alt: "Two people at a table turning the pages of printed documents",
    position: "50% 56%",
    icon: "search",
    text: "Before anything is written, we read what's been published about you and tell you in writing whether an article is likely to be accepted.",
  },
  "/services/wikipedia-page-creation": {
    img: "/assets/research-drafting.webp",
    alt: "A woman standing at a desk, working at a laptop",
    position: "50% 43%",
    icon: "draft",
    text: "If the sources are there, we write a neutral draft with every claim cited and submit it for review by a volunteer editor.",
  },
  "/services/wikipedia-page-corrections": {
    img: "/assets/article-review.webp",
    alt: "A person holding an annotated printed document and a pen",
    position: "50% 58%",
    icon: "fix",
    text: "A wrong job title or an unsourced claim: we ask Wikipedia's editors to fix it on the article's talk page, with sources, and follow up.",
  },
  "/services/wikipedia-monitoring": {
    // Photo by Solé Gomez, Pexels image 35580877.
    img: "/assets/article-monitoring.webp",
    alt: "A laptop open to a Wikipedia article beside notes on a desk",
    position: "50% 50%",
    icon: "watch",
    // The index summary already says this; the line adds only the second half.
    text: "We tell you when something changes, and what can be done about it.",
  },
  "/services/wikipedia-training": {
    // Photo by Mikhail Nilov, Pexels image 9301305.
    img: "/assets/team-training.webp",
    alt: "Two colleagues reviewing a laptop together at a table",
    position: "50% 46%",
    icon: "teach",
    text: "We show communications teams how Wikipedia works and how to ask for changes without making things worse.",
  },
};

/* The first three steps of the process on /how-we-work, which are the same
   for every service. Short titles here; the step text is the page's own. */
const STEPS = getDoc("/how-we-work").sections[0].steps ?? [];
const START = [
  { title: "Tell us who it's about", icon: "person", text: STEPS[0] },
  { title: "Get a written verdict", icon: "check", text: STEPS[1] },
  { title: "Agree the scope in writing", icon: "doc", text: STEPS[2] },
];

/* The questions people ask before choosing a service. */
const QUESTIONS = ["What does it cost?", "How do I know if I qualify?", "How long does it take?"]
  .map((q) => FAQ.find((f) => f.q === q))
  .filter((f): f is (typeof FAQ)[number] => Boolean(f));

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(TRAIL, URL)} />
      <SubHero
        trail={TRAIL}
        eyebrow="Services"
        h1="Wikipedia consulting services"
        lead="From the free assessment to the finished article, we handle the research, the writing and the work with Wikipedia's editors."
        image={{
          src: "/assets/advisory-hero.webp",
          alt: "Colleagues around a meeting table going through documents",
        }}
      />

      {/* ----------------------- how every project starts ----------------------- */}
      <section className="features features--sub" aria-labelledby="start-title">
        <div className="wrap">
          <h2 className="sr-only" id="start-title">
            How every project starts
          </h2>
          <ol className="features-grid">
            {START.map((s, i) => (
              <li className="feature reveal" key={s.title} data-d={i || undefined}>
                <span className="feature-ico">
                  <NavIcon name={s.icon} />
                </span>
                <div>
                  <p className="feature-step">Step {i + 1}</p>
                  <h3>{s.title}</h3>
                  <p>
                    <RichText text={s.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------ services ------------------------------- */}
      <section className="section svc-page" aria-labelledby="list-title">
        <div className="wrap">
          <div className="head-center reveal">
            <p className="tag">What we do</p>
            <Kinetic as="h2" id="list-title" text="What we do" accent={["do"]} />
            <p className="lead">
              Most clients start with a notability assessment. It tells you, and us, which of the
              other services make sense.
            </p>
          </div>

          <div className="svc-rows-x">
            {SERVICE_ROWS.map((row, i) => {
              const x = EXTRA[row.href];
              return (
                <article className="svc-x reveal" key={row.href}>
                  <div className="svc-x-media">
                    <Image
                      src={x.img}
                      alt={x.alt}
                      fill
                      sizes="(max-width: 900px) 92vw, 560px"
                      style={{ objectPosition: x.position }}
                    />
                    <span className="svc-x-no" aria-hidden="true">
                      {row.no ?? String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="svc-x-body">
                    <span className="svc-x-ico">
                      <NavIcon name={x.icon} />
                    </span>
                    <p className="tag">Service {row.no ?? i + 1}</p>
                    <h3>
                      <Link href={row.href}>{row.title}</Link>
                    </h3>
                    <p className="svc-x-summary">{row.summary}</p>
                    <p className="svc-x-text">{x.text}</p>
                    <div className="actions">
                      <Link className="btn" href={row.href}>
                        Read more<span className="sr-only"> about {row.title.toLowerCase()}</span>{" "}
                        <i aria-hidden="true" />
                      </Link>
                      <Link className="alink" href="/notability-check">
                        Check if I qualify <i aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {/*
            The content spec leaves out translation into other language Wikipedias,
            Wikimedia Commons images and Wikidata work. Add them here if offered.
          */}
        </div>
      </section>

      {/* ------------------------------- pricing -------------------------------- */}
      <section className="price-band" aria-labelledby="price-title">
        <span className="grain" aria-hidden="true" />
        <div className="wrap price-band-inner">
          <div className="reveal">
            <p className="tag tag--light">Pricing</p>
            <Kinetic
              as="h2"
              id="price-title"
              text="The assessment is free"
              accent={["free"]}
            />
            <p>
              A notability assessment costs nothing. A new article starts at $2,000. We confirm
              your figure in writing after the assessment.
            </p>
          </div>
          <div className="actions reveal" data-d="1">
            <Link className="btn btn--light" href="/pricing">
              How pricing works <i aria-hidden="true" />
            </Link>
            <Link className="btn btn--outline-light" href="/guides/wikipedia-page-cost">
              What a page costs <i aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------------------- faq ---------------------------------- */}
      <section className="faq-c section" aria-labelledby="sfaq-title">
        <div className="wrap faq-c-inner">
          <div className="reveal">
            <p className="tag">Before you choose</p>
            <Kinetic as="h2" id="sfaq-title" text="Questions clients ask" accent={["ask"]} />
            <p className="lead">
              Straight answers about notability, review times, cost and what we can and
              can&apos;t promise.
            </p>
            <div className="faq-card">
              <p className="faq-card-title">Still have a question?</p>
              <p>For corrections, monitoring, training or a question, write to us here.</p>
              <Link className="btn" href="/contact">
                Contact us <i aria-hidden="true" />
              </Link>
              <p className="faq-card-phone">
                Or call{" "}
                <a href={PHONE_HREF}>{PHONE}</a>
                <br />
                Or WhatsApp{" "}
                <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                  {WHATSAPP}
                </a>
              </p>
            </div>
          </div>
          <div className="acc">
            {QUESTIONS.map((f, i) => (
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

    </>
  );
}
