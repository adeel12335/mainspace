# -*- coding: utf-8 -*-
"""How we work, Pricing, About and Our editing standards. Spec sections 16 to 19."""

from build import doc_page
from pages_audience import links_card


PROCESS_STEPS = [
    "You tell us who or what the article is about and send us the coverage you know of. We look for more.",
    "We send you a written notability assessment. If the sources aren't strong enough, we stop here and tell you what's missing.",
    "If they are, we agree the scope and price in writing, including what we can and can't control.",
    "We write the draft or the proposed changes. You check the facts, and we keep the tone neutral.",
    "We disclose our paid role on Wikipedia, on our user page and on the draft or talk page, and we name you as the client. The Wikimedia Terms of Use require this.",
    "We submit the draft to Articles for Creation, or post edit requests on the article's talk page.",
    "Volunteer editors review it. We answer their questions and make the changes they ask for.",
    "Once the article is live, anyone can edit it, including you and us. If you choose monitoring, we keep watch from there.",
]


def _steps():
    rows = "".join(
        '              <li><span class="step-n" aria-hidden="true">%02d</span><p>%s</p></li>\n' % (i, text)
        for i, text in enumerate(PROCESS_STEPS, 1)
    )
    return '            <ol class="steps-list">\n%s            </ol>' % rows


