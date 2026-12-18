import type { MetadataRoute } from "next";

import { DOC_PAGES } from "@/content/pages";
import { GUIDE_UPDATED_ISO } from "@/lib/schema";
import { SITE } from "@/lib/site";

/**
 * Pages that are not generated from content/pages.ts, with the date each one's
 * content last changed. Search engines only trust lastmod when it is accurate,
 * so update a date here when that page (or the component or content file it
 * shows) changes. Pages in content/pages.ts carry their own `updated` field.
 */
const STATIC_PAGES: Record<string, string> = {
  "/": "2026-12-18",
  "/services": "2026-12-18",
  "/guides": "2026-12-18",
  "/faq": "2026-12-18",
  "/contact": "2026-12-18",
  "/notability-check": "2026-12-18",
  "/portfolio": "2026-12-17",
  "/pricing": "2026-12-18",
};
const STATIC_PATHS = Object.keys(STATIC_PAGES);

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const revised = new Map(
    DOC_PAGES.flatMap((page) =>
      page.updated ? [[page.url.replace(/\/$/, "") || "/", page.updated.iso] as const] : [],
    ),
  );
  const paths = [...STATIC_PATHS, ...DOC_PAGES.map((p) => p.url)];
  return paths.map((path) => ({
    // next.config sets trailingSlash, so every canonical ends in a slash.
    // The sitemap has to agree, or every URL in it redirects once.
    url: `${SITE}${path.endsWith("/") ? path : `${path}/`}`,
    lastModified: STATIC_PAGES[path] ?? revised.get(path.replace(/\/$/, "") || "/") ?? GUIDE_UPDATED_ISO,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
