import { JsonLd } from "@/components/JsonLd";
import { IndexRows } from "@/components/IndexRows";
import { SubHero } from "@/components/ArticlePage";
import { SERVICE_ROWS } from "@/content/indexes";
import { breadcrumbLd, pageMeta } from "@/lib/site";

const URL = "/services";
const TRAIL = [{ label: "Services", href: null }];

export const metadata = pageMeta(
  URL,
  "Wikipedia consulting services | Mainspace Advisory",
  "Wikipedia consulting services: notability assessments, new page drafts, correction requests, monitoring and training, all with disclosed paid editing.",
);

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(TRAIL, URL)} />
      <SubHero
        trail={TRAIL}
        eyebrow="Services"
        h1="Wikipedia consulting services"
        lead="Everything we do on Wikipedia happens in public, under our disclosed accounts. You can read every request we make for you, and every reply from Wikipedia's editors."
        image={{
          src: "/assets/advisory-hero.webp",
          alt: "Colleagues around a meeting table going through documents",
        }}
      />
      <div className="wrap section">
        <p className="lead measure reveal" style={{ marginBottom: "clamp(30px,3.6vw,48px)" }}>
          Most clients start with a notability assessment. It tells you, and us, which of the other
          services make sense.
        </p>
        <IndexRows rows={SERVICE_ROWS} cta="Read more" />
        {/*
          The content spec leaves out translation into other language Wikipedias,
          Wikimedia Commons images and Wikidata work. Add them here if offered.
        */}
      </div>
    </>
  );
}
