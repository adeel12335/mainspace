/* Lead events. Each call does two things:
   1. pushes one object onto the dataLayer, for Google Tag Manager if it is
      ever used;
   2. for a lead form or a phone tap, tells Google Ads directly through the
      gtag.js already on the page (see the site layout), using the conversion
      action's send_to label.
   Only the event name and a fixed label go in: never a visitor's name, email,
   phone or message. */

import { ADS_CALL_SEND_TO, ADS_LEAD_SEND_TO } from "@/lib/site";

export type LeadEvent = "generate_lead" | "phone_click" | "email_click" | "chat_start";

/** Which form a lead came from. Fixed labels, so no visitor text can reach the dataLayer. */
export type FormName = "contact" | "homepage_check" | "notability_check";

/** Google Ads conversion action for each event that counts as one. */
const ADS_CONVERSION: Partial<Record<LeadEvent, string>> = {
  generate_lead: ADS_LEAD_SEND_TO,
  phone_click: ADS_CALL_SEND_TO,
};

type DataLayerWindow = Window & { dataLayer?: unknown[] };

/* The same queue call as Google's own gtag() function. Defined here so a tap
   that comes before gtag.js has loaded is still queued, and sent once it loads. */
function gtag(..._args: unknown[]): void {
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  // gtag.js reads the arguments object itself, not an array copy of it.
  w.dataLayer.push(arguments);
}

export function track(event: LeadEvent, params: { form_name?: FormName } = {}): void {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
  const sendTo = ADS_CONVERSION[event];
  if (sendTo) gtag("event", "conversion", { send_to: sendTo });
}
