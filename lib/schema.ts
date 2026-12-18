import { SITE, SITE_NAME } from "@/lib/site";

// The spec asks for a named, qualified author, which carries more weight with
// Google. Swap the organisation below for the person once that is decided.
export const GUIDE_AUTHOR = SITE_NAME;
export const GUIDE_UPDATED_ISO = "2026-12-15";

export function articleLd(
  url: string,
  headline: string,
  description: string,
  updatedIso?: string,
  publishedIso?: string,
) {
  const canonical = `${SITE}${url.endsWith("/") ? url : `${url}/`}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: canonical,
    author: { "@id": `${SITE}/#organization`, name: GUIDE_AUTHOR },
    publisher: { "@id": `${SITE}/#organization` },
    // Published stays the day the guide first went up; modified moves with edits.
    dateModified: updatedIso ?? publishedIso ?? GUIDE_UPDATED_ISO,
    datePublished: publishedIso ?? GUIDE_UPDATED_ISO,
    inLanguage: "en",
  };
}

export function serviceLd(url: string, name: string, description: string) {
  const canonical = `${SITE}${url.endsWith("/") ? url : `${url}/`}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: canonical,
    serviceType: name,
    areaServed: "Worldwide",
    provider: { "@id": `${SITE}/#organization` },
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
