// Generated from the content specification, version 3.
// Copy rules kept from that document: no em dashes, no curly quotes, sentence
// case headings. Inline links are written as [text](/href) and rendered by
// <RichText>. `notes` never reaches the page; it records what the client still
// has to supply before launch.

import type { DocPage } from "@/lib/types";

export const DOC_PAGES: DocPage[] = [
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/services/notability-assessment",
    title: "Wikipedia notability assessment | Mainspace Advisory",
    description: "Find out whether you qualify for a Wikipedia article before you pay for one. A written verdict, source by source, from people who know how reviewers read.",
    trail: [
      {
        label: "Services",
        href: "/services"
      },
      {
        label: "Notability assessment",
        href: null
      }
    ],
    eyebrow: "Service",
    h1: "Wikipedia notability assessment",
    lead: "Find out if you qualify before you pay for a draft",
    image: {
      src: "/assets/editorial-method.webp",
      alt: "An editor reading through printed source material"
    },
    sections: [
      {
        paragraphs: [
          "Most Wikipedia drafts are declined because the subject isn't notable yet in Wikipedia's sense of the word. Notability has nothing to do with how successful or well known you are. It means reliable sources, independent of you, have written about you in some depth. Our assessment tells you whether those sources exist."
        ]
      },
      {
        h2: "The test reviewers apply",
        paragraphs: [
          "Wikipedia's general notability guideline presumes a subject is suitable for an article when it has received significant coverage in reliable sources that are independent of the subject. Each part of that sentence rules something out. Significant means the source discusses you in some depth, not in passing. Reliable means a publication with editorial oversight. Independent means you didn't write it, pay for it or supply it.",
          "Some subjects have a guideline of their own as well. [Companies](/who-we-help/companies) and [nonprofits](/who-we-help/nonprofits) face a stricter version of the test, while [academics](/who-we-help/academics) and [authors and artists](/who-we-help/authors-and-artists) can qualify in other ways. We check you against whichever applies."
        ]
      },
      {
        h2: "What we do",
        paragraphs: [
          "We search news archives, books, journals and trade publications for coverage of you or your organisation, and add anything you send us. Then we sort it the way a Wikipedia reviewer would. Each source gets a short note on whether it counts toward notability and why.",
          "We also look for any earlier draft or deleted page about you, because reviewers will see that history too, and it changes what a new draft has to do."
        ]
      },
      {
        h2: "What we need from you",
        list: [
          "The name of the person or organisation, spelled the way the sources print it.",
          "Links to the best coverage you know of. Five strong pieces help more than fifty weak ones.",
          "Any earlier draft, deleted page or declined submission, with the reviewer's reasons if you have them.",
          "Anything offline that might count, such as a book chapter or a print feature. Sources don't have to be online or in English."
        ]
      },
      {
        h2: "What you get",
        paragraphs: [
          "A written report with a plain verdict: yes, no, or not yet. If it's yes, the report lists the sources an article would be built on. If it's no or not yet, it tells you what kind of coverage is missing, which is often the most useful thing in it.",
          "Every source in the report comes with a one-line reason, so you can see how we reached the verdict and check it for yourself."
        ],
        notes: [
          "BEFORE LAUNCH: the spec also states the report length here, for example \"usually three to five pages\"."
        ]
      },
      {
        h2: "What the three verdicts mean",
        list: [
          "Yes: the sources are there. The report names the ones an article would rest on, and you decide whether to go ahead with a [new article](/services/wikipedia-page-creation).",
          "Not yet: there is some good coverage, but not enough. The report says what is missing, so you know what a future article would need.",
          "No: the coverage that would support an article doesn't exist. We say so plainly, and we don't offer to write a draft anyway."
        ]
      },
      {
        h2: "What doesn't count",
        list: [
          "Press releases and articles based on them.",
          "Your own website and social media.",
          "Paid or sponsored content.",
          "Interviews where you do most of the talking.",
          "Directory listings and databases.",
          "Brief mentions in someone else's story."
        ]
      },
      {
        paragraphs: [
          "These can sometimes support a small fact inside an article, but they can't show that you're notable."
        ],
        notes: [
          "BEFORE LAUNCH: add the turnaround (for example five working days). The price is settled: the assessment is free, as on the pricing page."
        ]
      },
      {
        h2: "Why it's free",
        paragraphs: [
          "Most of the money lost on Wikipedia pages is lost on drafts that were never going to be accepted. Checking the sources first protects you from that. It protects us too, because we refund the fee in full on any new article we write that Wikipedia doesn't accept. So the assessment comes first, and it costs you nothing.",
          "If the answer is yes, we confirm the price of the article in writing before any work starts. Our [pricing page](/pricing) has the starting prices."
        ]
      },
      {
        h2: "An opinion, not a promise",
        paragraphs: [
          "Wikipedia's volunteer reviewers make the final decision, and two reviewers can read the same sources differently. What we give you is a careful reading of your sources by people who know how reviewers read them. If the case is borderline, the report says so."
        ]
      }
    ],
    cta: {
      heading: "Start a notability check",
      note: "Send the best coverage you know of and we'll tell you whether an article is realistic.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Do I qualify for a Wikipedia article?",
          href: "/guides/do-i-qualify-for-a-wikipedia-page"
        },
        {
          label: "Why was my Wikipedia page declined or deleted?",
          href: "/guides/wikipedia-page-declined-or-deleted"
        },
        {
          label: "Our Wikipedia page creation process",
          href: "/how-we-work"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/services/wikipedia-page-creation",
    title: "Wikipedia page creation service | Mainspace Advisory",
    description: "A Wikipedia page creation service that works in the open: neutral, cited drafts submitted through Articles for Creation. No guarantees we can't keep.",
    trail: [
      {
        label: "Services",
        href: "/services"
      },
      {
        label: "New articles",
        href: null
      }
    ],
    eyebrow: "Service",
    h1: "Wikipedia page creation, done through Wikipedia's own review",
    lead: "A draft Wikipedia's reviewers can accept",
    image: {
      src: "/assets/draft-writing.webp",
      alt: "A fountain pen writing in a notebook by lamplight"
    },
    sections: [
      {
        paragraphs: [
          "If your notability assessment says yes, we write the draft and see it through Wikipedia's review process. We write it the way Wikipedia wants it written, which isn't always the way clients first expect."
        ]
      },
      {
        h2: "What's included",
        list: [
          "Research beyond the sources you send us, so the draft rests on the strongest coverage there is.",
          "A neutral, cited draft, written to Wikipedia's Manual of Style.",
          "One round of changes with you, to correct facts before anything is submitted.",
          "Submission through Articles for Creation, with our paid role disclosed.",
          "Up to three resubmissions after a decline, at no extra charge.",
          "One month of watching once the article is live."
        ]
      },
      {
        paragraphs: [
          "New articles start at $2,000. A subject with a long list of sources to read can take it to $5,000. We confirm the figure in writing after the free [notability assessment](/services/notability-assessment), and if Wikipedia doesn't accept the article, we refund the fee in full. The conditions are in our [terms](/terms)."
        ],
        notes: [
          "Price taken from the pricing page on 18 December 2026. Change both together."
        ]
      },
      {
        h2: "How we write",
        paragraphs: [
          "Every statement has a citation to a reliable source. The tone is neutral and follows Wikipedia's Manual of Style. There are no adjectives of praise, and nothing the sources don't say. If you'd like a claim included, we need a source for it. If there's well-sourced criticism, a fair article mentions it, and reviewers will check.",
          "You review the draft for factual errors before we submit. We'll fix anything that's wrong. We won't add promotional wording, even on request, because reviewers decline drafts that contain it.",
          "Drafts are researched and written by people, not by AI chatbots. Wikipedia can speedily delete pages that were plainly generated by one, and reviewers notice the signs."
        ]
      },
      {
        h2: "What goes in the article",
        paragraphs: [
          "A short lead that sums up the subject, then sections that follow the sources. For a person that usually means early life, career and recognition. For a company it means history, operations and ownership. An infobox carries the key facts.",
          "What the sources don't cover doesn't go in, however important it is to you. That often makes the article shorter than clients expect. A short, well-sourced article is the kind that lasts."
        ]
      },
      {
        h2: "Photographs",
        paragraphs: [
          "Wikipedia only uses images that anyone is free to reuse, and a press photo usually isn't. If you'd like a photo in the article, the person who holds its copyright has to release it under a free licence, normally by uploading it to Wikimedia Commons or by sending written permission to Wikimedia's volunteer team. We explain the steps and check the licence before anything is uploaded."
        ]
      },
      {
        h2: "How it gets published",
        paragraphs: [
          "We submit the draft through Articles for Creation, with a disclosure that we were paid and by whom. A volunteer reviewer then accepts it, declines it with reasons, or asks for changes. That can take days, but it's often weeks and sometimes months, depending on the backlog. Our guide on [how long approval takes](/guides/how-long-does-wikipedia-approval-take) explains the queue.",
          "If the draft is declined, we read the reason, fix what can be fixed and resubmit, up to three times at no extra charge. If it still isn't accepted, we refund your fee in full."
        ],
        notes: [
          "Decided 18 December 2026: up to three resubmissions are included in the fee."
        ]
      },
      {
        h2: "After it's live",
        paragraphs: [
          "Once an article is published, anyone can edit it, and nobody owns it, including you and us.",
          "New articles are checked again by Wikipedia's new page reviewers. Until one of them marks the article as reviewed, or 90 days have passed, Wikipedia asks search engines not to index it, so it can take a while to appear in search results. Editors can also add maintenance tags or, now and then, nominate a new article for deletion. During the month we watch it, we tell you about anything like that and what we'd suggest. After that, [monitoring](/services/wikipedia-monitoring) is available if you'd like us to keep watch."
        ]
      },
      {
        h2: "Other languages",
        paragraphs: [
          "We write for any language edition of Wikipedia. Each edition has its own rules and its own editors, so an article accepted in one language isn't automatically accepted in another, and a translation still needs sources that meet that edition's standards."
        ]
      }
    ],
    cta: {
      heading: "Start with a notability check",
      note: "Every new article begins with a written verdict on the sources.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "How long does Wikipedia approval take?",
          href: "/guides/how-long-does-wikipedia-approval-take"
        },
        {
          label: "How much does a Wikipedia page cost?",
          href: "/guides/wikipedia-page-cost"
        },
        {
          label: "Our editing standards",
          href: "/editing-standards"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/services/wikipedia-page-corrections",
    title: "Wikipedia editing service | Mainspace Advisory",
    description: "Wrong or outdated information on your Wikipedia page? Our Wikipedia editing service posts disclosed, sourced edit requests and follows them through.",
    trail: [
      {
        label: "Services",
        href: "/services"
      },
      {
        label: "Corrections and updates",
        href: null
      }
    ],
    eyebrow: "Service",
    h1: "Fix or update your page with our Wikipedia editing service",
    lead: "Our Wikipedia editing service exists because an existing article can be years out of date, or just wrong. Editing it yourself usually backfires. Wikipedia asks people with a conflict of interest, including anyone paid to represent you, to request changes on the article's talk page so an independent editor can review them. That's what we do.",
    image: {
      src: "/assets/corrections-redpen.webp",
      alt: "A hand holding a red pen above a notepad"
    },
    sections: [
      {
        h2: "What we do",
        paragraphs: [
          "We read the article and its history, and list what's wrong or missing. For each change we write the exact wording we propose and attach the sources that support it. We post the requests on the talk page under our disclosed account, answer questions from editors, and follow up on requests that sit unanswered."
        ]
      },
      {
        h2: "How a correction goes",
        steps: [
          "You send us the article and tell us what's wrong. We read it with its edit history and talk page, so we know what has already been discussed.",
          "We tell you which changes have a good chance and which don't, before you pay.",
          "For each change, we write the current text, the proposed text and the sources that support it.",
          "You check the wording. Then we post the requests on the talk page, with our paid role disclosed and you named as the client.",
          "An independent editor reviews each request. We answer their questions and adjust the wording if they ask.",
          "If a request sits unanswered, we follow up through the routes Wikipedia provides. We never make the change ourselves."
        ]
      },
      {
        h2: "What this works for",
        list: [
          "Wrong facts.",
          "Outdated figures, titles or locations.",
          "Missing events that good sources have covered.",
          "Unsourced or poorly sourced claims.",
          "Sections that give far more weight to something than the sources do."
        ]
      },
      {
        h2: "What it doesn't work for",
        paragraphs: [
          "Removing accurate, well-sourced criticism. Adding praise or marketing language. Changes we can't support with a reliable source. If what you want falls in this group, we'll say so before you pay. Asking for these changes tends to draw attention to the very thing you'd like gone."
        ]
      },
      {
        h2: "Biographies of living people",
        paragraphs: [
          "Wikipedia is stricter about living people than about anything else. Its policy says contentious material about a living person that is unsourced or poorly sourced should be removed immediately, without waiting for discussion, and it has a noticeboard where experienced editors look at those problems. If your biography contains a claim like that, we raise it there as well as on the talk page.",
          "Personal details get the same care. When the subject of an article objects to a full date of birth that hasn't been widely published, Wikipedia's policy is to give only the year."
        ]
      },
      {
        h2: "Wikidata and search panels",
        paragraphs: [
          "Some facts that search engines show beside their results come from Wikidata, Wikipedia's sister database, rather than from the article. If a search panel shows an old job title or the wrong founding year, the fix may be in Wikidata. We check the Wikidata item along with the article and ask for corrections there in the same open way."
        ]
      },
      {
        h2: "Timing",
        paragraphs: [
          "Editors respond on their own schedule, from a day to several weeks. Short requests with one clear change and a good source tend to be answered first. Long rewrites can wait much longer, which is why we split a big job into small requests."
        ]
      },
      {
        h2: "Price",
        paragraphs: [
          "Corrections start at $1,600. The price depends on how many changes are needed and how much research they take, and we confirm it in writing before we start. See our [pricing page](/pricing)."
        ],
        notes: [
          "Price taken from the pricing page on 18 December 2026. Change both together."
        ]
      }
    ],
    cta: {
      heading: "Tell us what's wrong",
      note: "Send the article link and the passages you want looked at.",
      href: "/contact",
      label: "Get in touch"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "How to correct a Wikipedia article",
          href: "/guides/how-to-correct-a-wikipedia-article"
        },
        {
          label: "Wikipedia page monitoring",
          href: "/services/wikipedia-monitoring"
        },
        {
          label: "Our editing standards",
          href: "/editing-standards"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/services/wikipedia-monitoring",
    title: "Wikipedia page monitoring | Mainspace Advisory",
    description: "We watch your Wikipedia article and related pages, and tell you when something changes and what can be done about it.",
    trail: [
      {
        label: "Services",
        href: "/services"
      },
      {
        label: "Monitoring",
        href: null
      }
    ],
    eyebrow: "Service",
    h1: "Wikipedia page monitoring",
    lead: "Know when your article changes",
    image: {
      src: "/assets/monitoring-ledger.webp",
      alt: "An open handwritten ledger beside archival gloves"
    },
    sections: [
      {
        paragraphs: [
          "Wikipedia articles change all the time. Most edits are small and harmless. Some aren't, and it's better to hear about those from us than from a journalist or a customer."
        ]
      },
      {
        h2: "What we do",
        paragraphs: [
          "We watch your article, and if you like, related articles and the Wikidata item. When something changes, we check it. Small edits go into a monthly summary. Anything significant gets a note the same week, telling you what changed, whether it breaks a Wikipedia rule, and what we'd suggest."
        ]
      },
      {
        h2: "What we watch",
        list: [
          "The article itself, and its talk page, where changes are often proposed first.",
          "The Wikidata item, which supplies some of the facts shown beside search results.",
          "Articles about you in other languages, if there are any.",
          "Related articles, such as your company's article if we watch yours, or the other way round.",
          "Deletion discussions and maintenance tags, such as a notice questioning the article's sources or neutrality."
        ]
      },
      {
        h2: "What counts as significant",
        paragraphs: [
          "Most edits are routine: a fixed typo, a new category, a formatting change. Those go in the monthly summary. We send a note the same week when sourced material is removed, when a new claim appears without a source, when the article is tagged or nominated for deletion, or when editors start reverting each other.",
          "Obvious vandalism is often undone within minutes by other editors and by automated tools. We mention it, but it rarely needs anything from you."
        ]
      },
      {
        h2: "What we don't do",
        paragraphs: [
          "We don't revert edits ourselves. If a change needs fixing, we ask other editors on the talk page, the same way as any [correction request](/services/wikipedia-page-corrections).",
          "We don't try to keep accurate, well-sourced criticism out of the article. Monitoring is about catching what's wrong, not about controlling what the article says."
        ]
      },
      {
        h2: "Who it suits",
        paragraphs: [
          "Companies whose article is edited often, people who are in the news, and organisations going through a change of leadership, a merger or a dispute. If your article is rarely touched, the month of watching that comes with a [new article](/services/wikipedia-page-creation) may be all you need."
        ]
      },
      {
        h2: "Price",
        paragraphs: [
          "The fee depends on how many pages we watch. We confirm it in writing before we start."
        ],
        notes: [
          "BEFORE LAUNCH: add the monthly fee here and on the pricing page."
        ]
      }
    ],
    cta: {
      heading: "Ask about monitoring",
      note: "Tell us which article you want watched.",
      href: "/contact",
      label: "Get in touch"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Fix or update your Wikipedia page",
          href: "/services/wikipedia-page-corrections"
        },
        {
          label: "How to correct a Wikipedia article",
          href: "/guides/how-to-correct-a-wikipedia-article"
        },
        {
          label: "How to spot a Wikipedia scam",
          href: "/guides/wikipedia-scams"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/services/wikipedia-training",
    title: "Wikipedia training for PR teams | Mainspace Advisory",
    description: "A hands-on session for PR and communications staff on how Wikipedia works, why editing your own article backfires, and how to ask for changes properly.",
    trail: [
      {
        label: "Services",
        href: "/services"
      },
      {
        label: "Training",
        href: null
      }
    ],
    eyebrow: "Service",
    h1: "Wikipedia training for communications teams",
    lead: "A lot of Wikipedia trouble starts with a well-meaning employee who edits the company's article. The edit gets reverted, the account gets flagged, and sometimes a note about it ends up in the article itself. A short session can prevent that.",
    image: {
      src: "/assets/advisory-hero.webp",
      alt: "Colleagues around a meeting table going through documents"
    },
    sections: [
      {
        h2: "Who it's for",
        paragraphs: [
          "Communications, PR and marketing teams, in-house lawyers who handle reputation questions, and assistants who get asked to \"fix the Wikipedia page\". It works best with the people who would otherwise be tempted to make the edit."
        ]
      },
      {
        h2: "What the session covers",
        list: [
          "How Wikipedia decides what goes in an article, and who decides.",
          "Notability and reliable sources, with examples from your own coverage.",
          "The conflict of interest and paid editing rules, and what happens when they're ignored.",
          "How to write an edit request that editors will act on.",
          "What to do when an article says something you don't like."
        ]
      },
      {
        h2: "Why it matters",
        paragraphs: [
          "Wikipedia keeps a public record of every edit and the account or IP address that made it. In 2007 a tool called WikiScanner matched anonymous edits to the organisations they came from, and companies and government agencies were found editing articles about themselves. Stories like that still turn up. A team that knows the rules asks for changes openly and stays out of them."
        ]
      },
      {
        h2: "What your team gets",
        paragraphs: [
          "A 90-minute session, online or in person, and a one-page internal Wikipedia policy that your team can adapt. We use your own article, or the one you'd like to have, as the worked example, so the session deals with your situation rather than a made-up one."
        ],
        notes: [
          "Decided 18 December 2026: sessions are 90 minutes; the price is on the pricing page."
        ]
      },
      {
        h2: "What the internal policy says",
        list: [
          "Staff don't edit articles about the organisation, its products or its people.",
          "Anyone who asks for a change does it openly, on the talk page, and says who they work for.",
          "Requests are made only for changes that a reliable, independent source supports.",
          "Nobody is paid or asked to edit on the organisation's behalf without disclosure.",
          "Questions go to one named person before anyone touches Wikipedia."
        ]
      },
      {
        h2: "Price",
        paragraphs: [
          "Training starts at $2,000 for a session. We confirm the figure in writing once we know the team size and the format. See our [pricing page](/pricing)."
        ],
        notes: [
          "Price taken from the pricing page on 18 December 2026. Change both together."
        ]
      }
    ],
    cta: {
      heading: "Book a session",
      note: "Tell us the team size and whether you want it online or in person.",
      href: "/contact",
      label: "Get in touch"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "How to correct a Wikipedia article",
          href: "/guides/how-to-correct-a-wikipedia-article"
        },
        {
          label: "Wikipedia pages for companies",
          href: "/who-we-help/companies"
        },
        {
          label: "Our editing standards",
          href: "/editing-standards"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/who-we-help/companies",
    title: "Wikipedia pages for companies | Mainspace Advisory",
    description: "Company Wikipedia articles face Wikipedia's strictest notability rules. We tell you where you stand, then draft or correct your article the right way.",
    trail: [
      {
        label: "Who we help",
        href: "/#who-we-help"
      },
      {
        label: "Companies",
        href: null
      }
    ],
    eyebrow: "Who we help",
    h1: "Wikipedia pages for companies",
    lead: "Wikipedia is harder on companies than on almost any other subject. Its guideline for organisations excludes most of what companies usually point to: press releases, funding announcements, product launches, awards from industry bodies, and articles based on interviews with the founders.",
    image: {
      src: "/assets/company-facade.webp",
      alt: "The glass facade of a modern office building"
    },
    sections: [
      {
        paragraphs: [
          "That doesn't mean your company can't have an article. It means the case has to rest on in-depth coverage by journalists, analysts or authors who chose to write about you. Our [notability assessment](/services/notability-assessment) tells you whether that coverage exists."
        ]
      },
      {
        h2: "What Wikipedia looks for",
        paragraphs: [
          "The guideline for organisations asks for significant coverage, in more than one reliable source, that is independent of the company. It also has an audience requirement: at least one source has to be regional, statewide, national or international. Attention solely from local media doesn't show notability."
        ]
      },
      {
        h2: "Coverage that usually doesn't count",
        list: [
          "Announcements of funding rounds, acquisitions and other capital transactions.",
          "News of hiring, promotions and departures.",
          "Places on \"best of\", \"top 100\" or \"fastest growing\" lists.",
          "Reports of quarterly or annual results.",
          "Product launches, partnership announcements and press releases, and stories built from them.",
          "Interviews in which the company's own people do the talking."
        ]
      },
      {
        h2: "Listed companies, startups and subsidiaries",
        paragraphs: [
          "A stock market listing doesn't make a company notable automatically, though listed companies usually have the coverage they need. Startups are often the hardest case: plenty of news about funding, very little in-depth writing about the business itself.",
          "A subsidiary, brand or product needs significant coverage of its own to have a separate article. Often the better home is a section of the parent company's article, and reviewers may suggest merging a thin article into it."
        ]
      },
      {
        h2: "If you already have an article",
        paragraphs: [
          "The usual problems are outdated figures, old leadership, and sections that give an old controversy more space than the sources do now. We fix those through disclosed requests on the talk page, and we check the Wikidata item too, because it supplies some of the facts shown beside search results. See [corrections and updates](/services/wikipedia-page-corrections)."
        ]
      },
      {
        h2: "The company and its founder are separate questions",
        paragraphs: [
          "Coverage of a company doesn't make its founder notable, and the other way round. Wikipedia judges each on coverage of that subject. Our page on [executives and founders](/who-we-help/executives-and-founders) explains how that works for people."
        ]
      },
      {
        h2: "For communications teams",
        paragraphs: [
          "We also offer [training](/services/wikipedia-training) and a written internal Wikipedia policy, so staff know not to edit the article themselves."
        ]
      },
      {
        h2: "Doing it yourself",
        paragraphs: [
          "If you'd rather write the draft in-house, our guide to [creating a Wikipedia page for your company](/guides/how-to-create-a-wikipedia-page-for-your-company) sets out the steps, and the [notability assessment](/services/notability-assessment) is still free."
        ]
      }
    ],
    cta: {
      heading: "Check if your company qualifies",
      note: "Send the best coverage you know of and we'll tell you where you stand.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Wikipedia notability assessment",
          href: "/services/notability-assessment"
        },
        {
          label: "How to create a Wikipedia page for your company",
          href: "/guides/how-to-create-a-wikipedia-page-for-your-company"
        },
        {
          label: "Do I qualify for a Wikipedia article?",
          href: "/guides/do-i-qualify-for-a-wikipedia-page"
        },
        {
          label: "How we work",
          href: "/how-we-work"
        },
        {
          label: "Start a notability check",
          href: "/notability-check"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/who-we-help/executives-and-founders",
    title: "Wikipedia page for a person | Mainspace Advisory",
    description: "Whether a Wikipedia page for a person is realistic, for executives and founders, and help correcting an existing biography the right way.",
    trail: [
      {
        label: "Who we help",
        href: "/#who-we-help"
      },
      {
        label: "Executives and founders",
        href: null
      }
    ],
    eyebrow: "Who we help",
    h1: "Wikipedia page for a person: executives and founders",
    lead: "A Wikipedia page for a person rests on coverage, not on rank. A senior title doesn't make someone notable on Wikipedia. Profiles in national newspapers, books that discuss your work, and long features in serious trade publications all count. Quotes in articles about your company, conference bios and podcast interviews usually don't.",
    image: {
      src: "/assets/executive-view.webp",
      alt: "A boardroom table before a window over the city at dusk"
    },
    sections: [
      {
        h2: "What counts as coverage of you",
        paragraphs: [
          "The sources have to be about you, not about your company with a quote from you. A long profile in a national newspaper counts. So does a book or a serious trade feature that discusses your career in depth. A line in a funding announcement, a speaker bio or an award listing doesn't.",
          "Wikipedia's guideline on people says plainly that relationships do not confer notability. Running a notable company, or working alongside notable people, isn't enough on its own."
        ]
      },
      {
        h2: "Biographies are held to stricter rules",
        paragraphs: [
          "Biographies of living people are held to stricter rules than other articles. Every claim needs a reliable source, and Wikipedia's policy says contentious material that is unsourced or poorly sourced should be removed immediately, without waiting for discussion. A good biography is factual and fairly dry. That's what makes it last."
        ]
      },
      {
        h2: "Privacy",
        paragraphs: [
          "A Wikipedia biography covers what reliable sources have published, not everything that's true about you. Wikipedia treats personal details with care: when the subject objects to a full date of birth that hasn't been widely published, editors give only the year, and family members who aren't public figures are handled cautiously. Before anything is drafted, we go through what the sources say about your private life and what an article would and wouldn't include."
        ]
      },
      {
        h2: "The company and the founder are judged separately",
        paragraphs: [
          "Sometimes the honest answer is that the company qualifies for an article and the founder doesn't yet, or the other way round. We'll tell you which. Our page on [Wikipedia pages for companies](/who-we-help/companies) covers the company side."
        ]
      },
      {
        h2: "If you already have a biography",
        paragraphs: [
          "The usual problems are an old job title, a missing part of a career, or a section that gives an old dispute more space than the sources do now. We fix those through disclosed requests on the talk page; see [corrections and updates](/services/wikipedia-page-corrections). We won't ask editors to remove accurate, well-sourced criticism, and we'll tell you before you pay if that's what a request would need."
        ]
      },
      {
        h2: "If the coverage isn't there yet",
        paragraphs: [
          "An article isn't the place to start. Coverage comes from work that journalists and authors decide is worth writing about. Paid placements and stories built from press releases won't help. The assessment tells you what kind of coverage is missing, so you know what would change the answer."
        ]
      }
    ],
    cta: {
      heading: "Check if you qualify",
      note: "Send the best coverage you know of and we'll tell you where you stand.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Wikipedia notability assessment",
          href: "/services/notability-assessment"
        },
        {
          label: "Do I qualify for a Wikipedia article?",
          href: "/guides/do-i-qualify-for-a-wikipedia-page"
        },
        {
          label: "Why was my Wikipedia page declined or deleted?",
          href: "/guides/wikipedia-page-declined-or-deleted"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/who-we-help/academics",
    title: "Wikipedia for academics and researchers | Mainspace Advisory",
    description: "Academics have their own Wikipedia notability guideline. We assess where you stand and draft or correct articles with proper citations.",
    trail: [
      {
        label: "Who we help",
        href: "/#who-we-help"
      },
      {
        label: "Academics",
        href: null
      }
    ],
    eyebrow: "Who we help",
    h1: "Wikipedia pages for academics and researchers",
    lead: "Academics are judged under their own notability guideline, and it works differently from the usual test. It sets out eight criteria, among them significant impact on the field, a highly prestigious award, election to a selective scholarly society, a distinguished professorship and chief editorship of a major journal. Meeting any single one of them is enough. That is why some researchers qualify with almost no press coverage, while some well-known ones still don't.",
    image: {
      src: "/assets/academic-library.webp",
      alt: "A university reading room lined with books and brass lamps"
    },
    sections: [
      {
        h2: "The eight criteria",
        paragraphs: [
          "The guideline says an academic is notable if any one of these is true, as shown by reliable sources:"
        ],
        list: [
          "Their research has had a significant impact in their scholarly discipline.",
          "They have received a highly prestigious academic award or honour at a national or international level.",
          "They have been elected to a highly selective and prestigious scholarly society or association.",
          "Their academic work has had a significant impact on higher education, affecting a substantial number of institutions.",
          "They have held a distinguished professorship, or an equivalent or more prestigious appointment.",
          "They have held the highest-level elected or appointed administrative post at a major academic institution or society.",
          "They have had a substantial impact outside academia in their academic capacity.",
          "They have been the head or chief editor of a major, well-established academic journal in their subject."
        ]
      },
      {
        h2: "Citations and impact",
        paragraphs: [
          "Most academics who qualify do so under the first criterion, impact on their field. Editors usually judge it from citations, reviews of books and how other scholars describe the work. The guideline says citation measures such as the h-index are of limited use and should be approached with caution, and it sets no threshold. What's normal differs a great deal between fields, so a mathematician and a molecular biologist with the same numbers can be in very different positions."
        ]
      },
      {
        h2: "What we do",
        paragraphs: [
          "We read your record against that guideline and tell you where you stand. If you qualify, we write a draft that describes your work accurately and cites published sources, not your CV or university profile alone. If you already have an article, we can request corrections to titles, affiliations and descriptions of your research."
        ],
        notes: [
          "Checked against WP:NPROF, 16 Dec 2026 and again 18 Dec 2026. The guideline says verbatim: \"Academics meeting any one of the following conditions, as substantiated through reliable sources, are notable.\" It lists eight, and is explicitly an alternative to the general notability guideline, which is what lets a researcher qualify without press coverage. Once one is met, Wikipedia does accept institutional sources for routine detail, which is why the sentence above says CV and university profile are not enough on their own rather than that they are unusable."
        ]
      },
      {
        h2: "Early-career researchers",
        paragraphs: [
          "Assistant professors and postdoctoral researchers rarely meet the guideline yet, however promising their work. Impact usually takes years to show up in citations and honours. If it's too early, we'll tell you."
        ]
      },
      {
        h2: "Our background",
        paragraphs: [
          "Our founder edited biographies of academics as an unpaid volunteer before starting the firm, and some of that work is on our [portfolio page](/portfolio). Academic biographies stand or fall on their sources, which is how we approach every article."
        ]
      }
    ],
    cta: {
      heading: "Check if you qualify",
      note: "Send the best coverage you know of and we'll tell you where you stand.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Wikipedia notability assessment",
          href: "/services/notability-assessment"
        },
        {
          label: "Do I qualify for a Wikipedia article?",
          href: "/guides/do-i-qualify-for-a-wikipedia-page"
        },
        {
          label: "Articles we have worked on",
          href: "/portfolio"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/who-we-help/authors-and-artists",
    title: "Wikipedia for authors and artists | Mainspace Advisory",
    description: "Reviews, critical writing and coverage of your work are what count on Wikipedia. We tell you whether you have enough, then help with the article.",
    trail: [
      {
        label: "Who we help",
        href: "/#who-we-help"
      },
      {
        label: "Authors and artists",
        href: null
      }
    ],
    eyebrow: "Who we help",
    h1: "Wikipedia pages for authors, artists and musicians",
    lead: "For creative work, the sources that count are reviews in established publications, critical writing about your work, and serious coverage of your career. Wikipedia's specific guidelines for creative professionals also look at things like major awards and work held in significant collections. Sales figures, follower counts and self-published press kits don't help much.",
    image: {
      src: "/assets/author-study.webp",
      alt: "An antique writing desk with an open journal and old books"
    },
    sections: [
      {
        h2: "What the guideline looks for",
        paragraphs: [
          "Wikipedia's guideline for writers, artists and other creative professionals says a person is likely to be notable if any of these is true:"
        ],
        list: [
          "They are regarded as an important figure, or are widely cited by peers or successors.",
          "They are known for originating a significant new concept, theory or technique.",
          "They created, or played a major role in creating, a significant or well-known work that has been the main subject of multiple independent articles or reviews, or of a notable book, film or television series.",
          "Their work has become a significant monument, been a substantial part of a significant exhibition, won significant critical attention, or is held in the permanent collections of several notable galleries or museums."
        ]
      },
      {
        h2: "Reviews carry the most weight",
        paragraphs: [
          "A review in an established publication is independent, in depth and about your work, which is exactly what reviewers look for. Book blogs, reader reviews on retail sites and self-published press kits carry little weight, and neither do sales figures or follower counts on their own. Reviews you pay for don't count, because they aren't independent."
        ]
      },
      {
        h2: "Musicians and performers",
        paragraphs: [
          "Musicians have a guideline of their own, which looks at things like a place on a national music chart, a major music award and coverage in reliable sources. Actors and other performers are usually judged on significant roles in notable productions. In every case, editors check the coverage."
        ]
      },
      {
        h2: "What the assessment tells you",
        paragraphs: [
          "Drafts in the arts tend to do better at review than drafts about businesses, provided the sources are there. Our [assessment](/services/notability-assessment) tells you which of your reviews and coverage will carry weight, and whether a separate article for a book, album or exhibition might qualify on its own."
        ]
      },
      {
        h2: "An article about the work, or about you",
        paragraphs: [
          "Sometimes a book, album or film qualifies for an article before its creator does. Wikipedia's guideline for books, for example, looks for two or more independent published works mainly about the book, and full-length reviews count. We'll tell you which article is realistic first."
        ]
      },
      {
        h2: "Our background",
        paragraphs: [
          "Our founder's volunteer editing included biographies of performers, and some of that work is on our [portfolio page](/portfolio)."
        ]
      }
    ],
    cta: {
      heading: "Check if you qualify",
      note: "Send the best coverage you know of and we'll tell you where you stand.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Wikipedia notability assessment",
          href: "/services/notability-assessment"
        },
        {
          label: "Do I qualify for a Wikipedia article?",
          href: "/guides/do-i-qualify-for-a-wikipedia-page"
        },
        {
          label: "Articles we have worked on",
          href: "/portfolio"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/who-we-help/nonprofits",
    title: "Wikipedia pages for nonprofits | Mainspace Advisory",
    description: "Nonprofits face the same notability test as companies. We help charities and foundations find out where they stand and keep their articles accurate.",
    trail: [
      {
        label: "Who we help",
        href: "/#who-we-help"
      },
      {
        label: "Nonprofits",
        href: null
      }
    ],
    eyebrow: "Who we help",
    h1: "Wikipedia pages for nonprofits and foundations",
    lead: "Wikipedia applies the same organisations guideline to nonprofits as to companies, so good work alone doesn't qualify an organisation. What counts is in-depth coverage in reliable sources that the organisation didn't write or pay for. Annual reports, grant announcements and partner websites usually don't count.",
    image: {
      src: "/assets/advisory-hero.webp",
      alt: "Colleagues around a meeting table going through documents"
    },
    sections: [
      {
        h2: "The test for nonprofits",
        paragraphs: [
          "The guideline for organisations has a section on non-commercial organisations. It says they are usually notable if both of these are true: the scope of their activities is national or international, and they have received significant coverage in multiple reliable sources that are independent of the organisation.",
          "Local organisations can still qualify, but they have to meet the full test for organisations, including the need for at least one source beyond local media."
        ]
      },
      {
        h2: "What usually doesn't count",
        list: [
          "Annual reports, impact reports and the organisation's own website.",
          "Grant announcements, whether from the funder or the recipient.",
          "Listings in charity directories and on rating sites.",
          "Event coverage that mentions the organisation in passing.",
          "Articles written by partners, members or staff."
        ]
      },
      {
        h2: "Existing charity articles",
        paragraphs: [
          "Many established charities already have an article that's out of date: old leadership and old figures. Those are usually easy to correct through talk-page requests; see [corrections and updates](/services/wikipedia-page-corrections). For newer organisations, our assessment tells you honestly whether an article is realistic yet."
        ],
        notes: [
          "BEFORE LAUNCH: add a line about nonprofit pricing if you plan to offer it."
        ]
      },
      {
        h2: "Foundations named after people",
        paragraphs: [
          "A foundation doesn't qualify through the notable person behind it. It needs coverage of its own work. Sometimes the honest answer is that the foundation is better described in a section of its founder's article, and we'll say so if that's the case."
        ]
      },
      {
        h2: "How to start",
        paragraphs: [
          "Send us the best independent coverage of your organisation. The [notability assessment](/services/notability-assessment) is free, and it tells you whether a [new article](/services/wikipedia-page-creation) is realistic now or what would have to change first."
        ]
      }
    ],
    cta: {
      heading: "Check if your organisation qualifies",
      note: "Send the best coverage you know of and we'll tell you where you stand.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Wikipedia notability assessment",
          href: "/services/notability-assessment"
        },
        {
          label: "Do I qualify for a Wikipedia article?",
          href: "/guides/do-i-qualify-for-a-wikipedia-page"
        },
        {
          label: "Wikipedia pages for companies",
          href: "/who-we-help/companies"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-17", label: "17 December 2026" },
    url: "/how-we-work",
    title: "The Wikipedia page creation process | Mainspace Advisory",
    description: "The Wikipedia page creation process from notability check to published article, who decides at each step, and why we disclose our paid role.",
    trail: [
      {
        label: "How we work",
        href: null
      }
    ],
    eyebrow: "Process",
    h1: "Our Wikipedia page creation process",
    lead: "The Wikipedia page creation process is slow and public. Here is what happens, in order, and who makes the decision at each step.",
    image: {
      src: "/assets/research-drafting.webp",
      alt: "A consultant working at a laptop in a quiet office"
    },
    sections: [
      {
        steps: [
          "You tell us who or what the article is about and send us the coverage you know of. We look for more.",
          "We send you a written notability assessment. If the sources aren't strong enough, we stop here and tell you what's missing.",
          "If they are, we agree the scope and price in writing, including what we can and can't control.",
          "We write the draft or the proposed changes. You check the facts, and we keep the tone neutral.",
          "We disclose our paid role on Wikipedia, on our user page and on the draft or talk page, and we name you as the client. The Wikimedia Terms of Use require this.",
          "We submit the draft to Articles for Creation, or post edit requests on the article's talk page.",
          "Volunteer editors review it. We answer their questions and make the changes they ask for.",
          "Once the article is live, anyone can edit it, including you and us. If you choose monitoring, we keep watch from there."
        ]
      },
      {
        h2: "Who decides what",
        paragraphs: [
          "You decide whether to go ahead after the assessment, and you check the facts in the draft. We decide how the draft is written, within Wikipedia's rules. Wikipedia's volunteer editors decide whether it's published and what stays in it."
        ]
      },
      {
        h2: "Why we disclose",
        paragraphs: [
          "Paid editing without disclosure breaks the Wikimedia Terms of Use, and it tends to get found out. When it does, articles are deleted and accounts are blocked. Disclosure means our requests are judged on their merits, and you can look up everything we've done for you."
        ]
      }
    ],
    cta: {
      heading: "Start with a notability check",
      note: "The process begins with a written verdict on your sources.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Our editing standards",
          href: "/editing-standards"
        },
        {
          label: "Wikipedia consulting pricing",
          href: "/pricing"
        },
        {
          label: "Questions clients ask",
          href: "/faq"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/about",
    title: "About us: a Wikipedia consultancy | Mainspace Advisory",
    description: "Who we are, why we started a Wikipedia consultancy that discloses its paid editing, and the rules we work by.",
    trail: [
      {
        label: "About",
        href: null
      }
    ],
    eyebrow: "About",
    h1: "About Mainspace Advisory",
    lead: "A Wikipedia consultancy for companies, people and organisations, working inside Wikipedia's rules on paid editing.",
    image: {
      src: "/assets/source-assessment.webp",
      alt: "Two colleagues going through printed sources at a table"
    },
    sections: [
      {
        h2: "Who we are",
        paragraphs: [
          "Mainspace Advisory was started by a Wikipedia editor, not by a marketing agency. Before taking on any paid work, our founder edited Wikipedia as an unpaid volunteer, mostly on biographies of academics and performers, where an article stands or falls on its sources. That is where we learned how reviewers read a draft, which sources they trust, and why promotional pages get deleted. Some of that work is listed on our [portfolio page](/portfolio)."
        ]
      },
      {
        h2: "Why we started",
        paragraphs: [
          "We kept meeting people who'd paid for a Wikipedia page and had nothing to show for it. Some pages were deleted within a week, and some were never submitted at all. A few firms disappeared with the money. Most of those clients would have been better off hearing \"you don't qualify yet\" on day one. Mainspace Advisory was set up to be the firm that says it.",
          "The people who edit for the firm say so on their Wikipedia user pages, where their paid work is listed for anyone to read. We send every client the links before any work starts."
        ],
        notes: [
          "Decided 18 December 2026: user page links are sent privately to each client who gets in touch, not published on this site. English Wikipedia's paid-contribution policy asks for them on any site that offers paid editing; revisit if that becomes a problem."
        ]
      },
      {
        h2: "The name",
        paragraphs: [
          "On Wikipedia, \"mainspace\" is what editors call the articles themselves, as opposed to drafts, talk pages and user pages. Getting a fair article into mainspace, and keeping it accurate, is the whole of the job."
        ]
      },
      {
        h2: "Where we work",
        paragraphs: [
          "We are based in Humble, Texas, in the United States, and work with clients anywhere. Most of our work is done by email and video call.",
          "We take work on any language edition of Wikipedia. English is not a limit. The sources and the draft have to meet that edition's own rules, and the paid role is disclosed on that edition too."
        ]
      }
    ],
    cta: {
      heading: "Read our editing standards",
      note: "The rules we follow on every project, and what we will not do.",
      href: "/editing-standards",
      label: "Editing standards"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Our editing standards",
          href: "/editing-standards"
        },
        {
          label: "Questions clients ask",
          href: "/faq"
        }
,
        {
          label: "Articles our editors have worked on",
          href: "/portfolio"
        }      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/editing-standards",
    title: "Ethical Wikipedia editing standards | Mainspace Advisory",
    description: "The rules we follow for ethical Wikipedia editing: disclosure, conflict of interest, sourcing, and what we will and won't do for clients.",
    trail: [
      {
        label: "Our editing standards",
        href: null
      }
    ],
    eyebrow: "Standards",
    h1: "Our ethical Wikipedia editing standards",
    lead: "Ethical Wikipedia editing comes down to a short list of rules. These are the ones we follow on every project. They're based on Wikipedia's own policies, and they're part of every client agreement.",
    image: {
      src: "/assets/editorial-method.webp",
      alt: "An editor reading through printed source material"
    },
    sections: [
      {
        h2: "Disclosure",
        paragraphs: [
          "Every person who edits for Mainspace Advisory says so on their Wikipedia user page, and names each client on the talk page of any article or draft we work on. This is what the Wikimedia Terms of Use require of paid editors. Every client gets links to our Wikipedia user pages when they get in touch, before any work starts, so they can read our editing history for themselves."
        ]
      },
      {
        h2: "Conflict of interest",
        paragraphs: [
          "We don't edit articles about our clients directly. We propose changes on talk pages and let independent editors decide, as Wikipedia's conflict of interest guideline asks. New articles go through Articles for Creation."
        ]
      },
      {
        h2: "Accounts",
        paragraphs: [
          "One account per person. Each account belongs to an individual editor and is never shared, and none of them uses the company name as a username. We don't use alternative accounts, and we don't ask friends, staff or clients to edit, comment or vote on our behalf."
        ]
      },
      {
        h2: "Sources",
        paragraphs: [
          "Every claim in our drafts is cited to a published, reliable source, and we open and read every source before citing it. We don't cite sources that don't say what we say they say."
        ]
      },
      {
        h2: "Tone",
        paragraphs: [
          "We write in Wikipedia's neutral style. We don't add praise, marketing language or claims the sources don't make, and we don't remove accurate criticism."
        ]
      },
      {
        h2: "Honesty with clients",
        paragraphs: [
          "We tell clients when they don't qualify, when a request is unlikely to succeed, and when something is outside our control. We don't promise outcomes that volunteer editors decide."
        ]
      },
      {
        h2: "Unsolicited offers",
        paragraphs: [
          "We don't contact people whose drafts were declined or whose pages were deleted. Wikipedia's scam warning tells people to treat unsolicited offers of paid Wikipedia help as scams, and we agree with it. Our clients come to us."
        ]
      },
      {
        h2: "AI tools",
        paragraphs: [
          "Drafts and edit requests are researched and written by people. Wikipedia asks editors with a conflict of interest not to use AI chatbots to write their suggestions, and it can speedily delete pages that are unambiguously AI-generated. Nothing goes to Wikipedia from us that a person hasn't written and checked."
        ]
      },
      {
        h2: "If we get it wrong",
        paragraphs: [
          "If a Wikipedia editor raises a concern about our work, we respond on the talk page, openly. If you think we've broken one of these standards, tell us at [info@mainspaceadvisory.com](mailto:info@mainspaceadvisory.com)."
        ]
      },
      {
        policyLinks: [
          {
            label: "Wikipedia's paid-contribution disclosure policy",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Paid-contribution_disclosure"
          },
          {
            label: "Wikipedia's conflict-of-interest guideline",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Conflict_of_interest"
          },
          {
            label: "Wikipedia's notability guideline",
            href: "https://en.wikipedia.org/wiki/Wikipedia:Notability"
          }
        ]
      }
    ],
    cta: {
      heading: "Start with a notability check",
      note: "Every project begins with an honest verdict on the sources.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "How our Wikipedia process works",
          href: "/how-we-work"
        },
        {
          label: "About Mainspace Advisory",
          href: "/about"
        },
        {
          label: "Questions clients ask",
          href: "/faq"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/guides/do-i-qualify-for-a-wikipedia-page",
    title: "Do I qualify for a Wikipedia page? | Mainspace Advisory",
    description: "What Wikipedia means by notability, which sources count, which don't, and a quick way to check your own coverage.",
    trail: [
      {
        label: "Guides",
        href: "/guides"
      },
      {
        label: "Do I qualify?",
        href: null
      }
    ],
    eyebrow: "Guide",
    h1: "Do I qualify for a Wikipedia article?",
    lead: "Wikipedia doesn't ask whether you're important or famous. It asks whether reliable, independent sources have written about you in enough depth to build an article from. Editors call this notability. It's the reason most drafts are declined.",
    image: {
      src: "/assets/source-assessment.webp",
      alt: "Two colleagues going through printed sources at a table"
    },
    sections: [
      {
        byline: true
      },
      {
        h2: "The rule in one sentence",
        paragraphs: [
          "Wikipedia's general notability guideline presumes a subject is suitable for an article when it has received significant coverage in reliable sources that are independent of the subject. The next three sections take those words one at a time."
        ]
      },
      {
        h2: "What \"significant coverage\" means",
        paragraphs: [
          "The source has to be about you, not just mention you. A newspaper profile counts. A paragraph in a story about your industry might. A line in a list of \"top 50 founders\" almost never does. As a rough guide, if you can't write two or three solid paragraphs about yourself using only one source, it's probably not significant coverage."
        ]
      },
      {
        h2: "What \"reliable\" means",
        paragraphs: [
          "Publications with editorial oversight and a reputation for checking facts: established newspapers and magazines, books from real publishers, peer-reviewed journals, and serious trade publications. Blogs, user-generated sites and outlets that take payment for coverage aren't reliable for this purpose."
        ]
      },
      {
        h2: "What \"independent\" means",
        paragraphs: [
          "The source wasn't written, paid for or supplied by you or anyone working for you. Press releases fail this test, and so do articles that just repeat them. So do interviews where you're the one doing the talking, sponsored content and anything on your own website."
        ]
      },
      {
        h2: "Sources that usually count",
        list: [
          "A profile or feature in an established newspaper or magazine.",
          "A book from a real publisher that discusses you at length.",
          "Peer-reviewed research about your work.",
          "In-depth reviews of your books, films, albums or exhibitions.",
          "Serious trade publications with their own reporters."
        ]
      },
      {
        h2: "Sources that usually don't",
        list: [
          "Press releases, and stories built from them.",
          "Your own website, blog and social media.",
          "Paid or sponsored content.",
          "Interviews where you do most of the talking.",
          "Directory and database listings.",
          "Award announcements from the body that gave the award.",
          "Passing mentions in someone else's story."
        ]
      },
      {
        h2: "Online, offline and other languages",
        paragraphs: [
          "Sources don't have to be online or written in English. A feature in a print magazine, or a newspaper in another language, counts the same way, as long as it can be identified and checked. Paywalled articles count too."
        ]
      },
      {
        h2: "Notability doesn't expire",
        paragraphs: [
          "Once a subject has had significant coverage, Wikipedia doesn't require the coverage to continue. A company written about in depth ten years ago can still qualify today. The reverse also holds: a burst of attention around a single event doesn't always make a person notable beyond that event."
        ]
      },
      {
        h2: "A quick self-check",
        paragraphs: [
          "Write down the five best articles about you. Then cross out any that you or your team arranged, paid for or wrote, any that only mention you in passing, and any on a site you wouldn't trust for news. If at least two or three good sources are left, from different publications, it's worth getting a proper assessment. If none are left, an article isn't realistic yet, and the money is better spent elsewhere for now."
        ]
      },
      {
        h2: "Different subjects, different rules",
        paragraphs: [
          "[Companies](/who-we-help/companies) and [nonprofits](/who-we-help/nonprofits) face a stricter test than most subjects. [Academics](/who-we-help/academics), [authors, artists and musicians](/who-we-help/authors-and-artists) and athletes have their own extra guidelines, which can help some people qualify. [Biographies of living people](/who-we-help/executives-and-founders) have stricter sourcing rules once written."
        ]
      },
      {
        h2: "If you're not there yet",
        paragraphs: [
          "Wait. A draft written before the sources exist will be declined, and the decline stays in the draft's history for the next reviewer to see. Coverage comes from work that journalists, critics and scholars decide is worth writing about. When it arrives, the case for an article gets much easier. Our guide on [why pages are declined or deleted](/guides/wikipedia-page-declined-or-deleted) explains what happens to drafts that go in too early."
        ]
      }
    ],
    cta: {
      heading: "Get a notability assessment",
      note: "A written verdict on your sources, before anything is drafted.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Wikipedia notability assessment",
          href: "/services/notability-assessment"
        },
        {
          label: "Why was my page declined or deleted?",
          href: "/guides/wikipedia-page-declined-or-deleted"
        },
        {
          label: "How long does Wikipedia approval take?",
          href: "/guides/how-long-does-wikipedia-approval-take"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/guides/how-to-correct-a-wikipedia-article",
    title: "How to correct a Wikipedia article without editing it",
    description: "How to correct a Wikipedia article without editing it yourself, and how to write a talk-page edit request that editors act on.",
    trail: [
      {
        label: "Guides",
        href: "/guides"
      },
      {
        label: "Asking for a correction",
        href: null
      }
    ],
    eyebrow: "Guide",
    h1: "How to correct a Wikipedia article: ask, don't edit it",
    lead: "If you want to know how to correct a Wikipedia article, the quickest-looking fix is to edit it yourself. Please don't. Wikipedia's conflict of interest guideline asks people with a link to the subject to suggest changes, not make them. Direct edits by the subject or their staff are often reverted, and the account can end up blocked. Sometimes the episode gets mentioned in the article.",
    image: {
      src: "/assets/corrections-redpen.webp",
      alt: "A hand holding a red pen above a notepad"
    },
    sections: [
      {
        byline: true
      },
      {
        h2: "Before you write anything",
        paragraphs: [
          "Read the article's talk page and its history first. The \"View history\" tab lists every change and who made it. If someone has already asked for your change and been turned down, you'll see why, and you can deal with that reason instead of repeating the request."
        ]
      },
      {
        h2: "The approach that works",
        steps: [
          "Create an account and say on your user page who you are and what your relationship to the subject is. If you're paid to do this, say who pays you.",
          "Go to the article's talk page (the \"Talk\" tab at the top).",
          "Start a new section with a short, clear title, such as \"Update to current CEO\".",
          "Write the exact change: what the text says now, and what you propose it should say.",
          "Give a reliable, independent source for the new text, with a link if possible.",
          "Add the edit request template so editors are notified. On English Wikipedia it's `{{Edit COI}}`, placed at the top of your request.",
          "Wait. Answer any questions politely. Don't make the change yourself, even if nobody replies for a while."
        ]
      },
      {
        h2: "An example request",
        paragraphs: [
          "A good request is short. Something like this: \"The article says Jane Smith is the chief executive. She stepped down in March 2026, and Ali Khan replaced her (source: the newspaper, the date and a link). Please replace 'Jane Smith is the chief executive' with 'Ali Khan has been chief executive since March 2026'. I work in the company's communications team and am paid by the company.\"",
          "It says what's wrong, gives the exact new wording, cites an independent source and discloses the connection. One change per request is easier for an editor to accept than five."
        ]
      },
      {
        h2: "What tends to work",
        paragraphs: [
          "Requests that fix a clear factual error, update something time-bound, or remove a claim that has no source. Short requests, one topic at a time, with a good source."
        ]
      },
      {
        h2: "What tends not to work",
        paragraphs: [
          "Long rewrites of whole sections. Requests to remove accurate criticism. Requests that rely on your own website or press releases. Anything that sounds like marketing copy."
        ]
      },
      {
        h2: "The few edits you can make yourself",
        paragraphs: [
          "Wikipedia's conflict of interest guideline lets people with a conflict make a short list of unambiguously uncontroversial edits directly: removing spam and obvious vandalism, removing clear violations of the policy on living people, fixing spelling and repairing broken links. If anyone objects, the edit stops being uncontroversial and belongs on the talk page. If you're paid to represent the subject, take extra care, and when in doubt, ask instead."
        ]
      },
      {
        h2: "Problems in a biography of a living person",
        paragraphs: [
          "Wikipedia's policy on living people says contentious material that is unsourced or poorly sourced should be removed immediately. If a biography contains something like that, you can also raise it at the biographies of living persons noticeboard, where experienced editors look at these cases. Private information that should never have been published can be hidden from public view by Wikipedia's oversight team."
        ]
      },
      {
        h2: "If nobody answers",
        paragraphs: [
          "Requests from people with a conflict of interest go into a queue that volunteers work through, and some wait weeks. Don't make the edit yourself while you wait. Keep the request short and well sourced, answer any questions and be patient. Asking for the same change in several places at once tends to annoy editors rather than speed things up.",
          "If you'd like someone to handle this for you, that's our [corrections service](/services/wikipedia-page-corrections)."
        ]
      }
    ],
    cta: {
      heading: "Get help with a correction",
      note: "Send the article link and the passages you want looked at.",
      href: "/contact",
      label: "Get in touch"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Fix or update your Wikipedia page",
          href: "/services/wikipedia-page-corrections"
        },
        {
          label: "How long does Wikipedia approval take?",
          href: "/guides/how-long-does-wikipedia-approval-take"
        },
        {
          label: "How to spot a Wikipedia scam",
          href: "/guides/wikipedia-scams"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/guides/wikipedia-scams",
    title: "How to spot a Wikipedia page scam | Mainspace Advisory",
    description: "Warning signs of Wikipedia page scams, from guaranteed articles to fake administrators, and what to do if you've been approached.",
    trail: [
      {
        label: "Guides",
        href: "/guides"
      },
      {
        label: "Spotting a Wikipedia scam",
        href: null
      }
    ],
    eyebrow: "Guide",
    h1: "How to spot a Wikipedia scam",
    lead: "Every year people pay for Wikipedia articles that are never published, or are deleted within days. Some scams are run by people who claim to be Wikipedia administrators or reviewers. Wikipedia keeps its own warning page about them. In 2015 it blocked 381 accounts from one ring that targeted businesses whose drafts had been declined.",
    image: {
      src: "/assets/draft-writing.webp",
      alt: "A fountain pen writing in a notebook by lamplight"
    },
    sections: [
      {
        byline: true
      },
      {
        h2: "How the scam usually works",
        paragraphs: [
          "Someone writes to you soon after your draft is declined or your article is tagged. They say they can get the page approved, often for a modest first payment. Sometimes a page does appear, published from an account that never discloses it was paid. Then it's flagged and deleted, and the same people, or people working with them, ask for more money to restore it or to \"protect\" it. Some use the name of a real agency, or claim to work for Wikipedia."
        ]
      },
      {
        h2: "Warning signs",
        list: [
          "They contacted you first, often after your draft was declined or your article was tagged.",
          "They guarantee publication, or promise the article will never be deleted.",
          "They say they're a Wikipedia administrator, reviewer or \"official partner\". Wikipedia has no paid partners, and its administrators and reviewers are volunteers who don't charge for their decisions.",
          "They offer to \"protect\" your article for a monthly fee.",
          "They won't tell you which Wikipedia account they'll use, or say disclosure isn't needed.",
          "The price starts very low and grows after you've paid.",
          "They insist on keeping everything off Wikipedia, so no other editor can see what is being done in your name."
        ]
      },
      {
        h2: "What Wikipedia doesn't sell",
        paragraphs: [
          "There is no paid fast lane, no official partner program and no way to buy protection for an article. Page protection does exist, but administrators apply it to stop vandalism, and it isn't for sale. Anyone who offers these things is offering something they can't deliver."
        ]
      },
      {
        h2: "What to do",
        paragraphs: [
          "Don't pay. Don't share login details. If you've already paid, keep the emails and receipts. Wikipedia asks you to stop replying and to forward the whole conversation to [paid-en-wp@wikipedia.org](mailto:paid-en-wp@wikipedia.org). If you'd like a second opinion on an offer, forward it to us and we'll tell you what we think, free of charge."
        ]
      },
      {
        h2: "How to check a consultant",
        paragraphs: [
          "A consultant who follows the rules will show you their Wikipedia user page, where their paid work is listed for anyone to read. Ask us and we'll send you ours. A firm that can't or won't show you one is editing in secret.",
          "Once you have the user page, look at the account's contributions, which Wikipedia lists for every account. An editor following the rules discloses paid work on the user page and leaves a note on the talk page of each article they work on, naming the client."
        ]
      },
      {
        h2: "Questions to ask before you pay",
        list: [
          "Which Wikipedia account will do the work, and can I see its user page?",
          "Will you disclose that I'm paying you, as the Wikimedia Terms of Use require?",
          "Will the draft go through Articles for Creation, or be published directly?",
          "What happens to my money if the article isn't accepted?",
          "What happens if the article is deleted later?"
        ]
      },
      {
        paragraphs: [
          "A firm that follows the rules can answer every one of these in writing. Our answers are in our [editing standards](/editing-standards) and our [terms](/terms)."
        ]
      }
    ],
    cta: {
      heading: "Ask us about an offer",
      note: "Forward the email and we'll tell you what we think, free of charge.",
      href: "/contact",
      label: "Get in touch"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Our editing standards",
          href: "/editing-standards"
        },
        {
          label: "How much does a Wikipedia page cost?",
          href: "/guides/wikipedia-page-cost"
        },
        {
          label: "Our notability assessment",
          href: "/services/notability-assessment"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/guides/how-to-create-a-wikipedia-page-for-your-company",
    title: "How to create a Wikipedia page for your company, step by step",
    description: "The real steps to a company Wikipedia page: check notability, gather independent sources, disclose your connection, write neutrally and submit for review.",
    trail: [
      {
        label: "Guides",
        href: "/guides"
      },
      {
        label: "Creating a company page",
        href: null
      }
    ],
    eyebrow: "Guide",
    h1: "How to create a Wikipedia page for your company",
    lead: "Most guides on this topic start with \"create an account\". There's a step before that, which is finding out whether your company can have a page at all. Our assessment answers that question for free.",
    image: {
      src: "/assets/company-facade.webp",
      alt: "The glass facade of a modern office building"
    },
    sections: [
      {
        byline: true
      },
      {
        h2: "Step 1: Check whether your company qualifies",
        paragraphs: [
          "Wikipedia's test is called notability. Your company needs in-depth coverage in reliable sources that it didn't write, pay for or arrange. Think of a feature in a national newspaper, or a chapter in a book. Press releases, funding announcements, award listings and founder interviews don't count. If you can't name at least two or three strong sources, stop here and work on earning real coverage first.",
          "The guideline for organisations is stricter than the general one. It treats routine business news as trivial coverage: funding rounds, hiring and departures, places on \"top 100\" lists, and quarterly results. It also asks for at least one source that is regional, statewide, national or international, because attention solely from local media isn't enough. Our page on [Wikipedia pages for companies](/who-we-help/companies) goes into more detail."
        ]
      },
      {
        h2: "Step 2: Collect your sources before you write",
        paragraphs: [
          "Wikipedia's own advice is to find the sources first and then summarise what they say. Drafts written the other way round, with the text first and the citations hunted down afterwards, tend to read like marketing, and reviewers decline them."
        ]
      },
      {
        h2: "Step 3: Create an account and disclose your connection",
        paragraphs: [
          "Use your own name or a personal username. Accounts named after a company get blocked. Say on your user page that you work for the company. If you're paid to do this, even as an employee, the Wikimedia Terms of Use require you to say who pays you."
        ]
      },
      {
        h2: "Step 4: Write the draft in Wikipedia's tone",
        paragraphs: [
          "Use the Article Wizard to start a draft. State facts plainly and cite each one. Leave out mission statements, product claims and words like \"leading\" or \"innovative\". If reliable sources have criticised the company, a fair draft says so. Don't ask an AI chatbot to write it. Wikipedia tells people with a conflict of interest not to, and it can delete machine-written pages on sight."
        ]
      },
      {
        h2: "What a company article contains",
        paragraphs: [
          "A typical company article has a short lead, a history section, a description of what the company does and who owns it, and sometimes a section on how it has been received, criticism included. It doesn't have product catalogues, customer lists, mission statements or awards handed out by the company's own industry body. If the sources don't cover part of the business, the article doesn't either."
        ]
      },
      {
        h2: "Step 5: Submit for review and wait",
        paragraphs: [
          "Submit the draft through Articles for Creation, and a volunteer will review it. That can take days, but weeks or months are common; our guide on [how long approval takes](/guides/how-long-does-wikipedia-approval-take) explains why. If it's declined, read the reason, fix it and resubmit. If the reason is notability, the fix is better sources, and rewording the draft won't change the result."
        ]
      },
      {
        h2: "What to avoid",
        paragraphs: [
          "Don't publish the page directly and hope nobody notices. Don't copy text from your own website, because Wikipedia treats that as a copyright problem even when you wrote it. Don't pay anyone who guarantees a result. And don't open a second account after a decline. Wikipedia calls that sockpuppetry and blocks both accounts."
        ]
      },
      {
        h2: "Subsidiaries, brands and products",
        paragraphs: [
          "Each needs significant coverage of its own before it can have a separate article. Often the better home is a section of the parent company's article, and reviewers may suggest merging a thin article into it."
        ]
      },
      {
        h2: "After the article is published",
        paragraphs: [
          "Nobody owns a Wikipedia article. Other editors can change it, add tags or, if they doubt the sources, nominate it for deletion. From then on, the changes you want go through requests on the talk page; our guide on [correcting a Wikipedia article](/guides/how-to-correct-a-wikipedia-article) shows how.",
          "New articles also aren't indexed by search engines until a new page reviewer has checked them or 90 days have passed, so the article may not show up in search straight away."
        ]
      },
      {
        h2: "When to get help",
        paragraphs: [
          "If the sources are there and you'd like someone else to handle the writing and the back-and-forth with reviewers, that's our [Wikipedia page creation service](/services/wikipedia-page-creation). If you aren't sure the sources are there, start with a [notability assessment](/services/notability-assessment)."
        ]
      }
    ],
    cta: {
      heading: "Check if your company qualifies",
      note: "Send the best coverage you have and we'll tell you where you stand.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Wikipedia pages for companies",
          href: "/who-we-help/companies"
        },
        {
          label: "Do I qualify for a Wikipedia article?",
          href: "/guides/do-i-qualify-for-a-wikipedia-page"
        },
        {
          label: "How long does Wikipedia approval take?",
          href: "/guides/how-long-does-wikipedia-approval-take"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/guides/wikipedia-page-cost",
    title: "Wikipedia page creation cost: what firms charge and why",
    description: "Wikipedia page creation usually costs $2,000 to $5,000 through a firm. What the price should include, costs to ask about, and why a very low quote is a warning.",
    trail: [
      {
        label: "Guides",
        href: "/guides"
      },
      {
        label: "What a page costs",
        href: null
      }
    ],
    eyebrow: "Guide",
    h1: "How much does a Wikipedia page cost?",
    lead: "Creating a Wikipedia article is free. Anyone can write a draft and submit it, and Wikipedia's volunteers never charge to review one. What people pay for is someone else's time: the research, the writing and the work with reviewers. Prices for that vary a great deal.",
    image: {
      src: "/assets/price-coverage.webp",
      alt: "A stack of folded newspapers, one open at a business section"
    },
    sections: [
      {
        byline: true
      },
      {
        h2: "What firms charge",
        paragraphs: [
          "Few firms publish prices, but the ones that do give a fair picture. Notability audits start at around $700. Page creation usually runs from about $2,000 to $5,000 for a single article, and agency projects can go well past $10,000. At the low end, some firms quote $200 to $800 to start. These figures were checked in December 2026.",
          "Our own prices are on the [pricing page](/pricing)."
        ],
        notes: [
          "Prices move, so re-check these before relying on them. Sources as of 16 December 2026: The Discoverability Co. ($3,500 individual, $4,800 company, refund if not notable), Wikiconsult ($700 audit, creation from $2,000, edits from $1,600), Wikiagency on Clutch ($1,000 minimum, projects $10,000 to $49,999), Trustpilot reviews of low-cost firms ($200 to $800 starting quotes). Names kept out of the page on purpose so the guide does not send readers to competitors."
        ]
      },
      {
        h2: "What the price should include",
        list: [
          "A notability check before any writing starts.",
          "Research into sources beyond the ones you supply.",
          "The draft, and a round of changes with you.",
          "Submission for review, with the paid role disclosed.",
          "Revisions after a decline.",
          "A clear answer on what happens to your money if the article isn't accepted."
        ]
      },
      {
        h2: "Why a very low price is a warning",
        paragraphs: [
          "Done properly, the work takes hours of research before a word is written, and often weeks of follow-up with reviewers. A few hundred dollars can't cover that. Offers that start that low tend to grow once the work begins. Very cheap offers are also the ones most likely to skip disclosure, which breaks the Wikimedia Terms of Use and puts the page at risk."
        ]
      },
      {
        h2: "Costs that appear later",
        paragraphs: [
          "Ask whether resubmissions after a decline cost extra, whether there's a fee for updates once the article is live, and whether any part of the price is charged monthly. A recurring fee to \"protect\" or \"maintain\" a page is a warning sign, because nobody can protect a Wikipedia article for money. Honest monitoring is different: it means watching the article and telling you about changes, not promising to stop them."
        ]
      },
      {
        h2: "Refund promises differ",
        paragraphs: [
          "Some firms refund only if their own early check finds you aren't notable, before any writing starts. Others refund if the article is never accepted. Read what triggers the refund, and what cancels it, before you pay. Ours are set out in our [terms](/terms)."
        ]
      },
      {
        h2: "Questions to ask before you pay",
        paragraphs: [
          "Does the fee include a notability check, and what happens if the answer is no? Who writes the draft, and which Wikipedia account will they use? Is that account's paid work disclosed on Wikipedia? How many rounds of revision after a decline are covered? What happens to your money if the draft is never accepted? A firm that follows the rules can answer all five in writing, and we do: the notability check is free, and if a new article isn't accepted, the fee comes back to you in full."
        ]
      },
      {
        h2: "What no price can buy",
        paragraphs: [
          "Nobody can sell you a guaranteed page, a page that can't be deleted, or control over what the article says. Wikipedia's own scam warning says such guarantees are false. Our guide on [spotting a Wikipedia scam](/guides/wikipedia-scams) lists the other warning signs."
        ]
      },
      {
        h2: "The cheapest honest option",
        paragraphs: [
          "If your sources are strong and you have the time, you can do it yourself for nothing. The cost is your own time: finding and reading the sources, learning the rules and answering reviewers can take many hours spread over several months. Our guide to [creating a Wikipedia page for your company](/guides/how-to-create-a-wikipedia-page-for-your-company) walks through the steps. If you'd like to know whether you qualify before you spend anything, that's what our [notability assessment](/services/notability-assessment) is for."
        ]
      }
    ],
    cta: {
      heading: "See our pricing",
      note: "We confirm the price for each project in writing after the assessment.",
      href: "/pricing",
      label: "Pricing"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "How to spot a Wikipedia scam",
          href: "/guides/wikipedia-scams"
        },
        {
          label: "Creating a company page",
          href: "/guides/how-to-create-a-wikipedia-page-for-your-company"
        },
        {
          label: "Wikipedia page creation service",
          href: "/services/wikipedia-page-creation"
        }
      ]
    }
  },
  {
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    url: "/guides/wikipedia-page-declined-or-deleted",
    title: "Why was my Wikipedia page declined or deleted?",
    description: "The common reasons Wikipedia declines drafts and deletes pages, what each one means, and what you can do about it.",
    trail: [
      {
        label: "Guides",
        href: "/guides"
      },
      {
        label: "Declined or deleted",
        href: null
      }
    ],
    eyebrow: "Guide",
    h1: "Why was my Wikipedia page declined or deleted?",
    lead: "If your draft was declined or your page was deleted, there is usually a clear reason, and often a way forward. These are the usual reasons, with what you can do about each.",
    image: {
      src: "/assets/monitoring-ledger.webp",
      alt: "An open handwritten ledger beside archival gloves"
    },
    sections: [
      {
        byline: true
      },
      {
        h2: "The subject isn't notable",
        paragraphs: [
          "This is the most common reason by far. It means reviewers didn't find enough in-depth coverage of you in reliable sources that you had no hand in. Rewording the draft won't fix it. You need better sources, and if they don't exist yet, the answer for now is to wait until they do."
        ]
      },
      {
        h2: "It reads like an advertisement",
        paragraphs: [
          "Wikipedia articles are written to describe a subject, and anything that sounds like selling stands out. Drafts full of praise or product claims get declined, and pages that are purely promotional can be deleted without a discussion. Cut everything a neutral outsider wouldn't write, and cite what's left."
        ]
      },
      {
        h2: "The sources are weak",
        paragraphs: [
          "Blogs, press releases, social media and your own website carry little weight. Biographies of living people are held to a stricter standard, and unsourced claims about a person are removed quickly."
        ]
      },
      {
        h2: "It looks AI-generated",
        paragraphs: [
          "Reviewers decline drafts that read as machine-written, and Wikipedia can speedily delete pages that are unambiguously AI-generated. Citations that don't exist, or that don't say what the draft claims, usually give it away."
        ]
      },
      {
        h2: "It copies text from somewhere else",
        paragraphs: [
          "Text pasted from your website or a brochure is a copyright violation in Wikipedia's eyes, even if you wrote it. It has to be written again from scratch."
        ]
      },
      {
        h2: "Declined, rejected and deleted mean different things",
        paragraphs: [
          "A declined draft can be improved and resubmitted. A rejected draft has been judged unsuitable, and sending it in again won't help. A deleted page was live and has been removed, either quickly under the speedy deletion rules or after a community discussion that usually runs for a week. If your page was deleted, read the reason in the deletion log first. If you think it was a mistake, ask the administrator who deleted it."
        ]
      },
      {
        h2: "The three ways a page is deleted",
        paragraphs: [
          "Speedy deletion removes pages that clearly meet one of a short list of criteria, without a discussion. The log names the criterion with a code. The ones that most often affect businesses and people are G11, for pages that are exclusively promotional; A7, for articles about a person or organisation that make no claim of importance; G12, for copied text; G13, for drafts that nobody has edited in six months; and G15, for pages that show unmistakable signs of being written by an AI chatbot, such as references that don't exist.",
          "Proposed deletion lets an editor suggest removing an article that nobody is expected to defend. Anyone can object by taking the notice off, and that stops it. A deletion discussion runs for at least seven days. Editors argue for keeping or deleting the article under Wikipedia's guidelines, and the result depends on the arguments, not on a count of votes."
        ]
      },
      {
        h2: "Getting a deleted page back",
        paragraphs: [
          "An article removed through proposed deletion, or a draft deleted as abandoned, can usually be restored on request at Wikipedia's requests for undeletion page. If a deletion discussion went against you, there is a deletion review, but it is mainly for cases where the discussion was closed wrongly or important new sources have come to light. It doesn't re-run the debate.",
          "Either way, the better route is usually new sources. If a page is recreated again and again, administrators can block the title so that nobody can create it."
        ]
      },
      {
        h2: "What to avoid",
        paragraphs: [
          "Don't recreate the same page under a slightly different title, and don't open a new account to try again. Be careful with anyone who emails you soon after a decline and offers to fix it for a fee. Wikipedia warns that scammers look for declined drafts and deleted pages to find their targets; our guide on [spotting a Wikipedia scam](/guides/wikipedia-scams) shows the signs."
        ]
      },
      {
        h2: "What to do next",
        paragraphs: [
          "Read the reviewer's reason carefully. If it's about tone or sourcing, fix it and resubmit. If it's about notability, look hard at your sources; our guide [Do I qualify for a Wikipedia article?](/guides/do-i-qualify-for-a-wikipedia-page) shows how. If you'd like a second opinion, our [notability assessment](/services/notability-assessment) will tell you whether it's worth trying again."
        ]
      }
    ],
    cta: {
      heading: "Get a second opinion",
      note: "We'll tell you whether another attempt is worth making.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        {
          label: "Do I qualify for a Wikipedia article?",
          href: "/guides/do-i-qualify-for-a-wikipedia-page"
        },
        {
          label: "How long does Wikipedia approval take?",
          href: "/guides/how-long-does-wikipedia-approval-take"
        },
        {
          label: "How to spot a Wikipedia scam",
          href: "/guides/wikipedia-scams"
        }
      ]
    }
  },
  {
    url: "/guides/how-long-does-wikipedia-approval-take",
    published: "2026-12-18",
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    title: "How long does it take to get a Wikipedia page approved?",
    description: "How long Wikipedia's review of a new draft takes, why there is a queue, what slows a draft down, and what you can do to avoid delays.",
    trail: [
      {
        label: "Guides",
        href: "/guides"
      },
      {
        label: "Approval time",
        href: null
      }
    ],
    eyebrow: "Guide",
    h1: "How long does it take to get a Wikipedia page approved?",
    lead: "Usually weeks, and often months. A new article goes through Articles for Creation, where volunteers review drafts in no particular order. When we checked on 18 December 2026, Wikipedia's own notice on waiting drafts said the review \"may take 3 months or more\", with 3,728 drafts in the queue.",
    image: {
      src: "/assets/author-study.webp",
      alt: "An antique writing desk with an open journal and old books"
    },
    sections: [
      {
        byline: true
      },
      {
        h2: "Why there is a queue",
        paragraphs: [
          "Every reviewer at Articles for Creation is a volunteer, and they pick drafts in no particular order. Nobody can pay to move a draft up the line, and nobody can promise a date. The wait shown on a draft is an estimate that Wikipedia updates as the queue grows and shrinks, so the same draft can show a different wait from one week to the next."
        ],
        notes: [
          "Checked 18 December 2026. The notice comes from Template:AfC status/age and Template:AfC status/backlog, which render \"This may take 3 months or more, since drafts are reviewed in no specific order. There are 3,728 pending submissions waiting for review.\" Both figures change daily; re-check before quoting them again."
        ]
      },
      {
        h2: "What a reviewer checks",
        paragraphs: [
          "A reviewer reads the draft with its sources and asks a few questions. Is the subject notable? Do the sources say what the draft says? Is the tone neutral? Has any text been copied? Then they accept the draft, decline it with a reason, reject it outright, or leave a comment and let it wait."
        ]
      },
      {
        h2: "A decline restarts the clock",
        paragraphs: [
          "Most drafts are declined at least once. When that happens, the reviewer gives a reason, the draft is fixed and resubmitted, and it waits in the queue again. Two declines can turn a wait of a few months into a wait of most of a year. The quickest route to a published article is a draft that is ready to be accepted the first time it is read. Our guide on [why drafts are declined](/guides/wikipedia-page-declined-or-deleted) lists the usual reasons."
        ]
      },
      {
        h2: "After acceptance",
        paragraphs: [
          "An accepted draft is moved into the encyclopedia. Many are marked as reviewed at that point, but some wait for a separate check by Wikipedia's new page reviewers. Until an article is marked as reviewed, or 90 days have passed, Wikipedia asks search engines not to index it, so it can take a while to show up in search results even after it's live."
        ]
      },
      {
        h2: "Corrections to an existing article are usually faster",
        paragraphs: [
          "If you already have an article, changes go through an edit request on its talk page rather than through Articles for Creation. Volunteers answer those on their own schedule too, from a day to several weeks, but a short request with one clear change and a good source is often handled sooner than a whole new article. Our guide to [asking for a correction](/guides/how-to-correct-a-wikipedia-article) shows how to write one."
        ]
      },
      {
        h2: "What you can do to avoid delays",
        list: [
          "Check notability before anything is written. A draft about a subject that doesn't qualify yet will be declined however long it waits.",
          "Gather the sources first, then write from them. Drafts written the other way round read like marketing and come back.",
          "Write plainly and cite every claim. Praise and promotional wording are among the most common reasons for a decline.",
          "When a reviewer leaves a reason, fix exactly that before resubmitting. Sending it back unchanged only adds another wait.",
          "Keep the draft active. A draft that no person edits for six months can be deleted as abandoned, under Wikipedia's speedy deletion criterion G13."
        ]
      },
      {
        h2: "What doesn't speed it up",
        paragraphs: [
          "Paying someone who promises a fast track. Reviewers are volunteers and there is no paid lane, so an offer like that is a warning sign; our guide on [spotting a Wikipedia scam](/guides/wikipedia-scams) explains why. Messaging reviewers to ask them to hurry, or submitting the same draft twice, doesn't help either."
        ]
      },
      {
        h2: "How long it takes with us",
        paragraphs: [
          "We reply to every enquiry within a few hours, and the notability assessment is free. We agree the timetable for writing with you before work starts. The review itself is Wikipedia's to schedule, which is why we put our effort into a draft that can be accepted on the first read, and why a new article we write comes with a full refund if it isn't accepted."
        ]
      }
    ],
    cta: {
      heading: "Start with a free assessment",
      note: "Find out whether a draft is worth the wait before anything is written.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        { label: "Why was my Wikipedia page declined or deleted?", href: "/guides/wikipedia-page-declined-or-deleted" },
        { label: "Do I qualify for a Wikipedia article?", href: "/guides/do-i-qualify-for-a-wikipedia-page" },
        { label: "Our Wikipedia page creation process", href: "/how-we-work" },
        { label: "Wikipedia page creation service", href: "/services/wikipedia-page-creation" }
      ]
    }
  },
  {
    updated: { iso: "2026-12-22", label: "22 December 2026" },
    url: "/privacy",
    title: "Privacy policy | Mainspace Advisory",
    description: "What Mainspace Advisory collects when you write to us, where those messages are kept, and how to ask for one to be deleted.",
    trail: [{ label: "Privacy policy", href: null }],
    eyebrow: "Privacy",
    h1: "Privacy policy",
    lead: "What this site collects when you write to us, where it is kept, and how to ask us to delete it. Last updated 22 December 2026.",
    sections: [
      {
        h2: "Who runs the site",
        paragraphs: [
          "Mainspace Advisory runs mainspaceadvisory.com. Write to [info@mainspaceadvisory.com](mailto:info@mainspaceadvisory.com), call +1 (732) 610-5767 ext. 800, or message +1 (712) 414-0542 on WhatsApp. We are based in Humble, Texas, USA. We do not publish a street address."
        ]
      },
      {
        h2: "What the forms store",
        paragraphs: [
          "The contact form stores your name, email address, organisation, the topic you picked, and the message. The notability form stores your name, email address, who or what the article is about, whether a page already exists, the links you send, and any note you add.",
          "Each form has a field that visitors are not meant to fill in. If that field contains text, we drop the submission and do not store it. The forms also use Google reCAPTCHA. Google checks the browser before a message is accepted, and may set a cookie to do that. We do not store the check with the enquiry."
        ]
      },
      {
        h2: "Where a message goes",
        paragraphs: [
          "A real message is saved in the site database on Hostinger, the company that hosts the site. A copy is emailed to info@mainspaceadvisory.com so we can reply, and we send one automatic email to the address you gave, confirming we received it. That email repeats nothing you wrote. Both emails are sent through Resend, an email delivery service. We use the message to answer you and to do the work you asked about. We do not sell messages, and we do not give them to advertisers.",
          "The public site uses Google Analytics to count visits, and Google Ads to see whether our ads lead to enquiries. Both set cookies and send Google the page you are on, details of your device and browser, and your approximate location. Google may also use these cookies to show our ads to people who have visited the site; you can turn that off in your Google ad settings. When someone sends a form, taps our phone number or email address, or starts a chat, the site tells Google that it happened, and which form it was. It never sends your name, email, phone number or message. The desk at /admin/ sets one cookie, ms_admin, after a password sign-in. It lasts 12 hours and keeps that sign-in. Reading the site does not set it."
        ]
      },
      {
        h2: "Live chat",
        paragraphs: [
          "The chat window on the public site is run by tawk.to. It loads after the page has finished loading. It sets its own cookies so a conversation can carry on from page to page, and tawk.to stores what you type in the chat, with your browser details, the page you were on and an approximate location worked out from your IP address. We use a chat only to answer you. If you would rather not use it, write to [info@mainspaceadvisory.com](mailto:info@mainspaceadvisory.com) or use the forms.",
          "To have a chat deleted, email info@mainspaceadvisory.com and tell us roughly when it took place. We delete the conversation in tawk.to.",
          "If you message us on WhatsApp, the message goes through WhatsApp, which Meta runs under its own terms and privacy policy. We use it only to answer you, and we delete a WhatsApp conversation if you ask us to."
        ]
      },
      {
        h2: "How long, and how to delete it",
        paragraphs: [
          "We keep an enquiry while we are dealing with it. Email info@mainspaceadvisory.com from the address you used, or name that address, and ask us to delete it. We delete the database row. We also delete the copy in the mailbox, unless a legal claim means we have to keep that mail."
        ]
      }
    ],
    cta: {
      heading: "Ask about a message you sent",
      note: "We will delete it, or send you a copy of what we stored.",
      href: "/contact",
      label: "Contact"
    },
    rail: {
      heading: "Read next",
      items: [
        { label: "Contact", href: "/contact" },
        { label: "Our editing standards", href: "/editing-standards" }
      ]
    }
  },
  {
    url: "/terms",
    updated: { iso: "2026-12-18", label: "18 December 2026" },
    title: "Terms and conditions | Mainspace Advisory",
    description: "The terms Mainspace Advisory works under: the free assessment, prices, the full refund on new articles, disclosure on Wikipedia, and what nobody can control.",
    trail: [{ label: "Terms and conditions", href: null }],
    eyebrow: "Terms",
    h1: "Terms and conditions",
    lead: "The terms we work under, in plain English. Last updated 18 December 2026.",
    sections: [
      {
        h2: "How these terms work",
        paragraphs: [
          "These terms apply to any work Mainspace Advisory does for you. Before paid work starts, we agree the scope and the price with you in writing. That written agreement is part of these terms, and where the two differ, the written agreement applies.",
          "Our [editing standards](/editing-standards) are also part of every agreement. They set out how we work on Wikipedia and what we will not do."
        ],
        notes: [
          "BEFORE LAUNCH: have a lawyer review this page, and add the registered company name, its address and the law that governs these terms (country or state). None of these were supplied, so none were invented."
        ]
      },
      {
        h2: "What nobody can control",
        paragraphs: [
          "Wikipedia is written and run by volunteers. Its reviewers decide whether a draft is published, and once an article is live, anyone can edit it. We do not control those decisions, and nobody can sell you control over them. We do not promise that an article will be published, what it will say, how long it will stay as written, or where it will appear in search results."
        ]
      },
      {
        h2: "The notability assessment",
        paragraphs: [
          "The notability assessment is free and comes with no obligation. It is our written opinion, based on the sources we find and the ones you send, on whether an article is likely to be accepted. It is an honest judgement, not a promise about what Wikipedia's reviewers will decide."
        ]
      },
      {
        h2: "Prices and payment",
        paragraphs: [
          "Our starting prices are on the [pricing page](/pricing). The price for your project, what it includes, when payment is due and in what currency are all set out in the written agreement before any paid work starts. We do not add charges that are not in that agreement."
        ]
      },
      {
        h2: "Full refund on new articles",
        paragraphs: [
          "If Wikipedia does not accept a new article we write for you, we refund the fee for that article in full, to the way you paid. Accepted means the draft has been accepted through Articles for Creation and published as an article. The fee covers up to three resubmissions after a decline; the refund applies if the draft is still not accepted after them, or if a reviewer rejects it outright.",
          "The refund does not apply if you ask us to stop or withdraw the draft before review is finished, if the draft is declined or removed because you or someone acting for you edited it, or the article, in a way Wikipedia's rules do not allow, or if an article that was accepted is later changed or deleted by Wikipedia's editors.",
          "Corrections, monitoring and training are not covered by this refund. What happens if they end early is set out in the written agreement."
        ]
      },
      {
        h2: "Disclosure on Wikipedia",
        paragraphs: [
          "The Wikimedia Terms of Use require paid editors to disclose who pays them. By working with us, you agree that we will name you as our client on the talk page of any article or draft we work on for you, and on our own Wikipedia user pages. We will remind you before anything is posted. This disclosure is what keeps the work within Wikipedia's rules and protects the article."
        ]
      },
      {
        h2: "Your part",
        paragraphs: [
          "Give us accurate information, and tell us if anything you sent us turns out to be wrong. Do not edit the draft or the article about you directly, and do not ask staff, friends or agencies to edit, comment or vote for you. Tell us if you, or anyone working for you, has edited the article before. These steps matter, because breaking Wikipedia's rules can get an article deleted and accounts blocked."
        ]
      },
      {
        h2: "Text published on Wikipedia",
        paragraphs: [
          "Anything submitted to Wikipedia is released under Wikipedia's own free licences (Creative Commons Attribution-ShareAlike 4.0 and the GNU Free Documentation License), so anyone may reuse and change it. Neither you nor we own an article once it is on Wikipedia."
        ]
      },
      {
        h2: "Confidentiality",
        paragraphs: [
          "We keep what you tell us private. The only exceptions are what Wikipedia's disclosure rules require us to publish, which is described above, and anything the law requires us to share. Our [privacy policy](/privacy) explains what this site stores and how to have it deleted."
        ]
      },
      {
        h2: "Ending the work",
        paragraphs: [
          "Either of us can end a project by email. If that happens, the written agreement sets out what is owed for work already done. The refund terms above still apply to any new article that was submitted for review and not accepted."
        ]
      },
      {
        h2: "Responsibility",
        paragraphs: [
          "We do our work with care. We are not responsible for decisions made by Wikipedia's volunteers, for edits other people make, or for indirect losses such as lost business. Our total responsibility for a project is limited to the fee you paid for it. Nothing in these terms takes away any right you have by law that cannot be taken away."
        ]
      },
      {
        h2: "Changes to these terms",
        paragraphs: [
          "We may update these terms. The date at the top shows when they last changed. The version in force on the day you sign your written agreement is the one that applies to that project."
        ]
      },
      {
        h2: "Questions",
        paragraphs: [
          "Write to [info@mainspaceadvisory.com](mailto:info@mainspaceadvisory.com), call +1 (732) 610-5767 ext. 800, or message +1 (712) 414-0542 on WhatsApp."
        ]
      }
    ],
    cta: {
      heading: "Start with a free assessment",
      note: "No obligation, and a written answer on whether an article is realistic.",
      href: "/notability-check",
      label: "Check if I qualify"
    },
    rail: {
      heading: "Read next",
      items: [
        { label: "Pricing", href: "/pricing" },
        { label: "Privacy policy", href: "/privacy" },
        { label: "Our editing standards", href: "/editing-standards" }
      ]
    }
  }
];
