/**
 * Central business configuration for NAKI.
 * Update contact details, URLs, and social profiles here — do not hardcode across components.
 */

export const business = {
  name: "NAKI",
  legalName: "NAKI",
  tagline: "Take Your Business Digital.",
  shortStatement:
    "Helping businesses get online, go digital and grow with data.",
  positioning:
    "NAKI helps small and growing businesses build their online presence, digitize manual processes, and turn their data into better business decisions.",
  supportingMessage:
    "Build your online presence. Digitize manual processes. Turn your data into better decisions.",
  trustMessage: "Practical digital solutions built around your business.",
  customerJourney: ["Get Online", "Go Digital", "Grow With Data"] as const,

  /** Public site URL — override with NEXT_PUBLIC_SITE_URL in production */
  get url() {
    return (
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      "http://localhost:3000"
    );
  },

  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "hello@naki.co.ke",

  /** E.164 without + for tel: links, e.g. 2547XXXXXXXX. Empty until configured. */
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "",

  /**
   * WhatsApp number in international format without + or spaces.
   * Example: 254712345678
   */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254700000000",

  serviceArea: "Kenya",
  serviceAreaDescription:
    "Serving small and growing businesses across Kenya, with remote-friendly delivery.",

  /** Do not invent a street address. Leave empty if NAKI has no public office. */
  address: {
    streetAddress: "",
    addressLocality: "",
    addressRegion: "",
    addressCountry: "KE",
  },

  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    x: process.env.NEXT_PUBLIC_X_URL || "",
  },

  portfolio: {
    /** Configurable live demo URL for Savanna Table concept project */
    savannaTableDemoUrl:
      process.env.NEXT_PUBLIC_SAVANNA_TABLE_DEMO_URL || "",
  },

  foundingYear: 2026,
} as const;

export type BusinessConfig = typeof business;
