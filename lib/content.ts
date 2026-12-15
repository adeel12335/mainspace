import { DOC_PAGES } from "@/content/pages";
import type { DocPage } from "@/lib/types";

export function getDoc(url: string): DocPage {
  const page = DOC_PAGES.find((p) => p.url === url);
  if (!page) throw new Error(`No content for ${url}. Check content/pages.ts.`);
  return page;
}

/** The slugs sitting directly under a prefix, for generateStaticParams. */
export function slugsUnder(prefix: string): string[] {
  return DOC_PAGES.filter((p) => p.url.startsWith(`${prefix}/`)).map((p) =>
    p.url.slice(prefix.length + 1),
  );
}
