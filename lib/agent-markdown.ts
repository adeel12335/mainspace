import { BOILERPLATE, EMAIL, LOCATION, PHONE, SITE, SITE_NAME, WHATSAPP } from "@/lib/site";

const HOME = `# ${SITE_NAME}

${BOILERPLATE}

Contact: ${EMAIL}
Phone: ${PHONE}
WhatsApp: ${WHATSAPP}
Based in: ${LOCATION}
Site: ${SITE}/

We tell you honestly whether you qualify for a Wikipedia article. If you do, we write a neutral, well-sourced draft and take it through Wikipedia's own review process, openly and by Wikipedia's rules. We will not guarantee what volunteer editors decide.

## Direct answers

- Can you guarantee an article gets published? No one can; volunteer reviewers decide. If a new article isn't accepted, we refund the fee in full.
- Is paying someone to edit Wikipedia allowed? Yes, if it is disclosed. We disclose the paid role and propose changes instead of editing directly.
- How do I know if I qualify? Independent, reliable sources must have written about you in some depth.
- Can you remove something negative? Only when it is wrong, out of date, or unsourced. Accurate, well-sourced criticism stays.

## Services

- [Notability assessment](${SITE}/services/notability-assessment/): Before anything is written, we read what has been published and say in writing whether an article is likely to be accepted. The assessment is free.
- [New articles](${SITE}/services/wikipedia-page-creation/): If the sources are there, we write a neutral draft with every claim cited and submit it for review by a volunteer editor.
- [Corrections and updates](${SITE}/services/wikipedia-page-corrections/): We ask Wikipedia's editors to fix a wrong fact or an unsourced claim on the article's talk page, with sources.
- [Monitoring](${SITE}/services/wikipedia-monitoring/): We watch an article and say when something changes and what can be done about it.
- [Training](${SITE}/services/wikipedia-training/): We show communications teams how Wikipedia works and how to ask for changes without making things worse.

## Who we help

- [Companies](${SITE}/who-we-help/companies/)
- [Executives and founders](${SITE}/who-we-help/executives-and-founders/)
- [Academics and researchers](${SITE}/who-we-help/academics/)
- [Authors and artists](${SITE}/who-we-help/authors-and-artists/)
- [Nonprofits and foundations](${SITE}/who-we-help/nonprofits/)

## More

- [Pricing](${SITE}/pricing/)
- [How we work](${SITE}/how-we-work/)
- [Editing standards](${SITE}/editing-standards/)
- [Guides](${SITE}/guides/)
- [FAQ](${SITE}/faq/)
- [About](${SITE}/about/)
- [Contact](${SITE}/contact/)
- [Privacy policy](${SITE}/privacy/)
- [Terms and conditions](${SITE}/terms/)
- [Full site map for agents](${SITE}/llms.txt)
`;

