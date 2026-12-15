# -*- coding: utf-8 -*-
"""The six guides. Spec sections 21 to 26, with Article schema on each."""

import json

from build import doc_page, SITE
from pages_audience import links_card

UPDATED = "2026-12-15"
# The spec asks for a named, qualified author, which carries more weight with
# Google. Swap the organisation below for the person once that is decided.
AUTHOR = "Mainspace Advisory"


def article_schema(url, headline, description):
    data = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": headline,
        "description": description,
        "mainEntityOfPage": SITE + url,
        "author": {"@type": "Organization", "name": AUTHOR, "url": SITE + "/about"},
        "publisher": {"@type": "Organization", "name": "Mainspace Advisory",
                      "logo": {"@type": "ImageObject", "url": SITE + "/assets/logo.svg"}},
        "dateModified": UPDATED,
    }
    return ('  <script type="application/ld+json">\n  '
            + json.dumps(data, indent=2, ensure_ascii=False).replace("\n", "\n  ")
            + "\n  </script>\n")


BYLINE = ('            <p class="byline">By %s. Last updated %s.</p>'
          % (AUTHOR, "15 December 2026"))


def guide(url, label, title, description, h1, lead, sections, cta, read_next):
    return {
        "url": url,
        "title": title,
        "description": description,
        "trail": [("Guides", "/guides/do-i-qualify-for-a-wikipedia-page"), (label, None)],
        "eyebrow": "Guide",
        "h1": h1,
        "lead": lead,
        "schema": article_schema(url, h1, description),
        "body": doc_page(
            [{"html": BYLINE}] + sections,
            cta=cta,
            rail_extra=links_card("Read next", read_next),
        ),
    }


def numbered(items):
    rows = "".join(
        '              <li><span class="step-n" aria-hidden="true">%02d</span><p>%s</p></li>\n' % (i, t)
        for i, t in enumerate(items, 1)
    )
    return '            <ol class="steps-list">\n%s            </ol>' % rows


