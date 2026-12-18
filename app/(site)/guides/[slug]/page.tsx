import { notFound } from "next/navigation";

import { ArticlePage } from "@/components/ArticlePage";
import { JsonLd } from "@/components/JsonLd";
import { getDoc, slugsUnder } from "@/lib/content";
import { articleLd } from "@/lib/schema";
import { breadcrumbLd, pageMeta } from "@/lib/site";

const PREFIX = "/guides";
/** Guides are editorial, so they also carry Article structured data. */
const IS_GUIDE = true;

export function generateStaticParams() {
  return slugsUnder(PREFIX).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getDoc(`${PREFIX}/${slug}`);
  return pageMeta(page.url, page.title, page.description);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getDoc(`${PREFIX}/${slug}`);
  if (!page) notFound();

  return (
    <>
      <JsonLd data={breadcrumbLd(page.trail, page.url)} />
      {IS_GUIDE && <JsonLd data={articleLd(page.url, page.h1, page.description, page.updated?.iso, page.published)} />}
      <ArticlePage page={page} />
    </>
  );
}
