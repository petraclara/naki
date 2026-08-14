import { business } from "@/config/business";

type DeliverLeadResult =
  | { delivered: true; method: "webhook" | "resend" | "development-log" }
  | { delivered: false; reason: string };

const FETCH_TIMEOUT_MS = 12_000;

function sanitizeLeadData(data: Record<string, unknown>) {
  const cleaned: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(data)) {
    if (key === "companyWebsite") continue;
    if (typeof value === "string") {
      cleaned[key] = value.slice(0, 4000);
    } else if (
      typeof value === "number" ||
      typeof value === "boolean" ||
      value === null
    ) {
      cleaned[key] = value;
    } else if (value && typeof value === "object") {
      cleaned[key] = value;
    }
  }

  return cleaned;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Deliver a lead via webhook and/or Resend email.
 * No secrets are exposed to the browser.
 */
export async function deliverLead(payload: {
  subject: string;
  type: string;
  data: Record<string, unknown>;
}): Promise<DeliverLeadResult> {
  const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || business.email;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "NAKI Website <onboarding@resend.dev>";

  const safeData = sanitizeLeadData(payload.data);
  const safePayload = {
    subject: payload.subject.slice(0, 180),
    type: payload.type,
    data: safeData,
    meta: {
      source: "naki-website",
      receivedAt: new Date().toISOString(),
    },
  };

  if (webhookUrl) {
    try {
      const response = await fetchWithTimeout(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(safePayload),
      });

      if (!response.ok) {
        return {
          delivered: false,
          reason: `Webhook responded with ${response.status}`,
        };
      }

      return { delivered: true, method: "webhook" };
    } catch (error) {
      return {
        delivered: false,
        reason:
          error instanceof Error
            ? `Webhook failed: ${error.message}`
            : "Webhook failed",
      };
    }
  }

  if (resendKey) {
    const lines = Object.entries(safeData).map(
      ([key, value]) => `${key}: ${String(value ?? "")}`,
    );

    try {
      const response = await fetchWithTimeout("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject: safePayload.subject,
          text: [`New ${safePayload.type} lead`, "", ...lines].join("\n"),
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        return {
          delivered: false,
          reason: `Resend error: ${response.status} ${detail.slice(0, 300)}`,
        };
      }

      return { delivered: true, method: "resend" };
    } catch (error) {
      return {
        delivered: false,
        reason:
          error instanceof Error
            ? `Resend failed: ${error.message}`
            : "Resend failed",
      };
    }
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[lead]", safePayload.type, safePayload.data);
    return { delivered: true, method: "development-log" };
  }

  return {
    delivered: false,
    reason:
      "No form delivery method configured. Set CONTACT_FORM_WEBHOOK_URL or RESEND_API_KEY.",
  };
}

/** Server-only helper for ops/docs — never expose keys. */
export function getConfiguredDeliveryMethods(): Array<"webhook" | "resend"> {
  const methods: Array<"webhook" | "resend"> = [];
  if (process.env.CONTACT_FORM_WEBHOOK_URL?.trim()) methods.push("webhook");
  if (process.env.RESEND_API_KEY?.trim()) methods.push("resend");
  return methods;
}
