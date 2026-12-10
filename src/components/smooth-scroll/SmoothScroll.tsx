"use client";

import React, { useEffect } from "react";
import type Lenis from "lenis";

type LenisInstance = Lenis;

async function scrollElementIntoView(
  el: HTMLElement,
  lenis?: LenisInstance | null,
  immediate = false
) {
  const stage = document.getElementById("solutions-portfolio-stage");
  if (stage && el !== stage && stage.contains(el) && el.id !== "solutions-section") {
    try {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const pinSt = ScrollTrigger.getById("solutions-pin");
      if (pinSt) {
        const offsetInsideStage =
          el.getBoundingClientRect().top - stage.getBoundingClientRect().top;
        const targetY = pinSt.end + offsetInsideStage - 70;
        if (lenis) {
          lenis.scrollTo(targetY, { immediate });
        } else {
          window.scrollTo({ top: targetY, behavior: immediate ? "auto" : "smooth" });
        }
        return;
      }
    } catch {
      // Fallback cleanly to standard smooth scroll
    }
  }
  if (lenis) {
    lenis.scrollTo(el, { offset: -70, immediate });
  } else {
    el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}

export function unlockOpeningScroll() {
  if (typeof window === "undefined") return;
  const win = window as unknown as { __tfUnlockOpeningScroll?: () => void };
  win.__tfUnlockOpeningScroll?.();
}

/** Smoothly scroll to an in-page section or return to "/" without appending a #hash to the URL. */
export function navigateToSection(
  e: React.MouseEvent<HTMLAnchorElement>,
  hashHref: string,
  routerPush: (path: string) => void,
  afterAction?: () => void
) {
  unlockOpeningScroll();
  afterAction?.();
  const normalizedHash = hashHref.startsWith("/#") ? hashHref.slice(1) : hashHref;
  if (!normalizedHash.startsWith("#")) return;
  e.preventDefault();
  const targetId = normalizedHash.slice(1);
  const el = document.getElementById(targetId);
  if (el) {
    const lenis = (window as unknown as { lenis?: LenisInstance }).lenis ?? null;
    void scrollElementIntoView(el, lenis);
  } else {
    window.sessionStorage.setItem("scrollTarget", targetId);
    routerPush("/");
  }
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 992;
    let lenis: LenisInstance | null = null;
    let reqId: number | null = null;
    let startTimer: number | null = null;
    let disposed = false;

    const startLenis = async () => {
      if (prefersReducedMotion || !isFinePointer || lenis || disposed) return;
      const [{ default: Lenis }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || lenis) return;

      const instance = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });
      lenis = instance;

      (window as unknown as { lenis: LenisInstance }).lenis = instance;

      instance.on("scroll", () => {
        ScrollTrigger.update();
      });

      function raf(time: number) {
        if (disposed) return;
        instance.raf(time);
        reqId = requestAnimationFrame(raf);
      }
      reqId = requestAnimationFrame(raf);
    };

    const onWheel = () => {
      if (document.documentElement.classList.contains("tf-opening-lock")) return;
      window.removeEventListener("wheel", onWheel);
      void startLenis();
    };
    if (!prefersReducedMotion && isFinePointer) {
      window.addEventListener("wheel", onWheel, { passive: true });
      startTimer = window.setTimeout(() => {
        window.removeEventListener("wheel", onWheel);
        void startLenis();
      }, 4500);
    }

    const scrollToElement = (el: Element, immediate = false) => {
      unlockOpeningScroll();
      void scrollElementIntoView(el as HTMLElement, lenis, immediate || prefersReducedMotion);
    };

    // Support query param for programmatic QA scroll testing
    const searchParams = new URLSearchParams(window.location.search);
    const scrollY = searchParams.get("scrollY");
    if (scrollY) {
      const targetY = parseInt(scrollY, 10);
      setTimeout(() => {
        if (lenis) {
          lenis.scrollTo(targetY, { immediate: true });
        } else {
          window.scrollTo({ top: targetY, behavior: "auto" });
        }
      }, 150);
    }

    // Handle cross-page section scroll without leaving a #hash in the URL bar
    const pendingTarget = window.sessionStorage.getItem("scrollTarget");
    if (pendingTarget) {
      window.sessionStorage.removeItem("scrollTarget");
      setTimeout(() => {
        const el = document.getElementById(pendingTarget);
        if (el) scrollToElement(el);
      }, 250);
    } else if (window.location.hash && window.location.hash.length > 1) {
      const hashTarget = window.location.hash.slice(1);
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      setTimeout(() => {
        const el = document.getElementById(hashTarget);
        if (el) scrollToElement(el);
      }, 200);
    }

    // Capture-phase anchor click handler for smooth scrolling without mutating URL hash
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;

      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;

      const pathPart = href.slice(0, hashIndex);
      const hashPart = href.slice(hashIndex);
      if (hashPart.length <= 1) return;

      if (pathPart === "" || pathPart === window.location.pathname) {
        const el = document.querySelector(hashPart);
        if (el) {
          e.preventDefault();
          e.stopPropagation();
          scrollToElement(el);
        }
      }
    };

    document.addEventListener("click", handleAnchorClick, true);

    return () => {
      disposed = true;
      if (startTimer !== null) window.clearTimeout(startTimer);
      window.removeEventListener("wheel", onWheel);
      if (reqId !== null) cancelAnimationFrame(reqId);
      document.removeEventListener("click", handleAnchorClick, true);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}

