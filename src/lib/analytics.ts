/**
 * Analytics event helpers — GA-ready, no hard dependency in V1.
 * When NEXT_PUBLIC_GA_MEASUREMENT_ID is set and gtag is loaded, events are sent.
 */

export const analyticsEvents = {
  digitalCheckupClick: "digital_checkup_click",
  digitalCheckupSubmit: "digital_checkup_submit",
  whatsappClick: "whatsapp_click",
  contactSubmit: "contact_submit",
  serviceView: "service_view",
  portfolioView: "portfolio_view",
  pageView: "page_view",
} as const;

export type AnalyticsEvent =
  (typeof analyticsEvents)[keyof typeof analyticsEvents];

export type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (
      command: "event" | "config" | "js",
      targetId: string | Date,
      params?: EventParams,
    ) => void;
  }
}

export function getGaMeasurementId(): string | undefined {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  return id || undefined;
}

/**
 * Track a named conversion / engagement event.
 * Safe to call from Client Components; no-ops when GA is not configured.
 */
export function trackEvent(event: AnalyticsEvent, params?: EventParams): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
    return;
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[analytics]", event, params ?? {});
  }
}
