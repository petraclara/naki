"use client";

import { usePathname } from "next/navigation";
import { routes } from "@/config/site";
import { TrackedLinkButton } from "@/components/ui/TrackedLinkButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { analyticsEvents } from "@/lib/analytics";

/**
 * Subtle mobile conversion bar.
 * Hidden on checkup/contact pages so it does not compete with forms.
 */
export function MobileCtaBar() {
  const pathname = usePathname();
  const hidden =
    pathname.startsWith(routes.digitalCheckup) ||
    pathname.startsWith(routes.contact);

  if (hidden) return null;

  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 px-3 py-2.5 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-lg gap-2">
        <TrackedLinkButton
          href={routes.digitalCheckup}
          variant="primary"
          size="sm"
          fullWidth
          event={analyticsEvents.digitalCheckupClick}
          params={{ source: "mobile_cta_bar" }}
        >
          Free Checkup
        </TrackedLinkButton>
        <WhatsAppButton
          intent="general"
          size="sm"
          fullWidth
          source="mobile_cta_bar"
        >
          WhatsApp
        </WhatsAppButton>
      </div>
    </div>
  );
}
