import { CtaCard, LinksCard, SubHero } from "@/components/ArticlePage";
import { JsonLd } from "@/components/JsonLd";
import { WORK } from "@/content/portfolio";
import { breadcrumbLd, pageMeta } from "@/lib/site";

const URL = "/portfolio";
const TRAIL = [{ label: "Our Wikipedia work", href: null }];

export const metadata = pageMeta(
  URL,
  "Our Wikipedia editing work | Mainspace Advisory",
  "Articles our editors have contributed to on Wikipedia as volunteers, with a link to every one so you can read the history yourself.",
);

export default function PortfolioPage() {
  const count = WORK.reduce((n, group) => n + group.entries.length, 0);

  return (
    <>
      <JsonLd data={breadcrumbLd(TRAIL, URL)} />
      <SubHero
        trail={TRAIL}
        eyebrow="Our work"
        h1="Articles our editors have worked on"
        lead="Wikipedia keeps a public record of everything anyone does to an article. So rather than describe our work, here is where to go and read it."
        image={{
          src: "/assets/author-study.webp",
          alt: "An antique writing desk with an open journal and old books",
        }}
      />

      <div className="section">
        <div className="wrap doc-layout">
          <div className="article-flow">
            {/*
              The framing matters. This is volunteer editing, so none of these
              articles carries a paid-contribution disclosure, and presenting
              them as client work would contradict the disclosure policy set
              out on /editing-standards.
            */}
            <section>
              <p className="work-note">
                <strong>All volunteer work.</strong> Everything below was edited unpaid, in our own
                time, under our own accounts. None of it was done for a client. When we are paid, we
                say so on the article&apos;s talk page, every time, and you can check that the same
                way you can check this.
              </p>
              <p>
                Wikipedia articles are written by many people over many years. These are articles we
                have contributed to, not articles we own. Every one of them has other editors, and
                the full record of who changed what sits in the page history, open to anyone.
              </p>
            </section>

            {WORK.map((group) => (
              <section key={group.heading}>
                <h2>{group.heading}</h2>
                <p>{group.note}</p>
                <ul className="work-list">
                  {group.entries.map((entry) => (
                    <li key={entry.url}>
                      <a href={entry.url} rel="noopener">
                        <span className="work-title">{entry.title}</span>
                        <span className="work-desc">{entry.description}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <section>
              <h2>What this does and does not tell you</h2>
              <p>
                It tells you our editors know how Wikipedia works from the inside, and that our
                account history is open to inspection. It does not tell you that your subject
                qualifies for an article: that depends on what has been published about you, which
                is what the notability assessment is for.
              </p>
            </section>
          </div>

          <aside className="rail" aria-label="Next step">
            <CtaCard
              cta={{
                heading: "Check if you qualify",
                note: `${count} articles above, and none of them tells us whether yours is possible. The assessment does.`,
                href: "/notability-check",
                label: "Check if I qualify",
              }}
            />
            <LinksCard
              heading="Read next"
              items={[
                { label: "Our ethical Wikipedia editing standards", href: "/editing-standards" },
                { label: "Wikipedia pages for academics", href: "/who-we-help/academics" },
                { label: "About Mainspace Advisory", href: "/about" },
              ]}
            />
          </aside>
        </div>
      </div>
    </>
  );
}
