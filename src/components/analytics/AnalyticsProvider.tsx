"use client";

import { Suspense } from "react";
import { GoogleAnalytics as GaLoader } from "@/components/analytics/GoogleAnalytics";

/**
 * Suspense boundary required because the GA route tracker reads search params.
 */
export function AnalyticsProvider() {
  return (
    <Suspense fallback={null}>
      <GaLoader />
    </Suspense>
  );
}
