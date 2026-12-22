"use client";

import { useEffect } from "react";

import { track } from "@/lib/track";

/* One click listener for the whole public site: a tap on any tel: link is a
   phone_click, on any mailto: link an email_click. Listening at the document
   covers the header, footer, page bodies and the forms' "email us instead"
   links without touching each of them. Renders nothing. */
export function LeadLinks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[href]");
      const href = link?.getAttribute("href")?.trim().toLowerCase() ?? "";
      if (href.startsWith("tel:")) track("phone_click");
      else if (href.startsWith("mailto:")) track("email_click");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
