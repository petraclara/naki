"use client";

import { useEffect, useRef } from "react";
import {
  analyticsEvents,
  trackEvent,
  type AnalyticsEvent,
  type EventParams,
} from "@/lib/analytics";

type TrackViewProps = {
  event: AnalyticsEvent;
  params?: EventParams;
};

/**
 * Fires a one-time analytics event when a page/section mounts.
 */
export function TrackView({ event, params }: TrackViewProps) {
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    trackEvent(event, params);
  }, [event, params]);

  return null;
}

export function ServiceViewTracker({ serviceId }: { serviceId?: string }) {
  return (
    <TrackView
      event={analyticsEvents.serviceView}
      params={{ service_id: serviceId || "all" }}
    />
  );
}

export function PortfolioViewTracker({
  projectSlug,
}: {
  projectSlug?: string;
}) {
  return (
    <TrackView
      event={analyticsEvents.portfolioView}
      params={{ project_slug: projectSlug || "listing" }}
    />
  );
}
