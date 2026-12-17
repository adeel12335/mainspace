import { ArticlePage } from "@/components/ArticlePage";
import { JsonLd } from "@/components/JsonLd";
import { getDoc } from "@/lib/content";
import { breadcrumbLd, pageMeta } from "@/lib/site";

const page = getDoc("/editing-standards");

export const metadata = pageMeta(page.url, page.title, page.description);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd(page.trail, page.url)} />
      <ArticlePage page={page} />
    </>
  );
}
