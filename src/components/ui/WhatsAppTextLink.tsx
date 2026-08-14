"use client";

import {
  getWhatsAppUrl,
  getWhatsAppDisplayNumber,
  type WhatsAppIntent,
} from "@/lib/whatsapp";
import { analyticsEvents, trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type WhatsAppTextLinkProps = {
  intent?: WhatsAppIntent;
  message?: string;
  children?: React.ReactNode;
  className?: string;
  source?: string;
  showNumber?: boolean;
};

/**
 * Text-style WhatsApp link using the central WhatsApp config.
 */
export function WhatsAppTextLink({
  intent = "general",
  message,
  children,
  className,
  source = "text_link",
  showNumber = false,
}: WhatsAppTextLinkProps) {
  const href = getWhatsAppUrl(intent, message);
  const label = children ?? (showNumber ? getWhatsAppDisplayNumber() : "WhatsApp");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "font-semibold text-inherit underline-offset-2 hover:underline",
        className,
      )}
      onClick={() =>
        trackEvent(analyticsEvents.whatsappClick, { intent, source })
      }
    >
      {label}
    </a>
  );
}
