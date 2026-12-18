import Script from "next/script";

import { Motion } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Toaster } from "@/components/Toaster";
import { GA_MEASUREMENT_ID, TAWK_PROPERTY_ID, TAWK_WIDGET_ID } from "@/lib/site";

/* tawk.to's own embed snippet, public site only (never the admin desk). It
   waits for the visitor's first scroll, tap, key or mouse move, or six
   seconds, so its ~300 KB never competes with the page's first load. */
const TAWK_SNIPPET = `var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var started=false;
function load(){
if(started)return;
started=true;
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src="https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}";
s1.charset="UTF-8";
s1.setAttribute("crossorigin","*");
s0.parentNode.insertBefore(s1,s0);
}
["scroll","pointerdown","keydown","touchstart","mousemove"].forEach(function(e){window.addEventListener(e,load,{once:true,passive:true});});
setTimeout(load,6000);
})();`;

/* Google's own gtag.js snippet, public site only, loaded after the page so
   it does not hold up the first paint or the first tap. */
const GA_SNIPPET = `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${GA_MEASUREMENT_ID}');`;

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
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="lazyOnload" />
      <Script id="google-analytics" strategy="lazyOnload">
        {GA_SNIPPET}
      </Script>
      <Script id="tawk-to" strategy="lazyOnload">
        {TAWK_SNIPPET}
      </Script>
    </>
  );
}
