"use client";

import { Button } from "@/components/ui/Button";
import {
  trackEvent,
  type AnalyticsEvent,
} from "@/lib/analytics";

type TrackedLinkButtonProps = {
  href: string;
  children: React.ReactNode;
  event: AnalyticsEvent;
  params?: Record<string, string | number | boolean | undefined>;
  className?: string;
  variant?: "primary" | "secondary" | "accent" | "ghost" | "whatsapp";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

export function TrackedLinkButton({
  event,
  params,
  children,
  ...props
}: TrackedLinkButtonProps) {
  return (
    <Button
      {...props}
      onClick={() => {
        trackEvent(event, params);
      }}
    >
      {children}
    </Button>
  );
}
