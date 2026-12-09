"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Queues GA4 pageview hits immediately into `dataLayer` and defers fetching
 * `gtag.js` until the first user interaction (or post-TTI idle) so third-party
 * analytics never blocks initial rendering or Total Blocking Time.
 */
export default function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  useEffect(() => {
    if (!measurementId || typeof window === "undefined") return;

    window.dataLayer = window.dataLayer || [];
    const gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", measurementId);

    let loaded = false;
    const loadScript = () => {
      if (loaded) return;
      loaded = true;
      cleanupListeners();

      if (document.getElementById("tf-ga4-gtag")) return;
      const script = document.createElement("script");
      script.id = "tf-ga4-gtag";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      document.head.appendChild(script);
    };

    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "keydown",
      "touchstart",
      "scroll",
      "mousemove",
    ];
    const cleanupListeners = () => {
      events.forEach((ev) => window.removeEventListener(ev, loadScript));
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") loadScript();
    };

    events.forEach((ev) =>
      window.addEventListener(ev, loadScript, { once: true, passive: true })
    );
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Passive fallback after TTI quiet window settles so silent sessions still record.
    const fallbackTimer = window.setTimeout(loadScript, 13500);

    return () => {
      window.clearTimeout(fallbackTimer);
      cleanupListeners();
    };
  }, [measurementId]);

  return null;
}
