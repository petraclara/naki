"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { analyticsEvents, trackEvent } from "@/lib/analytics";

/**
 * Sends page_view on App Router navigations when GA is configured.
 */
export function AnalyticsRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const query = searchParams?.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;

    trackEvent(analyticsEvents.pageView, {
      page_path: pagePath,
    });

    if (typeof window.gtag === "function") {
      const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
      if (measurementId) {
        window.gtag("config", measurementId, {
          page_path: pagePath,
        });
      }
    }
  }, [pathname, searchParams]);

  return null;
}
