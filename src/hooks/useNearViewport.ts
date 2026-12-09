"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Observes when a section nears the viewport so below-the-fold animations
 * and third-party carousels hydrate on demand rather than on initial boot.
 */
export function useNearViewport(
  ref: RefObject<Element | null>,
  rootMargin = "500px 0px"
): boolean {
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (near || typeof window === "undefined") return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [near, ref, rootMargin]);

  return near;
}
