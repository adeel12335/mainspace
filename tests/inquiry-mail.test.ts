/**
 * Tests for every email the enquiry forms send.
 * Run: npm test   (uses Node's built-in test runner through tsx)
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import nodemailer, { type SendMailOptions, type Transporter } from "nodemailer";

import {
  REPLY_TIME,
  acknowledgementMail,
  escapeHtml,
  firstName,
  notificationMail,
  sendInquiryMails,
  userPages,
  type Mail,
  type MailInquiry,
} from "@/lib/inquiry-mail";
import { EMAIL, SITE } from "@/lib/site";

const notability: MailInquiry = {
  kind: "notability",
  name: "adeel ahmed",
  email: "client@example.org",
  organisation: null,
  topic: null,
  subject: "SECRET-SUBJECT Acme Ltd",
  message: "SECRET-MESSAGE Who or what: Acme\nCoverage:\nhttps://news.example/acme",
  payload: {
    type: "company",
    existing: "no",
    existingLink: "",
    coverage: ["https://news.example/acme", "https://paper.example/acme-profile"],
    notes: "SECRET-NOTES",
    heardFrom: "Google",
  },
};

const contact: MailInquiry = {
  kind: "contact",
  name: "Sara",
  email: "sara@example.org",
  organisation: "SECRET-ORG Widgets",
  topic: "correction",
  subject: null,
  message: "SECRET-MESSAGE Our article lists the wrong CEO.",
  payload: null,
};

const homepage: MailInquiry = {
  kind: "notability",
  name: null,
  email: "anon@example.org",
  organisation: null,
  topic: null,
  subject: "Jane Doe",
  message: "Sent from the homepage form.",
  payload: { source: "homepage", phone: "+1 555 0100" },
};

const PAGES = [
  "https://en.wikipedia.org/wiki/User:Example_Editor",
  "https://en.wikipedia.org/wiki/User:Second%C3%A9ditor",
];

function every(mail: Mail): string {
  return `${mail.subject}\n${mail.text}\n${mail.html}`;
}

function assertClean(mail: Mail) {
  for (const bad of ["undefined", "[object Object]", ">null<", ": null"]) {
    assert.ok(!every(mail).includes(bad), `"${bad}" leaked into: ${mail.subject}`);
  }
  assert.ok(mail.html.startsWith("<!DOCTYPE html>"));
  assert.ok(mail.html.trimEnd().endsWith("</html>"));
  const open = (mail.html.match(/<table\b/g) ?? []).length;
  const close = (mail.html.match(/<\/table>/g) ?? []).length;
  assert.equal(open, close, "every <table> is closed");
  assert.ok(!/<[a-z][^>]*>/i.test(mail.text), "plain-text part has no HTML tags");
}

describe("firstName", () => {
  it("takes the first word and capitalises it", () => {
    assert.equal(firstName("adeel ahmed"), "Adeel");
    assert.equal(firstName("  Zoë   Smith "), "Zoë");
    assert.equal(firstName("O'Brien"), "O'Brien");
    assert.equal(firstName("Jean-Luc Picard"), "Jean-Luc");
  });
  it("refuses anything that is not a name", () => {
    for (const bad of [null, "", "   ", "http://spam.example", "www.spam", "me@x.com", "<script>", "a.b", "1234", "!!!"]) {
      assert.equal(firstName(bad as string | null), null, String(bad));
    }
  });
  it("caps the length", () => {
    assert.equal(firstName("a".repeat(80))?.length, 30);
  });
});

describe("escapeHtml", () => {
  it("escapes markup and quotes", () => {
    assert.equal(escapeHtml(`<a href="x">'&'</a>`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
  });
});

describe("userPages", () => {
  it("keeps only real Wikipedia user pages", () => {
    const raw = [
      ...PAGES,
      "http://en.wikipedia.org/wiki/User:NotHttps",
      "https://evil.example/wiki/User:Phish",
      "javascript:alert(1)",
      "https://en.wikipedia.org/wiki/Not_a_user_page",
      "https://en.wikipedia.org/wiki/User:Bad<script>",
    ].join(",\n");
    assert.deepEqual(userPages(raw), PAGES);
  });
  it("is empty when unset", () => {
    assert.deepEqual(userPages(""), []);
    assert.deepEqual(userPages(undefined), []);
  });
});

describe("acknowledgement email", () => {
  it("notability: promises a reply, explains disclosure, points to the guide", () => {
    const mail = acknowledgementMail(notability, []);
    assert.equal(mail.to, notability.email);
    assert.equal(mail.replyTo, EMAIL);
    assert.equal(mail.subject, "We've received your notability check");
    assert.ok(mail.text.startsWith("Hi Adeel,"));
    for (const part of [mail.text, mail.html]) {
      assert.ok(part.includes(REPLY_TIME));
      assert.ok(part.includes("your name will appear on Wikipedia as our client"));
      assert.ok(part.includes(`${SITE}/guides/do-i-qualify-for-a-wikipedia-page/`));
      assert.ok(part.includes("more coverage"));
    }
    assert.equal(mail.headers?.["Auto-Submitted"], "auto-replied");
    assertClean(mail);
  });

  it("contact: different subject and link, no coverage request", () => {
    const mail = acknowledgementMail(contact, []);
    assert.equal(mail.subject, "We've received your message");
    assert.ok(mail.text.includes(`${SITE}/faq/`));
    assert.ok(!mail.text.includes("more coverage"));
    assertClean(mail);
  });

  it("never repeats what the sender typed, except a clean first name", () => {
    for (const inquiry of [notability, contact, homepage]) {
      const mail = acknowledgementMail(inquiry, []);
      for (const secret of ["SECRET-", "news.example", "Acme", "Widgets", "Jane Doe", "555 0100"]) {
        assert.ok(!every(mail).includes(secret), `"${secret}" echoed in ${mail.subject}`);
      }
    }
  });

  it("falls back to 'Hello,' and carries no markup from a hostile name", () => {
    const mail = acknowledgementMail({ ...contact, name: `<img src=x onerror=alert(1)> Bob` }, []);
    assert.ok(mail.text.startsWith("Hello,"));
    assert.ok(!mail.html.includes("<img"));
    assert.ok(!mail.html.includes("onerror"));
    const none = acknowledgementMail(homepage, []);
    assert.ok(none.text.startsWith("Hello,"));
  });

  it("lists the editors' Wikipedia accounts when configured", () => {
    const mail = acknowledgementMail(notability, PAGES);
    for (const url of PAGES) {
      assert.ok(mail.text.includes(url));
      assert.ok(mail.html.includes(`href="${url}"`));
    }
    assert.ok(mail.html.includes(">Example Editor<"), "readable label for the link");
    assert.ok(mail.html.includes(">Secondéditor<"), "percent-encoded names decoded");
    assert.ok(!mail.text.includes("we'll send you links"));
    assertClean(mail);
  });

  it("offers to send the accounts when none are configured", () => {
    const mail = acknowledgementMail(notability, []);
    assert.ok(mail.text.includes("Reply to this email and we'll send you links"));
  });
});

describe("notification email", () => {
  it("goes to the inbox with every field, replying to the sender", () => {
    const mail = notificationMail(notability);
    assert.equal(mail.to, EMAIL);
    assert.equal(mail.replyTo, notability.email);
    assert.equal(mail.subject, "Notability check: SECRET-SUBJECT Acme Ltd");
    for (const expected of ["client@example.org", "company", "https://paper.example/acme-profile", "SECRET-NOTES", "Google", "SECRET-MESSAGE"]) {
      assert.ok(mail.text.includes(expected), `text has ${expected}`);
      assert.ok(mail.html.includes(escapeHtml(expected)), `html has ${expected}`);
    }
    assert.ok(mail.html.includes(`${SITE}/admin/`));
    assertClean(mail);
  });

  it("shows the homepage form's phone number and handles a missing name", () => {
    const mail = notificationMail(homepage);
    assert.ok(mail.text.includes("Phone: +1 555 0100"));
    assert.ok(mail.text.includes("Name: (not given)"));
    assertClean(mail);
  });

  it("escapes markup in the message and strips line breaks from the subject", () => {
    const mail = notificationMail({
      ...contact,
      topic: "hello\r\nBcc: victim@example.org",
      message: `<b>bold</b><script>alert(1)</script>`,
    });
    assert.ok(!mail.subject.includes("\n") && !mail.subject.includes("\r"));
    assert.ok(mail.html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
    assert.ok(!mail.html.includes("<script>"));
  });

  it("contact enquiries are titled by topic", () => {
    assert.equal(notificationMail(contact).subject, "Enquiry: correction");
    assertClean(notificationMail(contact));
  });
});

describe("sending", () => {
  it("sends both emails through the transport", async () => {
    const transport = nodemailer.createTransport({ jsonTransport: true });
    const seen: Array<{ to: string; from: string; subject: string; replyTo: string; headers: Record<string, string> }> = [];
    const original = transport.sendMail.bind(transport);
    transport.sendMail = (async (opts: SendMailOptions) => {
      const info = await original(opts);
      seen.push(JSON.parse(String(info.message)));
      return info;
    }) as typeof transport.sendMail;

    const result = await sendInquiryMails(notability, transport, "info@mainspaceadvisory.com");
    assert.deepEqual(result, { notification: true, acknowledgement: true });
    assert.equal(seen.length, 2);
    const [toInbox, toClient] = seen;
    assert.match(JSON.stringify(toInbox.to), /info@mainspaceadvisory\.com/);
    assert.match(JSON.stringify(toClient.to), /client@example\.org/);
    assert.match(JSON.stringify(toInbox.from), /Mainspace Advisory/);
    assert.equal(toClient.subject, "We've received your notability check");
    assert.equal(toClient.headers["Auto-Submitted"], "auto-replied");
  });

  it("a failed notification does not stop the acknowledgement", async () => {
    let calls = 0;
    const flaky = {
      sendMail: async () => {
        calls += 1;
        if (calls === 1) throw new Error("inbox down");
        return { messageId: "ok" };
      },
    } as unknown as Transporter;
    const original = console.error;
    console.error = () => {};
    try {
      const result = await sendInquiryMails(contact, flaky, "info@mainspaceadvisory.com");
      assert.deepEqual(result, { notification: false, acknowledgement: true });
    } finally {
      console.error = original;
    }
  });

  it("does nothing, without throwing, when SMTP is not configured", async () => {
    assert.deepEqual(await sendInquiryMails(contact, null), { notification: false, acknowledgement: false });
  });
});
