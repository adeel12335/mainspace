import { JsonLd } from "@/components/JsonLd";
import { IndexRows } from "@/components/IndexRows";
import { SubHero } from "@/components/ArticlePage";
import { GUIDE_ROWS } from "@/content/indexes";
import { breadcrumbLd, pageMeta } from "@/lib/site";

const URL = "/guides";
const TRAIL = [{ label: "Guides", href: null }];

export const metadata = pageMeta(
  URL,
  "Wikipedia guides | Mainspace Advisory",
  "Plain guides to Wikipedia notability, correction requests, page costs, scams and what to do when a draft is declined or deleted.",
);

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(TRAIL, URL)} />
      <SubHero
        trail={TRAIL}
        eyebrow="Guides"
        h1="Wikipedia guides"
        lead="What we would tell you if you called and asked. No sign-up, and nothing held back for a sales call."
        image={{
          src: "/assets/academic-library.webp",
          alt: "A university reading room lined with books and brass lamps",
        }}
      />
      <div className="wrap section">
        <IndexRows rows={GUIDE_ROWS} cta="Read the guide" />
      </div>
    </>
  );
}
