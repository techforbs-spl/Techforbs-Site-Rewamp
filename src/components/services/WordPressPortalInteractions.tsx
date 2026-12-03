"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll-reveal and hero choreography for `/services/wordpress-services`,
 * modeled after CHE IT's `customer-portal-development` reveal cadence.
 */
export default function WordPressPortalInteractions() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleHashClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    document.addEventListener("click", handleHashClick);

    if (prefersReducedMotion) {
      return () => document.removeEventListener("click", handleHashClick);
    }

    const root = document.querySelector<HTMLElement>(".tf-wp-portal-page");
    if (!root) return;

    const ctx = gsap.context(() => {
      // Helper: staggered reveal that fires reliably once an element enters viewport
      const staggerReveal = (
        containerSelector: string,
        itemSelector: string,
        fromVars: gsap.TweenVars,
        opts: { duration?: number; stagger?: number; delay?: number } = {}
      ) => {
        const container = root.querySelector<HTMLElement>(containerSelector);
        if (!container) return;
        const items = container.querySelectorAll<HTMLElement>(itemSelector);
        if (!items.length) return;

        gsap.set(items, fromVars);
        ScrollTrigger.create({
          trigger: container,
          start: "top 88%",
          end: "max",
          once: true,
          onEnter: () => {
            gsap.to(items, {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              duration: opts.duration ?? 0.8,
              stagger: opts.stagger ?? 0.1,
              delay: opts.delay ?? 0,
              ease: "power2.out",
              clearProps: "transform",
            });
          },
        });
      };

      // 1. Hero Entrance, Circled Phrase Stroke & Node Stage Reveal
      const heroTitle = root.querySelector<HTMLElement>(".service-hero-title");
      const heroSub = root.querySelector<HTMLElement>(".service-hero__content-text");
      const heroActions = root.querySelector<HTMLElement>(".services-hero .tf-hero-btn-wrap");
      const heroLogo = root.querySelector<HTMLElement>(".service_logo");
      const heroIntroEls = [heroLogo, heroTitle, heroSub, heroActions].filter(
        Boolean
      ) as HTMLElement[];

      if (heroIntroEls.length) {
        gsap.fromTo(
          heroIntroEls,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.1,
            clearProps: "transform",
          }
        );
      }

      const heroWindow = root.querySelector<HTMLElement>(".tf-hero-window");
      const heroNodes = root.querySelectorAll<HTMLElement>(".tf-hero-stage-node");
      if (heroWindow) {
        gsap.fromTo(
          heroWindow,
          { y: 24, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            delay: 0.2,
            clearProps: "transform",
          }
        );
      }
      if (heroNodes.length) {
        gsap.fromTo(
          heroNodes,
          { scale: 0.85, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: "power2.out",
            delay: 0.35,
            clearProps: "transform",
          }
        );
      }

      const heroCirclePath = root.querySelector<SVGPathElement>(".tf-hero-circle-svg path");
      if (heroCirclePath && heroCirclePath.getTotalLength) {
        const len = heroCirclePath.getTotalLength();
        gsap.set(heroCirclePath, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(heroCirclePath, {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: "expo.out",
          delay: 0.45,
        });
      }

      // 2. Section Headings (line-slide-up + label cadence matching reference)
      root
        .querySelectorAll<HTMLElement>(
          ".heading_combined, .tf-portal-split-4 > div:first-child, .solutions__left, .tf-portal-checksplit-left"
        )
        .forEach((head) => {
          const parts = head.querySelectorAll<HTMLElement>(
            ".heading_label, .tf-portal-kicker-label, .tech-section-title, .tf-portal-sub"
          );
          if (!parts.length) return;
          gsap.set(parts, { y: 28, opacity: 0 });
          ScrollTrigger.create({
            trigger: head,
            start: "top 86%",
            end: "max",
            once: true,
            onEnter: () => {
              gsap.to(parts, {
                y: 0,
                opacity: 1,
                duration: 0.85,
                stagger: 0.1,
                ease: "power2.out",
                clearProps: "transform",
              });
            },
          });
        });

      // 3. Background Circuit SVG Line Draws
      root.querySelectorAll<SVGPathElement>(".tf-portal-bg-decor path").forEach((bgCircuitPath) => {
        if (!bgCircuitPath.getTotalLength) return;
        const len = bgCircuitPath.getTotalLength();
        const sectionTrigger = bgCircuitPath.closest("section") ?? bgCircuitPath;
        gsap.set(bgCircuitPath, { strokeDasharray: len, strokeDashoffset: len });
        ScrollTrigger.create({
          trigger: sectionTrigger,
          start: "top 82%",
          end: "max",
          once: true,
          onEnter: () => {
            gsap.to(bgCircuitPath, {
              strokeDashoffset: 0,
              duration: 1.8,
              ease: "power2.out",
            });
          },
        });
      });

      const staggerAllContainers = (
        containerSelector: string,
        itemSelector: string,
        fromVars: gsap.TweenVars,
        opts: { duration?: number; stagger?: number; delay?: number } = {}
      ) => {
        root.querySelectorAll<HTMLElement>(containerSelector).forEach((container) => {
          const items = container.querySelectorAll<HTMLElement>(itemSelector);
          if (!items.length) return;
          gsap.set(items, fromVars);
          ScrollTrigger.create({
            trigger: container,
            start: "top 88%",
            end: "max",
            once: true,
            onEnter: () => {
              gsap.to(items, {
                x: 0,
                y: 0,
                scale: 1,
                opacity: 1,
                duration: opts.duration ?? 0.8,
                stagger: opts.stagger ?? 0.1,
                delay: opts.delay ?? 0,
                ease: "power2.out",
                clearProps: "transform",
              });
            },
          });
        });
      };

      // 4. 2x2 Benefits Grid (.benefits_item)
      staggerAllContainers(
        ".grid-2col.gap-24",
        ".benefits_item",
        { y: 34, scale: 0.98, opacity: 0 },
        { duration: 0.8, stagger: 0.1 }
      );

      // 5. Alternating Striped Spec Table (.step-portal)
      staggerAllContainers(
        ".step-portal",
        ".step-portal_item",
        { y: 22, opacity: 0 },
        { duration: 0.65, stagger: 0.08 }
      );

      // 6. Modular Functionality 2x2 Grid (.functionality_item)
      staggerAllContainers(
        ".grid-2col.gap-40",
        ".functionality_item",
        { y: 30, opacity: 0 },
        { duration: 0.75, stagger: 0.11 }
      );

      // 7. Split Mini Cards (.tf-portal-mini-card)
      staggerAllContainers(
        ".tf-portal-mini-grid",
        ".tf-portal-mini-card",
        { y: 30, scale: 0.98, opacity: 0 },
        { duration: 0.75, stagger: 0.1 }
      );

      // 8. Comparison Tables & Rows (.tf-portal-table-wrap)
      root.querySelectorAll<HTMLElement>(".tf-portal-table-wrap").forEach((tableWrap) => {
        const rows = tableWrap.querySelectorAll<HTMLElement>("tbody tr");
        gsap.set(tableWrap, { y: 24, opacity: 0 });
        gsap.set(rows, { y: 14, opacity: 0 });
        ScrollTrigger.create({
          trigger: tableWrap,
          start: "top 86%",
          end: "max",
          once: true,
          onEnter: () => {
            gsap.to(tableWrap, {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
              clearProps: "transform",
            });
            gsap.to(rows, {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.07,
              delay: 0.15,
              ease: "power2.out",
              clearProps: "transform",
            });
          },
        });
      });

      // 9. Sticky Split Solutions (.service-item)
      staggerAllContainers(
        ".solutions__right",
        ".service-item",
        { y: 26, opacity: 0 },
        { duration: 0.75, stagger: 0.11 }
      );

      // 10. Formation 7: 3-Column Tracks (.tf-portal-track-card)
      staggerAllContainers(
        ".tf-portal-tracks-grid",
        ".tf-portal-track-card",
        { y: 28, scale: 0.98, opacity: 0 },
        { duration: 0.75, stagger: 0.1 }
      );

      // 11. Formation 8: Asymmetric Check-List Split (.tf-portal-checksplit-item)
      staggerAllContainers(
        ".tf-portal-checksplit-list",
        ".tf-portal-checksplit-item",
        { y: 24, opacity: 0 },
        { duration: 0.7, stagger: 0.1 }
      );

      // 12. Formation 9: Horizontal Ledger (.tf-portal-ledger-row)
      staggerAllContainers(
        ".tf-portal-ledger",
        ".tf-portal-ledger-row",
        { y: 20, opacity: 0 },
        { duration: 0.6, stagger: 0.08 }
      );

      // 10. Bottom Shared CTA Banner
      const ctaBanner = root.querySelector<HTMLElement>(".tf-portal-cta-wrap .cta-banner");
      if (ctaBanner) {
        gsap.set(ctaBanner, { y: 32, opacity: 0 });
        ScrollTrigger.create({
          trigger: ctaBanner,
          start: "top 88%",
          end: "max",
          once: true,
          onEnter: () => {
            gsap.to(ctaBanner, {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power2.out",
              clearProps: "transform",
            });
          },
        });
      }
    }, root);

    const t1 = requestAnimationFrame(() => ScrollTrigger.refresh());
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      cancelAnimationFrame(t1);
      clearTimeout(t2);
      document.removeEventListener("click", handleHashClick);
      ctx.revert();
    };
  }, []);

  return null;
}
