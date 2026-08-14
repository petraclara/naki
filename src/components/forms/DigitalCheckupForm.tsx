"use client";

import { useState } from "react";
import { businessTypeSuggestions } from "@/data/digital-checkup";
import {
  FormField,
  fieldControlClassName,
} from "@/components/forms/FormField";
import { FormStatus } from "@/components/forms/FormStatus";
import { HoneypotField } from "@/components/forms/HoneypotField";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { analyticsEvents, trackEvent } from "@/lib/analytics";
import type { PreferredContactMethod } from "@/lib/validation";

type FormState = {
  businessName: string;
  contactPerson: string;
  phone: string;
  email: string;
  businessType: string;
  website: string;
  challenge: string;
  preferredContact: PreferredContactMethod | "";
  companyWebsite: string;
};

const initialState: FormState = {
  businessName: "",
  contactPerson: "",
  phone: "",
  email: "",
  businessType: "",
  website: "",
  challenge: "",
  preferredContact: "",
  companyWebsite: "",
};

export function DigitalCheckupForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setStatus("idle");
    setStatusMessage("");

    try {
      const response = await fetch("/api/digital-checkup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !result.ok) {
        setErrors(result.errors ?? {});
        setStatus("error");
        setStatusMessage(
          result.message ||
            "Something went wrong. Please try again or contact NAKI on WhatsApp.",
        );
        return;
      }

      trackEvent(analyticsEvents.digitalCheckupSubmit, {
        preferred_contact: values.preferredContact || "unknown",
      });
      setStatus("success");
      setStatusMessage(
        result.message ||
          "Thanks — your Free Digital Checkup request was received.",
      );
      setValues(initialState);
    } catch {
      setStatus("error");
      setStatusMessage(
        "Network error. Please try again or reach NAKI on WhatsApp.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (status === "success") {
    return (
      <div className="space-y-5">
        <FormStatus
          tone="success"
          title="Request received"
          message={statusMessage}
        />
        <p className="text-sm text-muted">
          Prefer to talk sooner? Message NAKI on WhatsApp and mention your
          checkup request.
        </p>
        <WhatsAppButton intent="digital-checkup" source="checkup_success">
          Continue on WhatsApp
        </WhatsAppButton>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-5" noValidate>
      <FormField
        id="businessName"
        label="Business name"
        required
        error={errors.businessName}
      >
        <input
          id="businessName"
          name="businessName"
          autoComplete="organization"
          className={fieldControlClassName}
          value={values.businessName}
          onChange={(e) => update("businessName", e.target.value)}
          required
        />
      </FormField>

      <FormField
        id="contactPerson"
        label="Contact person"
        required
        error={errors.contactPerson}
      >
        <input
          id="contactPerson"
          name="contactPerson"
          autoComplete="name"
          className={fieldControlClassName}
          value={values.contactPerson}
          onChange={(e) => update("contactPerson", e.target.value)}
          required
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="phone" label="Phone" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldControlClassName}
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            required
          />
        </FormField>

        <FormField id="email" label="Email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldControlClassName}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            required
          />
        </FormField>
      </div>

      <FormField
        id="businessType"
        label="Business type"
        required
        hint="e.g. salon, restaurant, clinic, retail"
        error={errors.businessType}
      >
        <input
          id="businessType"
          name="businessType"
          list="business-type-suggestions"
          className={fieldControlClassName}
          value={values.businessType}
          onChange={(e) => update("businessType", e.target.value)}
          required
        />
        <datalist id="business-type-suggestions">
          {businessTypeSuggestions.map((type) => (
            <option key={type} value={type} />
          ))}
        </datalist>
      </FormField>

      <FormField
        id="website"
        label="Website (if available)"
        hint="Optional"
        error={errors.website}
      >
        <input
          id="website"
          name="website"
          type="url"
          inputMode="url"
          placeholder="https://"
          className={fieldControlClassName}
          value={values.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </FormField>

      <FormField
        id="challenge"
        label="Main digital or business challenge"
        required
        error={errors.challenge}
      >
        <textarea
          id="challenge"
          name="challenge"
          rows={4}
          className={fieldControlClassName}
          value={values.challenge}
          onChange={(e) => update("challenge", e.target.value)}
          required
        />
      </FormField>

      <FormField
        id="preferredContact"
        label="Preferred contact method"
        required
        error={errors.preferredContact}
      >
        <select
          id="preferredContact"
          name="preferredContact"
          className={fieldControlClassName}
          value={values.preferredContact}
          onChange={(e) =>
            update(
              "preferredContact",
              e.target.value as PreferredContactMethod | "",
            )
          }
          required
        >
          <option value="">Select one</option>
          <option value="whatsapp">WhatsApp</option>
          <option value="phone">Phone</option>
          <option value="email">Email</option>
        </select>
      </FormField>

      <HoneypotField
        id="companyWebsite"
        value={values.companyWebsite}
        onChange={(value) => update("companyWebsite", value)}
      />

      {status === "error" ? (
        <FormStatus
          tone="error"
          title="Couldn't send your request"
          message={statusMessage}
        />
      ) : null}

      <Button type="submit" variant="accent" fullWidth disabled={submitting}>
        {submitting ? "Sending…" : "Start My Free Digital Checkup"}
      </Button>

      <p className="text-xs text-muted">
        This is a genuine assessment request — not a sales trap. In V1, NAKI
        follows up manually with your score and recommendations.
      </p>
    </form>
  );
}