PAGES = [

    guide(
        "/guides/do-i-qualify-for-a-wikipedia-page", "Do I qualify?",
        "Do I qualify for a Wikipedia page? | Mainspace Advisory",
        "What Wikipedia means by notability, which sources count, which don't, and a quick way to check your own coverage.",
        "Do I qualify for a Wikipedia article?",
        "Wikipedia doesn't ask whether you're important or famous. It asks whether reliable, independent sources have written about you in enough depth to build an article from. Editors call this notability. It's the reason most drafts are declined.",
        [
            {"h2": "What \"significant coverage\" means",
             "p": ["The source has to be about you, not just mention you. A newspaper profile counts. A paragraph in a story about your industry might. A line in a list of \"top 50 founders\" almost never does. As a rough guide, if you can't write two or three solid paragraphs about yourself using only one source, it's probably not significant coverage."]},
            {"h2": "What \"reliable\" means",
             "p": ["Publications with editorial oversight and a reputation for checking facts: established newspapers and magazines, books from real publishers, peer-reviewed journals, and serious trade publications. Blogs, user-generated sites and outlets that take payment for coverage aren't reliable for this purpose."]},
            {"h2": "What \"independent\" means",
             "p": ["The source wasn't written, paid for or supplied by you or anyone working for you. Press releases fail this test, and so do articles that just repeat them. So do interviews where you're the one doing the talking, sponsored content and anything on your own website."]},
            {"h2": "A quick self-check",
             "p": ["Write down the five best articles about you. Then cross out any that you or your team arranged, paid for or wrote, any that only mention you in passing, and any on a site you wouldn't trust for news. If at least two or three good sources are left, from different publications, it's worth getting a proper assessment. If none are left, an article isn't realistic yet, and the money is better spent elsewhere for now."]},
            {"h2": "Different subjects, different rules",
             "p": ["Companies and organisations face a stricter test than most subjects. Academics, authors, artists, musicians and athletes have their own extra guidelines, which can help some people qualify. Biographies of living people have stricter sourcing rules once written."]},
        ],
        cta={"heading": "Get a notability assessment",
             "note": "A written verdict on your sources, before anything is drafted.",
             "href": "/notability-check", "label": "Check if I qualify"},
        read_next=[("Wikipedia notability assessment", "/services/notability-assessment"),
                   ("Why was my page declined or deleted?", "/guides/wikipedia-page-declined-or-deleted")],
    ),

    guide(
        "/guides/how-to-correct-a-wikipedia-article", "Asking for a correction",
        "How to correct your Wikipedia article the right way",
        "Why you shouldn't edit your own Wikipedia article, and how to write a talk-page edit request that editors act on.",
        "How to ask for a correction to your Wikipedia article",
        "If your article is wrong, the quickest-looking fix is to edit it yourself. Please don't. Wikipedia's conflict of interest guideline asks people with a link to the subject to suggest changes, not make them. Direct edits by the subject or their staff are often reverted, and the account can end up blocked. Sometimes the episode gets mentioned in the article.",
        [
            {"h2": "The approach that works",
             "html": numbered([
                 "Create an account and say on your user page who you are and what your relationship to the subject is. If you're paid to do this, say who pays you.",
                 "Go to the article's talk page (the \"Talk\" tab at the top).",
                 "Start a new section with a short, clear title, such as \"Update to current CEO\".",
                 "Write the exact change: what the text says now, and what you propose it should say.",
                 "Give a reliable, independent source for the new text, with a link if possible.",
                 "Add the edit request template so editors are notified. On English Wikipedia it's <code>{{Edit COI}}</code>, placed at the top of your request.",
                 "Wait. Answer any questions politely. Don't make the change yourself, even if nobody replies for a while.",
             ])},
            {"h2": "What tends to work",
             "p": ["Requests that fix a clear factual error, update something time-bound, or remove a claim that has no source. Short requests, one topic at a time, with a good source."]},
            {"h2": "What tends not to work",
             "p": ["Long rewrites of whole sections. Requests to remove accurate criticism. Requests that rely on your own website or press releases. Anything that sounds like marketing copy.",
                   "If you'd like someone to handle this for you, that's our <a class=\"text-link\" href=\"/services/wikipedia-page-corrections\">corrections service</a>."]},
        ],
        cta={"heading": "Get help with a correction",
             "note": "Send the article link and the passages you want looked at.",
             "href": "/contact", "label": "Get in touch"},
        read_next=[("Fix or update your Wikipedia page", "/services/wikipedia-page-corrections"),
                   ("How to spot a Wikipedia scam", "/guides/wikipedia-scams")],
    ),

    guide(
        "/guides/wikipedia-scams", "Spotting a Wikipedia scam",
        "How to spot a Wikipedia page scam | Mainspace Advisory",
        "Warning signs of Wikipedia page scams, from guaranteed articles to fake administrators, and what to do if you've been approached.",
        "How to spot a Wikipedia scam",
        "Every year people pay for Wikipedia articles that are never published, or are deleted within days. Some scams are run by people who claim to be Wikipedia administrators or reviewers. Wikipedia keeps its own warning page about them. In 2015 it blocked 381 accounts from one ring that targeted businesses whose drafts had been declined.",
        [
            {"h2": "Warning signs",
             "list": [
                 "They contacted you first, often after your draft was declined or your article was tagged.",
                 "They guarantee publication, or promise the article will never be deleted.",
                 "They say they're a Wikipedia administrator, reviewer or \"official partner\". Wikipedia has no paid partners, and its administrators and reviewers are volunteers who don't charge for their decisions.",
                 "They offer to \"protect\" your article for a monthly fee.",
                 "They won't tell you which Wikipedia account they'll use, or say disclosure isn't needed.",
                 "The price starts very low and grows after you've paid.",
                 "They push you to talk on WhatsApp, LinkedIn or the phone, away from Wikipedia, where other editors can't see the conversation.",
             ]},
            {"h2": "What to do",
             "p": ["Don't pay. Don't share login details. If you've already paid, keep the emails and receipts. Wikipedia asks you to stop replying and to forward the whole conversation to <a class=\"text-link\" href=\"mailto:paid-en-wp@wikipedia.org\">paid-en-wp@wikipedia.org</a>. If you'd like a second opinion on an offer, forward it to us and we'll tell you what we think, free of charge."]},
            {"h2": "How to check a consultant",
             "p": ["A consultant who follows the rules will show you their Wikipedia user page, where their paid work is listed for anyone to read. Ours are linked on our <a class=\"text-link\" href=\"/about\">About page</a>. A firm that can't or won't show you one is editing in secret."]},
        ],
        cta={"heading": "Ask us about an offer",
             "note": "Forward the email and we'll tell you what we think, free of charge.",
             "href": "/contact", "label": "Get in touch"},
        read_next=[("Our editing standards", "/editing-standards"),
                   ("How much does a Wikipedia page cost?", "/guides/wikipedia-page-cost")],
    ),

    guide(
        "/guides/how-to-create-a-wikipedia-page-for-your-company", "Creating a company page",
        "How to create a Wikipedia page for your company",
        "The real steps to a company Wikipedia page: check notability, gather independent sources, disclose your connection, write neutrally and submit for review.",
        "How to create a Wikipedia page for your company",
        "Most guides on this topic start with \"create an account\". There's a step before that, which is finding out whether your company can have a page at all. Most company drafts are declined. In one sample of 1,009 drafts sent for review in late 2025, 15% of business drafts were approved.",
        [
            {"h2": "Step 1: Check whether your company qualifies",
             "p": ["Wikipedia's test is called notability. Your company needs in-depth coverage in reliable sources that it didn't write, pay for or arrange. Think of a feature in a national newspaper, or a chapter in a book. Press releases, funding announcements, award listings and founder interviews don't count. If you can't name at least two or three strong sources, stop here and work on earning real coverage first."]},
            {"h2": "Step 2: Collect your sources before you write",
             "p": ["Wikipedia's own advice is to find the sources first and then summarise what they say. Drafts written the other way round, with the text first and the citations hunted down afterwards, tend to read like marketing, and reviewers decline them."]},
            {"h2": "Step 3: Create an account and disclose your connection",
             "p": ["Use your own name or a personal username. Accounts named after a company get blocked. Say on your user page that you work for the company. If you're paid to do this, even as an employee, the Wikimedia Terms of Use require you to say who pays you."]},
            {"h2": "Step 4: Write the draft in Wikipedia's tone",
             "p": ["Use the Article Wizard to start a draft. State facts plainly and cite each one. Leave out mission statements, product claims and words like \"leading\" or \"innovative\". If reliable sources have criticised the company, a fair draft says so. Don't ask an AI chatbot to write it. Wikipedia tells people with a conflict of interest not to, and it can delete machine-written pages on sight."]},
            {"h2": "Step 5: Submit for review and wait",
             "p": ["Submit the draft through Articles for Creation, and a volunteer will review it. That can take days, but weeks or months are common. If it's declined, read the reason, fix it and resubmit. If the reason is notability, the fix is better sources, and rewording the draft won't change the result."]},
            {"h2": "What to avoid",
             "p": ["Don't publish the page directly and hope nobody notices. Don't copy text from your own website, because Wikipedia treats that as a copyright problem even when you wrote it. Don't pay anyone who guarantees a result. And don't open a second account after a decline. Wikipedia calls that sockpuppetry and blocks both accounts."]},
            {"h2": "When to get help",
             "p": ["If the sources are there and you'd like someone else to handle the writing and the back-and-forth with reviewers, that's our <a class=\"text-link\" href=\"/services/wikipedia-page-creation\">Wikipedia page creation service</a>. If you aren't sure the sources are there, start with a <a class=\"text-link\" href=\"/services/notability-assessment\">notability assessment</a>."]},
        ],
        cta={"heading": "Check if your company qualifies",
             "note": "Send the best coverage you have and we'll tell you where you stand.",
             "href": "/notability-check", "label": "Check if I qualify"},
        read_next=[("Wikipedia pages for companies", "/who-we-help/companies"),
                   ("Do I qualify for a Wikipedia article?", "/guides/do-i-qualify-for-a-wikipedia-page")],
    ),

    guide(
        "/guides/wikipedia-page-cost", "What a page costs",
        "How much does a Wikipedia page cost? | Mainspace Advisory",
        "What Wikipedia page creation really costs, from offers of a few hundred dollars to five-figure agency projects, and what the price should include.",
        "How much does a Wikipedia page cost?",
        "Creating a Wikipedia article is free. Anyone can write a draft and submit it, and Wikipedia's volunteers never charge to review one. What people pay for is someone else's time: the research, the writing and the work with reviewers. Prices for that vary a great deal.",
        [
            {"h2": "What firms charge",
             "p": ["Few firms publish prices, but some figures are public. One US consultancy lists page creation at $3,500 for an individual and $5,000 for a company. A Wikipedia agency listed on Clutch has a $1,000 minimum, and most of its reviewed projects fall between $10,000 and $49,999. At the low end, Trustpilot reviewers describe firms quoting $200 to $800 at the start.",
                   "Our own prices are on the <a class=\"text-link\" href=\"/pricing\">pricing page</a>.",
                   "<!-- BEFORE LAUNCH: the figures above were read on 14 and 15 December 2026 from the\n                 Discoverability Company's published price, the Wikiagency profile on Clutch and\n                 Trustpilot reviews of The Wiki Editors. Link those sources and check them again,\n                 because prices change. -->"]},
            {"h2": "Why a very low price is a warning",
             "p": ["Done properly, the work takes hours of research before a word is written, and often weeks of follow-up with reviewers. A few hundred dollars can't cover that. In the same Trustpilot reviews, clients say the low first quote was followed by requests for $1,200 to $2,000 more, and several say their page was never published or was deleted soon after. Very cheap offers are also the ones most likely to skip disclosure, which breaks the Wikimedia Terms of Use and puts the page at risk."]},
            {"h2": "Questions to ask before you pay",
             "p": ["Does the fee include a notability check, and what happens if the answer is no? Who writes the draft, and which Wikipedia account will they use? Is that account's paid work disclosed on Wikipedia? How many rounds of revision after a decline are covered? What happens to your money if the draft is never accepted? A firm that follows the rules can answer all five in writing."]},
            {"h2": "What no price can buy",
             "p": ["Nobody can sell you a guaranteed page, a page that can't be deleted, or control over what the article says. Wikipedia's own scam warning says such guarantees are false."]},
            {"h2": "The cheapest honest option",
             "p": ["If your sources are strong and you have the time, you can do it yourself for nothing. Our guide to <a class=\"text-link\" href=\"/guides/how-to-create-a-wikipedia-page-for-your-company\">creating a Wikipedia page for your company</a> walks through the steps. If you'd like to know whether you qualify before you spend anything, that's what our <a class=\"text-link\" href=\"/services/notability-assessment\">notability assessment</a> is for."]},
        ],
        cta={"heading": "See our pricing",
             "note": "We confirm the price for each project in writing after the assessment.",
             "href": "/pricing", "label": "Pricing"},
        read_next=[("How to spot a Wikipedia scam", "/guides/wikipedia-scams"),
                   ("Creating a company page", "/guides/how-to-create-a-wikipedia-page-for-your-company")],
    ),

    guide(
        "/guides/wikipedia-page-declined-or-deleted", "Declined or deleted",
        "Why was my Wikipedia page declined or deleted?",
        "The common reasons Wikipedia declines drafts and deletes pages, what each one means, and what you can do about it.",
        "Why was my Wikipedia page declined or deleted?",
        "If your draft was declined or your page was deleted, you have plenty of company. In one sample of 1,009 drafts sent for review in late 2025, 68% were declined, and notability was the reason given on more than half of them. These are the usual reasons, with what you can do about each.",
        [
            {"h2": "The subject isn't notable",
             "p": ["This is the most common reason by far. It means reviewers didn't find enough in-depth coverage of you in reliable sources that you had no hand in. Rewording the draft won't fix it. You need better sources, and if they don't exist yet, the answer for now is to wait until they do."]},
            {"h2": "It reads like an advertisement",
             "p": ["Wikipedia articles are written to describe a subject, and anything that sounds like selling stands out. Drafts full of praise or product claims get declined, and pages that are purely promotional can be deleted without a discussion. Cut everything a neutral outsider wouldn't write, and cite what's left."]},
            {"h2": "The sources are weak",
             "p": ["Blogs, press releases, social media and your own website carry little weight. Biographies of living people are held to a stricter standard, and unsourced claims about a person are removed quickly."]},
            {"h2": "It looks AI-generated",
             "p": ["Reviewers decline drafts that read as machine-written, and Wikipedia can speedily delete pages that are unambiguously AI-generated. Citations that don't exist, or that don't say what the draft claims, usually give it away."]},
            {"h2": "It copies text from somewhere else",
             "p": ["Text pasted from your website or a brochure is a copyright violation in Wikipedia's eyes, even if you wrote it. It has to be written again from scratch."]},
            {"h2": "Declined, rejected and deleted mean different things",
             "p": ["A declined draft can be improved and resubmitted. A rejected draft has been judged unsuitable, and sending it in again won't help. A deleted page was live and has been removed, either quickly under the speedy deletion rules or after a community discussion that usually runs for a week. If your page was deleted, read the reason in the deletion log first. If you think it was a mistake, ask the administrator who deleted it."]},
            {"h2": "What to avoid",
             "p": ["Don't recreate the same page under a slightly different title, and don't open a new account to try again. Be careful with anyone who emails you soon after a decline and offers to fix it for a fee. Wikipedia warns that scammers look for declined drafts and deleted pages to find their targets."]},
            {"h2": "What to do next",
             "p": ["Read the reviewer's reason carefully. If it's about tone or sourcing, fix it and resubmit. If it's about notability, look hard at your sources; our guide <a class=\"text-link\" href=\"/guides/do-i-qualify-for-a-wikipedia-page\">Do I qualify for a Wikipedia article?</a> shows how. If you'd like a second opinion, our <a class=\"text-link\" href=\"/services/notability-assessment\">notability assessment</a> will tell you whether it's worth trying again."]},
        ],
        cta={"heading": "Get a second opinion",
             "note": "We'll tell you whether another attempt is worth making.",
             "href": "/notability-check", "label": "Check if I qualify"},
        read_next=[("Do I qualify for a Wikipedia article?", "/guides/do-i-qualify-for-a-wikipedia-page"),
                   ("How to spot a Wikipedia scam", "/guides/wikipedia-scams")],
    ),

]
