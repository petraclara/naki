import { Button } from "@/components/ui/Button";
import { TrackedLinkButton } from "@/components/ui/TrackedLinkButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { analyticsEvents } from "@/lib/analytics";
import type { WhatsAppIntent } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type CtaGroupProps = {
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  showWhatsApp?: boolean;
  whatsappIntent?: WhatsAppIntent;
  whatsappLabel?: string;
  className?: string;
  align?: "left" | "center";
  trackPrimaryAs?: "digital_checkup_click";
};

export function CtaGroup({
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  showWhatsApp = false,
  whatsappIntent = "general",
  whatsappLabel,
  className,
  align = "left",
  trackPrimaryAs,
}: CtaGroupProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center",
        align === "center" && "sm:justify-center",
        className,
      )}
    >
      {trackPrimaryAs === "digital_checkup_click" ? (
        <TrackedLinkButton
          href={primaryHref}
          variant="primary"
          event={analyticsEvents.digitalCheckupClick}
          params={{ source: "cta_group" }}
        >
          {primaryLabel}
        </TrackedLinkButton>
      ) : (
        <Button href={primaryHref} variant="primary">
          {primaryLabel}
        </Button>
      )}

      {secondaryHref && secondaryLabel ? (
        <Button href={secondaryHref} variant="secondary">
          {secondaryLabel}
        </Button>
      ) : null}

      {showWhatsApp ? (
        <WhatsAppButton intent={whatsappIntent} source="cta_group">
          {whatsappLabel ?? "WhatsApp"}
        </WhatsAppButton>
      ) : null}
    </div>
  );
}
