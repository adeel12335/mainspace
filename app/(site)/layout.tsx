import Script from "next/script";

import { Motion } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Toaster } from "@/components/Toaster";
import { TAWK_PROPERTY_ID, TAWK_WIDGET_ID } from "@/lib/site";

/* tawk.to's own embed snippet, loaded only on the public site (never on the
   admin desk) and only once the page is idle, so the chat costs nothing
   before the visitor can read and use the page. */
const TAWK_SNIPPET = `var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src="https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}";
s1.charset="UTF-8";
s1.setAttribute("crossorigin","*");
s0.parentNode.insertBefore(s1,s0);
})();`;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="progress" aria-hidden="true">
        <span />
      </div>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <Toaster />
      <Motion />
      <Script id="tawk-to" strategy="lazyOnload">
        {TAWK_SNIPPET}
      </Script>
    </>
  );
}
