import Image from "next/image";
import Link from "next/link";

import { CtaCard, LinksCard, SubHero } from "@/components/ArticlePage";
import { JsonLd } from "@/components/JsonLd";
import { Kinetic } from "@/components/Kinetic";
import { Particles } from "@/components/Particles";
import { breadcrumbLd, pageMeta } from "@/lib/site";

const URL = "/pricing";
const TRAIL = [{ label: "Pricing", href: null }];

export const metadata = pageMeta(
  URL,
  "Wikipedia consulting pricing | Mainspace Advisory",
  "What Wikipedia consulting costs with Mainspace Advisory, what each fee covers, and what happens if a draft is declined.",
);

/*
  The spec's starting-price list is left out until the client supplies figures.
  Rather than show an empty page, this one answers the question underneath the
  question: what makes one project cost more than another, and when you get a
  number. Every factor below is drawn from the service pages, not invented.

  BEFORE LAUNCH: restore the price list from the content spec, section 17:
    Notability assessment: free or a price
    New article, including up to N resubmissions: from X
    Corrections and updates: from X per article
    Monitoring: X per month
    Training: X per session
  Plus an "If a draft is declined" policy and payment terms.
*/

const DRIVERS = [
  {
    no: "01",
    title: "How much has been published about you",
    text: "This is the single biggest factor. A subject with six substantial profiles is a short job. A subject with two is a long one, and a subject with none is a job we turn down.",
    icon: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 5 5" />
        <path d="M8.5 11h5" />
      </>
    ),
  },
  {
    no: "02",
    title: "A new article or an existing one",
    text: "A new article is written from scratch and goes through Articles for Creation. Changes to an article that already exists are proposed on its talk page, one at a time.",
    icon: (
      <>
        <path d="M6 3h8l4 4v14H6z" />
        <path d="M14 3v4h4" />
        <path d="M9 12h6M9 16h4" />
      </>
    ),
  },
  {
    no: "03",
    title: "How many rounds the reviewers take",
    text: "Most drafts are declined at least once. Fixing a sourcing problem is quick. Being told the subject is not notable is not something more work can solve.",
    icon: (
      <>
        <path d="M4 12a8 8 0 1 1 2.5 5.8" />
        <path d="M4 18v-5h5" />
      </>
    ),
  },
  {
    no: "04",
    title: "Whether you want watching afterwards",
    text: "Once an article is live anyone can edit it. Monitoring is a separate, ongoing service rather than part of the build.",
    icon: (
      <>
        <path d="M1.8 12S5.5 5.5 12 5.5 22.2 12 22.2 12 18.5 18.5 12 18.5 1.8 12 1.8 12Z" />
        <circle cx="12" cy="12" r="2.6" />
      </>
    ),
  },
];

const STEPS = [
  "You send us the subject and the coverage you know of. Nothing is charged for that conversation.",
  "We return a written notability assessment. If the sources are not there, we stop here and tell you what is missing.",
  "If they are, we put the scope and the price in writing, including what we can and cannot control. No work starts until you agree to it.",
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(TRAIL, URL)} />
      <SubHero
        trail={TRAIL}
        eyebrow="Pricing"
        h1="Wikipedia consulting pricing"
        lead="We price each project after the notability assessment, once we know what the work involves."
      />

      {/* the honest headline answer, given the weight it deserves */}
      <section className="price-lead" aria-labelledby="price-lead-title">
        <Particles />
        <div className="wrap price-lead-inner">
          <figure className="price-media reveal">
            <Image
              className="wipe"
              src="/assets/price-coverage.webp"
              alt="A stack of folded newspapers, one open at a business section"
              width={1600}
              height={1067}
              priority={false}
            />
          </figure>
          <div className="reveal" data-d="1">
            <p className="eyebrow eyebrow--light">The short answer</p>
            <Kinetic
              as="h2"
              id="price-lead-title"
              text="The price depends on what has already been published about you"
              style={{ marginTop: 16 }}
            />
            <p className="lead lead--light" style={{ marginTop: 18 }}>
              Not on how big your company is, and not on how quickly you need it. The research
              behind a well-sourced subject takes days. The research behind a thin one takes weeks
              and often ends in us saying no. That is why the assessment comes first and the number
              comes second.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="drivers-title">
        <div className="sec-head reveal">
          <div>
            <p className="eyebrow">What moves the number</p>
            <Kinetic as="h2" id="drivers-title" text="Four things decide the cost" style={{ marginTop: 16 }} />
          </div>
          <p className="lead">
            Any firm quoting before it knows these is guessing, or selling you something it cannot
            deliver.
          </p>
        </div>

        <div className="drivers">
          {DRIVERS.map((d, i) => (
            <article className="driver reveal" key={d.no} data-d={i || undefined}>
              <span className="driver-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24">{d.icon}</svg>
              </span>
              <span className="driver-no" aria-hidden="true">
                {d.no}
              </span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band-soft section" aria-labelledby="quote-title">
        <div className="wrap doc-layout">
          <div className="article-flow">
            <section>
              <p className="eyebrow">How you get a number</p>
              <Kinetic as="h2" id="quote-title" text="Three steps, and you can stop after the first" style={{ marginTop: 16 }} />
              <ol className="steps-list" style={{ marginTop: 20 }}>
                {STEPS.map((s, i) => (
                  <li key={i}>
                    <span className="step-n" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p>{s}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2>What you&apos;re paying for</h2>
              <p>
                You&apos;re paying for research and writing, and for the time we spend working with
                Wikipedia&apos;s editors. You&apos;re not paying for a published article, because no
                one can sell you that. If someone offers to, read our guide on{" "}
                <Link className="text-link" href="/guides/wikipedia-scams">
                  spotting Wikipedia scams
                </Link>
                .
              </p>
            </section>

            <section>
              <h2>What the rest of the market charges</h2>
              <p>
                Published figures run from a notability audit at $700 to page creation in the low
                thousands, with agency projects reaching five figures. At the bottom end, firms
                quoting $200 to $800 are the ones whose customers most often report being asked for
                more later. Our guide to{" "}
                <Link className="text-link" href="/guides/wikipedia-page-cost">
                  what a Wikipedia page costs
                </Link>{" "}
                sets out each figure with its source, checked in December 2026.
              </p>
            </section>
          </div>

          <aside className="rail" aria-label="Next step">
            <CtaCard
              cta={{
                heading: "Get a price for your project",
                note: "It starts with the assessment. We confirm the price in writing after it.",
                href: "/notability-check",
                label: "Check if I qualify",
              }}
            />
            <LinksCard
              heading="Read next"
              items={[
                { label: "How much does a Wikipedia page cost?", href: "/guides/wikipedia-page-cost" },
                { label: "How to spot a Wikipedia scam", href: "/guides/wikipedia-scams" },
                { label: "Our Wikipedia page creation process", href: "/how-we-work" },
              ]}
            />
          </aside>
        </div>
      </section>
    </>
  );
}