PAGES = [

    {
        "url": "/how-we-work",
        "title": "How our Wikipedia process works | Mainspace Advisory",
        "description": "Our process from notability check to published article, who decides at each step, and why we disclose our paid role on Wikipedia every time.",
        "trail": [("How we work", None)],
        "eyebrow": "Process",
        "h1": "How our Wikipedia process works",
        "lead": "Wikipedia work is slow and public. Here is what happens, in order, and who makes the decision at each step.",
        "body": doc_page(
            [
                {"html": _steps()},
                {"h2": "Who decides what",
                 "p": ["You decide whether to go ahead after the assessment, and you check the facts in the draft. We decide how the draft is written, within Wikipedia's rules. Wikipedia's volunteer editors decide whether it's published and what stays in it."]},
                {"h2": "Why we disclose",
                 "p": ["Paid editing without disclosure breaks the Wikimedia Terms of Use, and it tends to get found out. When it does, articles are deleted and accounts are blocked. Disclosure means our requests are judged on their merits, and you can look up everything we've done for you."]},
            ],
            cta={"heading": "Start with a notability check",
                 "note": "The process begins with a written verdict on your sources.",
                 "href": "/notability-check", "label": "Check if I qualify"},
            rail_extra=links_card("Read next", [
                ("Our editing standards", "/editing-standards"),
                ("Wikipedia consulting pricing", "/pricing"),
            ]),
        ),
    },

    {
        "url": "/pricing",
        "title": "Wikipedia consulting pricing | Mainspace Advisory",
        "description": "What Wikipedia consulting costs with Mainspace Advisory, what each fee covers, and what happens if a draft is declined.",
        "trail": [("Pricing", None)],
        "eyebrow": "Pricing",
        "h1": "Wikipedia consulting pricing",
        "lead": "We price each project after the notability assessment, once we know what the work involves.",
        "body": doc_page(
            [
                {"html": '            <!-- BEFORE LAUNCH: the spec sets out a starting-price list here and every\n'
                         '                 figure is yours to supply. Restore this section once you have them:\n'
                         '                   Notability assessment: free or a price\n'
                         '                   New article, including up to N resubmissions: from X\n'
                         '                   Corrections and updates: from X per article\n'
                         '                   Monitoring: X per month\n'
                         '                   Training: X per session\n'
                         '                 The spec also notes that whatever you charge, you should show what is\n'
                         '                 included, since surprise charges are the main complaint in reviews of\n'
                         '                 cheaper firms. -->'},
                {"h2": "What you're paying for",
                 "p": ["You're paying for research and writing, and for the time we spend working with Wikipedia's editors. You're not paying for a published article, because no one can sell you that. If someone offers to, read our guide on <a class=\"text-link\" href=\"/guides/wikipedia-scams\">spotting Wikipedia scams</a>."]},
                {"h2": "What a Wikipedia page costs elsewhere",
                 "p": ["Few firms publish prices. Our guide to <a class=\"text-link\" href=\"/guides/wikipedia-page-cost\">what a Wikipedia page costs</a> sets out the public figures, from offers of a few hundred dollars to five-figure agency projects, and the questions worth asking before you pay anyone.",
                       "<!-- BEFORE LAUNCH: add an \"If a draft is declined\" section with your revision and\n                 refund policy, and a \"Payment terms\" section with deposit, milestones,\n                 currencies and refunds. -->"]},
            ],
            cta={"heading": "Get a price for your project",
                 "note": "We confirm the price in writing after the notability assessment.",
                 "href": "/notability-check", "label": "Check if I qualify"},
            rail_extra=links_card("Read next", [
                ("How much does a Wikipedia page cost?", "/guides/wikipedia-page-cost"),
                ("How to spot a Wikipedia scam", "/guides/wikipedia-scams"),
            ]),
        ),
    },

    {
        "url": "/about",
        "title": "About Mainspace Advisory",
        "description": "Who we are, why we started a Wikipedia consultancy that discloses its paid editing, and the rules we work by.",
        "trail": [("About", None)],
        "eyebrow": "About",
        "h1": "About Mainspace Advisory",
        "lead": "A Wikipedia consultancy for companies, people and organisations, working inside Wikipedia's rules on paid editing.",
        "body": doc_page(
            [
                {"html": '            <!-- BEFORE LAUNCH, and only you can write it: two or three sentences about\n'
                         '                 the founder. When you started editing Wikipedia, what you have worked on\n'
                         '                 there, and why you started the consultancy.\n\n'
                         '                 ALSO REQUIRED HERE by Wikipedia\'s paid-editing policy: a link to the\n'
                         '                 Wikipedia user page of every person who edits for Mainspace Advisory,\n'
                         '                 with each user page linking back to this site. A public editing history\n'
                         '                 is the strongest proof a Wikipedia consultant can offer. -->'},
                {"h2": "Why we started",
                 "p": ["We kept meeting people who'd paid for a Wikipedia page and had nothing to show for it. Some pages were deleted within a week, and some were never submitted at all. A few firms disappeared with the money. Most of those clients would have been better off hearing \"you don't qualify yet\" on day one. Mainspace Advisory was set up to be the firm that says it."]},
                {"h2": "The name",
                 "p": ["On Wikipedia, \"mainspace\" is what editors call the articles themselves, as opposed to drafts, talk pages and user pages. Getting a fair article into mainspace, and keeping it accurate, is the whole of the job.",
                       "<!-- BEFORE LAUNCH: add a \"Where we work\" section with your city, country and\n                 the languages you work in. -->"]},
            ],
            cta={"heading": "Read our editing standards",
                 "note": "The rules we follow on every project, and what we will not do.",
                 "href": "/editing-standards", "label": "Editing standards"},
        ),
    },

    {
        "url": "/editing-standards",
        "title": "Our Wikipedia editing standards | Mainspace Advisory",
        "description": "The rules Mainspace Advisory follows on Wikipedia: disclosure, conflict of interest, sourcing, and what we will and won't do for clients.",
        "trail": [("Our editing standards", None)],
        "eyebrow": "Standards",
        "h1": "Our Wikipedia editing standards",
        "lead": "These are the rules we follow on every project. They're based on Wikipedia's own policies, and they're part of every client agreement.",
        "body": doc_page(
            [
                {"h2": "Disclosure",
                 "p": ["Every person who edits for Mainspace Advisory says so on their Wikipedia user page, and names each client on the talk page of any article or draft we work on. This is what the Wikimedia Terms of Use require of paid editors. Our user pages are linked from this site, and each user page links back here, as English Wikipedia's paid editing policy requires. Every client and prospective client gets those links in our first email."]},
                {"h2": "Conflict of interest",
                 "p": ["We don't edit articles about our clients directly. We propose changes on talk pages and let independent editors decide, as Wikipedia's conflict of interest guideline asks. New articles go through Articles for Creation."]},
                {"h2": "Accounts",
                 "p": ["One account per person. Each account belongs to an individual editor and is never shared, and none of them uses the company name as a username. We don't use alternative accounts, and we don't ask friends, staff or clients to edit, comment or vote on our behalf."]},
                {"h2": "Sources",
                 "p": ["Every claim in our drafts is cited to a published, reliable source, and we open and read every source before citing it. We don't cite sources that don't say what we say they say."]},
                {"h2": "Tone",
                 "p": ["We write in Wikipedia's neutral style. We don't add praise, marketing language or claims the sources don't make, and we don't remove accurate criticism."]},
                {"h2": "Honesty with clients",
                 "p": ["We tell clients when they don't qualify, when a request is unlikely to succeed, and when something is outside our control. We don't promise outcomes that volunteer editors decide."]},
                {"h2": "Unsolicited offers",
                 "p": ["We don't contact people whose drafts were declined or whose pages were deleted. Wikipedia's scam warning tells people to treat unsolicited offers of paid Wikipedia help as scams, and we agree with it. Our clients come to us."]},
                {"h2": "AI tools",
                 "p": ["Drafts and edit requests are researched and written by people. Wikipedia asks editors with a conflict of interest not to use AI chatbots to write their suggestions, and it can speedily delete pages that are unambiguously AI-generated. Nothing goes to Wikipedia from us that a person hasn't written and checked."]},
                {"h2": "If we get it wrong",
                 "p": ["If a Wikipedia editor raises a concern about our work, we respond on the talk page, openly. If you think we've broken one of these standards, tell us at <a class=\"text-link\" href=\"mailto:contact@mainspaceadvisory.com\">contact@mainspaceadvisory.com</a>."]},
                {"html": '            <ul class="policy-links">\n'
                         '              <li><a class="text-link" href="https://en.wikipedia.org/wiki/Wikipedia:Paid-contribution_disclosure">Wikipedia\'s paid-contribution disclosure policy</a></li>\n'
                         '              <li><a class="text-link" href="https://en.wikipedia.org/wiki/Wikipedia:Conflict_of_interest">Wikipedia\'s conflict-of-interest guideline</a></li>\n'
                         '              <li><a class="text-link" href="https://en.wikipedia.org/wiki/Wikipedia:Notability">Wikipedia\'s notability guideline</a></li>\n'
                         "            </ul>"},
            ],
            cta={"heading": "Start with a notability check",
                 "note": "Every project begins with an honest verdict on the sources.",
                 "href": "/notability-check", "label": "Check if I qualify"},
            rail_extra=links_card("Read next", [
                ("How our Wikipedia process works", "/how-we-work"),
                ("About Mainspace Advisory", "/about"),
            ]),
        ),
    },

]
