import { JsonLd } from "@/components/JsonLd";
import { LinksCard, SubHero } from "@/components/ArticlePage";
import { NotabilityForm } from "@/components/NotabilityForm";
import { breadcrumbLd, pageMeta } from "@/lib/site";

const URL = "/notability-check";
const TRAIL = [{ label: "Start a notability check", href: null }];

export const metadata = pageMeta(
  URL,
  "Start a Wikipedia notability check | Mainspace Advisory",
  "Start a Wikipedia notability check: tell us about the person or organisation, send the coverage you know of, and we'll say if an article is realistic.",
);

const DOESNT_COUNT = [
  "Press releases and articles based on them.",
  "Your own website and social media.",
  "Paid or sponsored content.",
  "Interviews where you do most of the talking.",
  "Directory listings and databases.",
  "Brief mentions in someone else's story.",
];

export default function NotabilityCheckPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(TRAIL, URL)} />
      <SubHero
        trail={TRAIL}
        eyebrow="Notability check"
        h1="Start a Wikipedia notability check"
        lead="A Wikipedia notability check tells you whether the published record supports an article. The more good sources you send, the more useful our answer will be. Please don't worry if you're unsure what counts; sorting that out is our job."
        image={{
          src: "/assets/source-assessment.webp",
          alt: "Two colleagues going through printed sources at a table",
        }}
      />

      <div className="section">
        <div className="wrap form-page">
          <NotabilityForm />

          <aside className="rail" aria-label="Guidance on sources">
            <div className="rail-card">
              <h2>What doesn&apos;t count</h2>
              <ul>
                {DOESNT_COUNT.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                These can sometimes support a small fact inside an article, but they can&apos;t show
                that you&apos;re notable.
              </p>
            </div>
            <LinksCard
              heading="Not sure what to send?"
              items={[
                {
                  label: "Do I qualify for a Wikipedia article?",
                  href: "/guides/do-i-qualify-for-a-wikipedia-page",
                },
              ]}
            />
          </aside>
        </div>
      </div>
    </>
  );
}
