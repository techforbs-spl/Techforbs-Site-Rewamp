"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Tracks client-side App Router navigation pageviews via the global GA4 `gtag`
 * initialized in `RootLayout` SSR HTML.
 */
export default function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!measurementId || typeof window === "undefined") return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (typeof window.gtag === "function") {
      window.gtag("config", measurementId, { page_path: pathname });
    } else {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(["config", measurementId, { page_path: pathname }]);
    }
  }, [measurementId, pathname]);

  return null;
}
