import type { MetadataRoute } from "next";

import { DOC_PAGES } from "@/content/pages";
import { SITE } from "@/lib/site";

/** Pages that are not generated from content/pages.ts. */
const STATIC_PATHS = [
  "/",
  "/services",
  "/guides",
  "/faq",
  "/contact",
  "/notability-check",
  "/portfolio",
  "/pricing",
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC_PATHS, ...DOC_PAGES.map((p) => p.url)];
  return paths.map((path) => ({
    // next.config sets trailingSlash, so every canonical ends in a slash.
    // The sitemap has to agree, or every URL in it redirects once.
    url: `${SITE}${path.endsWith("/") ? path : `${path}/`}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
