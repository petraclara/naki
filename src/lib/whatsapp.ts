import { business } from "@/config/business";

export type WhatsAppIntent = "general" | "digital-checkup" | "service" | "portfolio";

const defaultMessages: Record<WhatsAppIntent, string> = {
  general:
    "Hello NAKI, I'm interested in improving my business digitally and would like to learn more about your services.",
  "digital-checkup":
    "Hello NAKI, I'd like to request a Free Digital Checkup for my business.",
  service:
    "Hello NAKI, I'm interested in one of your digital services and would like to learn more.",
  portfolio:
    "Hello NAKI, I saw your work and would like to discuss a similar project for my business.",
};

/**
 * Build a wa.me URL from central WhatsApp config.
 */
export function getWhatsAppUrl(
  intent: WhatsAppIntent = "general",
  customMessage?: string,
): string {
  const number = business.whatsapp.replace(/[^\d]/g, "");
  const text = encodeURIComponent(customMessage || defaultMessages[intent]);
  return `https://wa.me/${number}?text=${text}`;
}

export function getWhatsAppDisplayNumber(): string {
  const digits = business.whatsapp.replace(/[^\d]/g, "");
  if (digits.length < 9) return business.whatsapp;
  // Format Kenyan-style: +254 7XX XXX XXX
  if (digits.startsWith("254") && digits.length === 12) {
    return `+${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`;
  }
  return `+${digits}`;
}
