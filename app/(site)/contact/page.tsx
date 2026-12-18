import { JsonLd } from "@/components/JsonLd";
import { LinksCard, SubHero } from "@/components/ArticlePage";
import { ContactForm } from "@/components/ContactForm";
import { EMAIL, LOCATION, PHONE, PHONE_HREF, WHATSAPP, WHATSAPP_HREF, breadcrumbLd, pageMeta } from "@/lib/site";

const URL = "/contact";
const TRAIL = [{ label: "Contact", href: null }];

export const metadata = pageMeta(
  URL,
  "Contact a Wikipedia consultant | Mainspace Advisory",
  "Get in touch about a new Wikipedia article, a correction, monitoring or training. We reply within a few hours, by email, phone or WhatsApp.",
);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(TRAIL, URL)} />
      <SubHero
        trail={TRAIL}
        eyebrow="Contact"
        h1="Contact us"
        lead="For a new article, the notability check form is the quickest start. For anything else, such as corrections, monitoring, training or a question, write to us here."
        image={{
          src: "/assets/executive-view.webp",
          alt: "A boardroom table before a window over the city at dusk",
        }}
      />

      <div className="section">
        <div className="wrap form-page">
          <ContactForm />

          <aside className="rail" aria-label="Other ways to reach us">
            <div className="rail-card">
              <h2>Other ways to reach us</h2>
              <p>
                <a className="text-link" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </p>
              <p>
                Call{" "}
                <a className="text-link" href={PHONE_HREF}>
                  {PHONE}
                </a>
              </p>
              <p>
                WhatsApp{" "}
                <a className="text-link" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                  {WHATSAPP}
                </a>
              </p>
              <p>Based in {LOCATION}. We work with clients anywhere.</p>
            </div>
            <LinksCard
              heading="Starting a new article?"
              items={[
                { label: "Start a notability check", href: "/notability-check" },
                { label: "Wikipedia consulting services", href: "/services" },
              ]}
            />
          </aside>
        </div>
      </div>
    </>
  );
}
