export type PreferredContactMethod = "whatsapp" | "phone" | "email";

export type DigitalCheckupLeadInput = {
  businessName: string;
  contactPerson: string;
  phone: string;
  email: string;
  businessType: string;
  website?: string;
  challenge: string;
  preferredContact: PreferredContactMethod;
  /** Honeypot — must be empty */
  companyWebsite?: string;
};

/**
 * Lead payload stored/sent today. Score fields reserved for future automation.
 */
export type DigitalCheckupLead = DigitalCheckupLeadInput & {
  type: "digital-checkup";
  version: 1;
  submittedAt: string;
  /**
   * Reserved for future automated NAKI Digital Score.
   * Not computed in V1 — manual follow-up only.
   */
  score?: {
    onlinePresence: number;
    digitalOperations: number;
    dataAnalytics: number;
    digitalReadiness: number;
    total: number;
  };
  recommendations?: string[];
};

export type ContactLeadInput = {
  name: string;
  business: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  companyWebsite?: string;
};

export type ContactLead = ContactLeadInput & {
  type: "contact";
  version: 1;
  submittedAt: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s()-]{7,20}$/;

const CONTACT_SERVICES = new Set([
  "digital-checkup",
  "get-online",
  "get-found",
  "go-digital",
  "know-your-numbers",
  "digital-transformation",
  "not-sure",
]);

export function isNonEmpty(value: unknown, max = 200): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.trim().length <= max;
}

export function isValidEmail(value: unknown): value is string {
  return typeof value === "string" && EMAIL_RE.test(value.trim()) && value.length <= 120;
}

export function isValidPhone(value: unknown): value is string {
  return typeof value === "string" && PHONE_RE.test(value.trim());
}

export function isValidUrlOptional(value: unknown): boolean {
  if (value === undefined || value === null || value === "") return true;
  if (typeof value !== "string" || value.length > 200) return false;
  try {
    const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    const url = new URL(withProtocol);
    return Boolean(url.hostname.includes("."));
  } catch {
    return false;
  }
}

export function validateDigitalCheckupLead(
  input: Record<string, unknown>,
): { ok: true; data: DigitalCheckupLeadInput } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  // Honeypot filled = bot
  if (typeof input.companyWebsite === "string" && input.companyWebsite.trim()) {
    return { ok: false, errors: { form: "Unable to submit right now." } };
  }

  if (!isNonEmpty(input.businessName, 120)) {
    errors.businessName = "Please enter your business name.";
  }
  if (!isNonEmpty(input.contactPerson, 80)) {
    errors.contactPerson = "Please enter a contact person.";
  }
  if (!isValidPhone(input.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!isValidEmail(input.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!isNonEmpty(input.businessType, 80)) {
    errors.businessType = "Please enter your business type.";
  }
  if (!isValidUrlOptional(input.website)) {
    errors.website = "Please enter a valid website URL (or leave blank).";
  }
  if (!isNonEmpty(input.challenge, 1000)) {
    errors.challenge = "Please briefly describe your main challenge.";
  }

  const preferred = input.preferredContact;
  if (preferred !== "whatsapp" && preferred !== "phone" && preferred !== "email") {
    errors.preferredContact = "Please choose a preferred contact method.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      businessName: String(input.businessName).trim(),
      contactPerson: String(input.contactPerson).trim(),
      phone: String(input.phone).trim(),
      email: String(input.email).trim().toLowerCase(),
      businessType: String(input.businessType).trim(),
      website: input.website ? String(input.website).trim() : "",
      challenge: String(input.challenge).trim(),
      preferredContact: preferred as PreferredContactMethod,
      companyWebsite: "",
    },
  };
}

export function validateContactLead(
  input: Record<string, unknown>,
): { ok: true; data: ContactLeadInput } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (typeof input.companyWebsite === "string" && input.companyWebsite.trim()) {
    return { ok: false, errors: { form: "Unable to submit right now." } };
  }

  if (!isNonEmpty(input.name, 80)) {
    errors.name = "Please enter your name.";
  }
  if (!isNonEmpty(input.business, 120)) {
    errors.business = "Please enter your business name.";
  }
  if (!isValidEmail(input.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!isValidPhone(input.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (
    typeof input.service !== "string" ||
    !CONTACT_SERVICES.has(input.service)
  ) {
    errors.service = "Please select a service.";
  }
  if (!isNonEmpty(input.message, 2000)) {
    errors.message = "Please enter a short message.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name: String(input.name).trim(),
      business: String(input.business).trim(),
      email: String(input.email).trim().toLowerCase(),
      phone: String(input.phone).trim(),
      service: String(input.service),
      message: String(input.message).trim(),
      companyWebsite: "",
    },
  };
}
