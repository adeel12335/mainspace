import { SITE, SITE_NAME } from "@/lib/site";

// The spec asks for a named, qualified author, which carries more weight with
// Google. Swap the organisation below for the person once that is decided.
export const GUIDE_AUTHOR = SITE_NAME;
export const GUIDE_UPDATED_ISO = "2026-12-15";

export function articleLd(url: string, headline: string, description: string, updatedIso?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: SITE + url,
    author: { "@type": "Organization", name: GUIDE_AUTHOR, url: `${SITE}/about` },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE}/assets/logo.svg` },
    },
    dateModified: updatedIso ?? GUIDE_UPDATED_ISO,
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/`/g, "");
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plain(item.a) },
    })),
  };
}
