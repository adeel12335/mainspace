import { CtaCard, LinksCard, SubHero } from "@/components/ArticlePage";
import { JsonLd } from "@/components/JsonLd";
import { RichText } from "@/components/RichText";
import { FAQ } from "@/content/faq";
import { faqLd } from "@/lib/schema";
import { breadcrumbLd, pageMeta } from "@/lib/site";

const URL = "/faq";
const TRAIL = [{ label: "FAQ", href: null }];

export const metadata = pageMeta(
  URL,
  "Wikipedia consulting FAQ | Mainspace Advisory",
  "Straight answers about paid Wikipedia editing, notability, review times, negative content, costs and Wikipedia scams.",
);

export default function FaqPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(TRAIL, URL)} />
      <JsonLd data={faqLd(FAQ)} />
      <SubHero
        trail={TRAIL}
        eyebrow="Questions"
        h1="Wikipedia consulting: questions clients ask"
        lead="Straight answers about paid editing, notability, review times and what we can and can't promise."
        image={{
          src: "/assets/research-drafting.webp",
          alt: "A consultant working at a laptop in a quiet office",
        }}
      />
      <div className="section">
        <div className="wrap doc-layout">
          <div className="article-flow article-flow--qa">
            {FAQ.map((item) => (
              <section key={item.q}>
                <h2>{item.q}</h2>
                <p>
                  <RichText text={item.a} />
                </p>
              </section>
            ))}
          </div>

          <aside className="rail" aria-label="Next step">
            <CtaCard
              cta={{
                heading: "Still unsure?",
                note: "Send the best coverage you know of and we'll tell you whether an article is realistic.",
                href: "/notability-check",
                label: "Check if I qualify",
              }}
            />
            <LinksCard
              heading="Read next"
              items={[
                { label: "Do I qualify for a Wikipedia article?", href: "/guides/do-i-qualify-for-a-wikipedia-page" },
                { label: "Our editing standards", href: "/editing-standards" },
                { label: "How our process works", href: "/how-we-work" },
              ]}
            />
          </aside>
        </div>
      </div>
    </>
  );
}
