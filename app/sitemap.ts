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
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC_PATHS, ...DOC_PAGES.map((p) => p.url)];
  return paths.map((path) => ({
    url: path === "/" ? `${SITE}/` : `${SITE}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
