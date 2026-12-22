/* Lead events for Google Tag Manager. Each call pushes one object onto the
   dataLayer that the Google tag in the site layout already reads, so GTM can
   turn it into a Google Ads conversion. Only the event name and a fixed label
   go in: never a visitor's name, email, phone or message. */

export type LeadEvent = "generate_lead" | "phone_click" | "email_click" | "chat_start";

/** Which form a lead came from. Fixed labels, so no visitor text can reach the dataLayer. */
export type FormName = "contact" | "homepage_check" | "notability_check";

type DataLayerWindow = Window & { dataLayer?: unknown[] };

export function track(event: LeadEvent, params: { form_name?: FormName } = {}): void {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
