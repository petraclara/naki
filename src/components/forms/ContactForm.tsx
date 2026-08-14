"use client";

import Link from "next/link";
import { useState } from "react";
import { contactServiceOptions } from "@/data/contact";
import { routes } from "@/config/site";
import {
  FormField,
  fieldControlClassName,
} from "@/components/forms/FormField";
import { FormStatus } from "@/components/forms/FormStatus";
import { HoneypotField } from "@/components/forms/HoneypotField";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { analyticsEvents, trackEvent } from "@/lib/analytics";

type FormState = {
  name: string;
  business: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  companyWebsite: string;
};

const initialState: FormState = {
  name: "",
  business: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  companyWebsite: "",
};

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [showCheckupNudge, setShowCheckupNudge] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setStatus("idle");
    setStatusMessage("");
    setShowCheckupNudge(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: Record<string, string>;
        redirectHint?: string;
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

      trackEvent(analyticsEvents.contactSubmit, {
        service: values.service || "unknown",
      });
      setStatus("success");
      setStatusMessage(result.message || "Thanks — your message was received.");
      setShowCheckupNudge(
        values.service === "not-sure" || values.service === "digital-checkup",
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
          title="Message sent"
          message={statusMessage}
        />
        {showCheckupNudge ? (
          <p className="text-sm text-muted">
            Unsure where to begin?{" "}
            <Link
              href={routes.digitalCheckup}
              className="font-semibold text-naki-green underline-offset-2 hover:underline"
            >
              Start a Free Digital Checkup
            </Link>
            .
          </p>
        ) : null}
        <WhatsAppButton intent="general" source="contact_success">
          Continue on WhatsApp
        </WhatsAppButton>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-5" noValidate>
      <FormField id="name" label="Name" required error={errors.name}>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className={fieldControlClassName}
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          required
        />
      </FormField>

      <FormField
        id="business"
        label="Business"
        required
        error={errors.business}
      >
        <input
          id="business"
          name="business"
          autoComplete="organization"
          className={fieldControlClassName}
          value={values.business}
          onChange={(e) => update("business", e.target.value)}
          required
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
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
      </div>

      <FormField
        id="service"
        label="Service interested in"
        required
        error={errors.service}
        hint={
          values.service === "not-sure"
            ? "Not sure is perfectly fine — we often recommend starting with a Free Digital Checkup."
            : undefined
        }
      >
        <select
          id="service"
          name="service"
          className={fieldControlClassName}
          value={values.service}
          onChange={(e) => update("service", e.target.value)}
          required
        >
          <option value="">Select a service</option>
          {contactServiceOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="message" label="Message" required error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={fieldControlClassName}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          required
        />
      </FormField>

      <HoneypotField
        id="contact-companyWebsite"
        value={values.companyWebsite}
        onChange={(value) => update("companyWebsite", value)}
      />

      {status === "error" ? (
        <FormStatus
          tone="error"
          title="Couldn't send your message"
          message={statusMessage}
        />
      ) : null}

      <Button type="submit" variant="primary" fullWidth disabled={submitting}>
        {submitting ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}
