import Image from "next/image";
import Link from "next/link";

import { CtaCard, LinksCard, SubHero } from "@/components/ArticlePage";
import { JsonLd } from "@/components/JsonLd";
import { Kinetic } from "@/components/Kinetic";
import { breadcrumbLd, pageMeta } from "@/lib/site";

const URL = "/pricing";
const TRAIL = [{ label: "Pricing", href: null }];

export const metadata = pageMeta(
  URL,
  "Wikipedia consulting pricing | Mainspace Advisory",
  "The notability assessment is free. Starting prices for a new article, corrections and training. The figure for your project is confirmed in writing.",
);

const PLANS = [
  {
    name: "Notability assessment",
    price: "Free",
    from: false,
    text: "A written verdict on whether the sources are strong enough, before any draft is commissioned.",
    href: "/services/notability-assessment",
    link: "What the assessment covers",
  },
  {
    name: "New article",
    price: "$2,000",
    from: true,
    featured: true,
    text: "A neutral, cited draft, one round of changes with you, submission for review, up to three resubmissions, and one month of watching. A long source list can take it to $5,000. Full refund if it isn't accepted.",
    href: "/services/wikipedia-page-creation",
    link: "How a new article works",
  },
  {
    name: "Corrections",
    price: "$1,600",
    from: true,
    text: "Sourced requests on an article that already exists, posted on its talk page, with follow-up.",
    href: "/services/wikipedia-page-corrections",
    link: "Corrections and updates",
  },
  {
    name: "Training",
    price: "$2,000",
    from: true,
    text: "A session for a communications team on how Wikipedia works and how to ask for a change.",
    href: "/services/wikipedia-training",
    link: "Training",
  },
];

const DRIVERS = [
  {
    no: "01",
    title: "How much has been published about you",
    text: "This is the single biggest factor. A subject with six substantial profiles is a short job. A subject with two is a long one, and a subject with none isn't ready for an article yet. The free assessment tells you which you are.",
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
    text: "A new article includes one month of watching. After that month, monitoring is quoted on its own.",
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
  "We return a written notability assessment at no charge. If the sources are not there, we stop here and tell you what is missing.",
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
        lead="The notability assessment is free. We confirm the figure for any further work in writing after it."
      />

      <section className="wrap section" aria-labelledby="plans-title">
        <div className="sec-head reveal">
          <div>
            <p className="eyebrow">Starting prices</p>
            <Kinetic as="h2" id="plans-title" text="What the work costs" style={{ marginTop: 16 }} />
          </div>
          <p className="lead">
            The assessment is free. A new article, corrections and training use the published
            starting rates below.
          </p>
        </div>
        <div className="plan-grid">
          {PLANS.map((plan) => (
            <article className={plan.featured ? "plan plan--lead" : "plan"} key={plan.name}>
              <h3>{plan.name}</h3>
              <p className="plan-price">
                {plan.from && <span>From </span>}
                {plan.price}
              </p>
              <p>{plan.text}</p>
              <Link className="text-link" href={plan.href}>
                {plan.link}
              </Link>
            </article>
          ))}
        </div>
        <p className="plan-note">
          One month of watching is included with a new article. Monitoring after that is quoted
          separately. Nobody can promise what Wikipedia&apos;s reviewers decide, so we back the work
          instead: if your new article isn&apos;t accepted, we refund the fee in full.
        </p>
      </section>

      {/* the honest headline answer, given the weight it deserves */}
      <section className="price-lead" aria-labelledby="price-lead-title">
        <div className="wrap price-lead-inner">
          <figure className="editorial-photo price-media">
            <Image
              src="/assets/price-coverage.webp"
              alt="Folded newspapers with a business section visible"
              fill
              sizes="(max-width: 900px) 90vw, (max-width: 1370px) 42vw, 560px"
            />
          </figure>
          <div className="reveal" data-d="1">
            <p className="eyebrow">The short answer</p>
            <Kinetic
              as="h2"
              id="price-lead-title"
              text="The price depends on what has already been published about you"
              style={{ marginTop: 16 }}
            />
            <p className="lead" style={{ marginTop: 18 }}>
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
            That is why we confirm the price in writing after the free assessment, once we know
            all four.
          </p>
        </div>

        <div className="drivers">
          {DRIVERS.map((d, i) => (
            <article className="driver reveal" key={d.no} data-d={i || undefined}>
              <span className="driver-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24">{d.icon}</svg>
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
                Wikipedia&apos;s editors. No one can sell you a published article, which is why a new
                article comes with a full refund if Wikipedia doesn&apos;t accept it. If someone offers
                to sell you a guaranteed page, read our guide on{" "}
                <Link className="text-link" href="/guides/wikipedia-scams">
                  spotting Wikipedia scams
                </Link>
                .
              </p>
            </section>

            <section>
              <h2>What the rest of the market charges</h2>
              <p>
                The paid cards use those published starting rates. The assessment is free. Some
                firms charge more for a finished page, and some will not publish a number at all. Our
                guide to{" "}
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
                note: "The assessment is free. We confirm the price of any further work in writing after it.",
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