const PAGES: Record<string, { title: string; summary: string }> = {
  "/services": {
    title: "Services",
    summary:
      "Notability assessment, new articles, corrections and updates, monitoring, and training, all within Wikipedia's rules.",
  },
  "/services/notability-assessment": {
    title: "Notability assessment",
    summary:
      "Before anything is written, we read what has been published about the subject and say in writing whether an article is likely to be accepted. The assessment is free.",
  },
  "/services/wikipedia-page-creation": {
    title: "New articles",
    summary:
      "If the sources are there, we write a neutral draft with every claim cited and submit it for review by a volunteer editor.",
  },
  "/services/wikipedia-page-corrections": {
    title: "Corrections and updates",
    summary:
      "We ask Wikipedia's editors to fix a wrong fact or an unsourced claim on the article's talk page, with sources, and we follow up.",
  },
  "/services/wikipedia-monitoring": {
    title: "Monitoring",
    summary: "We watch an article and say when something changes and what can be done about it.",
  },
  "/services/wikipedia-training": {
    title: "Training",
    summary:
      "We show communications teams how Wikipedia works and how to ask for changes without making things worse.",
  },
  "/pricing": {
    title: "Pricing",
    summary:
      "The notability assessment is free. New article from $2,000, including one month of watching, fully refunded if it isn't accepted. Corrections from $1,600. Training from $2,000. The project figure is confirmed in writing after the assessment.",
  },
  "/about": {
    title: "About",
    summary: BOILERPLATE,
  },
  "/how-we-work": {
    title: "How we work",
    summary:
      "How a matter moves from the notability check to a disclosed request on Wikipedia, and what we will not do.",
  },
  "/editing-standards": {
    title: "Editing standards",
    summary:
      "The rules we work under: disclosure, no hidden accounts, no guaranteed outcomes, and no attempt to remove accurate, sourced criticism.",
  },
  "/faq": {
    title: "Questions clients ask",
    summary: "Answers to the questions clients ask before commissioning Wikipedia work.",
  },
  "/guides": {
    title: "Guides",
    summary:
      "Practical guides on qualifying for a Wikipedia page, asking for a correction, spotting scams, company pages, cost, declined or deleted pages, and how long approval takes.",
  },
  "/contact": {
    title: "Contact",
    summary: `Write to ${EMAIL}. Nothing is sent until you review it in your own email program.`,
  },
  "/privacy": {
    title: "Privacy policy",
    summary:
      "Contact and notability forms are stored in the site database and emailed to info@mainspaceadvisory.com. The forms use Google reCAPTCHA, which may set a cookie. The public site uses Google Analytics and Google Ads, which set cookies, to count visits and measure ad results (no names, emails, phone numbers or messages are sent to Google); the tawk.to live chat sets its own cookies and stores chat messages. Ask info@ to delete an enquiry or a chat.",
  },
  "/terms": {
    title: "Terms and conditions",
    summary:
      "The notability assessment is free. Price and payment are agreed in writing before paid work starts. If Wikipedia does not accept a new article, the fee is refunded in full. Clients are named on Wikipedia as the disclosure rules require. Nobody controls what Wikipedia's volunteers decide.",
  },
  "/notability-check": {
    title: "Notability check",
    summary:
      "Start a check by telling us who or what the article would be about. You can add sources in the next step.",
  },
  "/portfolio": {
    title: "Articles we have worked on",
    summary: "Wikipedia articles our editors have contributed to as unpaid volunteers, under their own accounts. None of it was client work.",
  },
  "/who-we-help/companies": {
    title: "Companies",
    summary: "Wikipedia work for companies, starting with whether the company is notable enough.",
  },
  "/who-we-help/executives-and-founders": {
    title: "Executives and founders",
    summary: "Wikipedia work for executives and founders.",
  },
  "/who-we-help/academics": {
    title: "Academics and researchers",
    summary: "Wikipedia work for academics and researchers.",
  },
  "/who-we-help/authors-and-artists": {
    title: "Authors and artists",
    summary: "Wikipedia work for authors and artists.",
  },
  "/who-we-help/nonprofits": {
    title: "Nonprofits and foundations",
    summary: "Wikipedia work for nonprofits and foundations.",
  },
  "/guides/do-i-qualify-for-a-wikipedia-page": {
    title: "Do I qualify for a Wikipedia page?",
    summary: "How Wikipedia's notability tests work, and why most paid drafts are declined.",
  },
  "/guides/how-to-correct-a-wikipedia-article": {
    title: "How to ask for a correction",
    summary: "How to ask volunteer editors to correct an article without making the problem worse.",
  },
  "/guides/wikipedia-scams": {
    title: "How to spot a Wikipedia scam",
    summary: "How to recognise someone selling a guaranteed Wikipedia page.",
  },
  "/guides/how-to-create-a-wikipedia-page-for-your-company": {
    title: "Creating a company page",
    summary: "What has to be true before a company page is worth drafting.",
  },
  "/guides/wikipedia-page-cost": {
    title: "What a page costs",
    summary: "What Wikipedia page work actually costs, and what the price should include.",
  },
  "/guides/how-long-does-wikipedia-approval-take": {
    title: "How long approval takes",
    summary: "Wikipedia's review of a new draft usually takes weeks, often months; a decline restarts the wait. How to avoid delays.",
  },
  "/guides/wikipedia-page-declined-or-deleted": {
    title: "If a page was declined or deleted",
    summary: "What to do when a draft was declined or an article was deleted.",
  },
};

function normalise(pathname: string) {
  const path = pathname.split("?")[0].split("#")[0];
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path || "/";
}

/** Markdown body for an agent that asked for text/markdown. */
export function markdownFor(pathname: string) {
  const path = normalise(pathname);
  if (path === "/") return HOME;

  const page = PAGES[path];
  if (!page) {
    return `# ${SITE_NAME}

That path is not a page we publish a Markdown copy of.

${BOILERPLATE}

- [Home](${SITE}/)
- [Full site map for agents](${SITE}/llms.txt)
`;
  }

  return `# ${page.title} | ${SITE_NAME}

${page.summary}

Contact: ${EMAIL}
Phone: ${PHONE}
WhatsApp: ${WHATSAPP}
Based in: ${LOCATION}

- [Home](${SITE}/)
- [Full site map for agents](${SITE}/llms.txt)
`;
}
