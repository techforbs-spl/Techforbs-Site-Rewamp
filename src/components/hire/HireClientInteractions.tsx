"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Hero entrance + full ScrollTrigger stagger reveals for all 5 Hire Developer
 * / Designer pages, matching our Service Portal animation cadence.
 */
export default function HireClientInteractions() {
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

    const root = document.querySelector<HTMLElement>(".tf-hire-page");
    if (!root) {
      return () => document.removeEventListener("click", handleHashClick);
    }

    const ctx = gsap.context(() => {
      const revealStagger = (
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
            start: "top 86%",
            end: "max",
            once: true,
            onEnter: () => {
              gsap.to(items, {
                x: 0,
                y: 0,
                scale: 1,
                opacity: 1,
                duration: opts.duration ?? 0.8,
                stagger: opts.stagger ?? 0.09,
                delay: opts.delay ?? 0,
                ease: "power2.out",
                clearProps: "transform",
              });
            },
          });
        });
      };

      // 1. Hero Entrance (title, description, CTA, lower-right 3D monument & scroll pill)
      const heroTitle = root.querySelector<HTMLElement>(".tf-hire-hero-title");
      const heroDesc = root.querySelector<HTMLElement>(".tf-hire-hero-desc");
      const heroActions = root.querySelector<HTMLElement>(".tf-hire-hero-actions");
      const heroCopyEls = [heroTitle, heroDesc, heroActions].filter(Boolean) as HTMLElement[];

      if (heroCopyEls.length) {
        gsap.fromTo(
          heroCopyEls,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.11,
            ease: "power3.out",
            delay: 0.12,
            clearProps: "transform",
          }
        );
      }

      const heroMonument = root.querySelector<HTMLElement>(".tf-hire-hero-monument");
      if (heroMonument) {
        gsap.fromTo(
          heroMonument,
          { y: 40, scale: 0.9, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            delay: 0.25,
          }
        );
        gsap.to(heroMonument, {
          y: -10,
          duration: 3.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: 1.35,
        });
      }

      const scrollPill = root.querySelector<HTMLElement>(".tf-hire-scroll-pill");
      if (scrollPill) {
        gsap.fromTo(
          scrollPill,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0.55, ease: "power2.out" }
        );
      }

      // 2. Clients & Section Center Headers
      revealStagger(
        ".tf-hire-clients-head, .tf-hire-center-head, .tf-hire-why-header",
        ".section-label, .tech-section-title, .tf-portal-sub",
        { y: 26, opacity: 0 },
        { duration: 0.8, stagger: 0.1 }
      );

      // 3. Overview Editorial Content + Checklist + Capabilities + Sticky Founder Card
      revealStagger(
        ".tf-hire-overview-main",
        ".section-label, .tech-section-title",
        { y: 26, opacity: 0 },
        { duration: 0.8, stagger: 0.1 }
      );

      revealStagger(
        ".tf-hire-prose",
        "p",
        { y: 22, opacity: 0 },
        { duration: 0.72, stagger: 0.09 }
      );

      const editorialCard = root.querySelector<HTMLElement>(".tf-hire-editorial-card");
      if (editorialCard) {
        gsap.set(editorialCard, { y: 28, opacity: 0 });
        ScrollTrigger.create({
          trigger: editorialCard,
          start: "top 86%",
          once: true,
          onEnter: () => {
            gsap.to(editorialCard, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out",
              clearProps: "transform",
            });
          },
        });
      }

      revealStagger(
        ".tf-hire-checklist",
        "li",
        { y: 16, opacity: 0 },
        { duration: 0.6, stagger: 0.07 }
      );

      revealStagger(
        ".tf-hire-capabilities-grid",
        ".tf-hire-cap-card",
        { y: 30, scale: 0.98, opacity: 0 },
        { duration: 0.78, stagger: 0.09 }
      );

      const asideCard = root.querySelector<HTMLElement>(".tech-aside .cta-bn__ceo");
      if (asideCard) {
        gsap.set(asideCard, { y: 28, opacity: 0 });
        ScrollTrigger.create({
          trigger: asideCard,
          start: "top 86%",
          once: true,
          onEnter: () => {
            gsap.to(asideCard, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out",
              clearProps: "transform",
            });
          },
        });
      }

      // 4. TechForbs In Numbers Cards & Animated Number Count-up
      revealStagger(
        ".tf-hire-stats-grid",
        ".tf-hire-stat-card",
        { y: 32, scale: 0.96, opacity: 0 },
        { duration: 0.8, stagger: 0.09 }
      );

      root.querySelectorAll<HTMLElement>(".tf-hire-stat-val").forEach((el) => {
        const raw = (el.textContent || "").trim();
        const m = raw.match(/^(\d+)(.*)$/);
        if (!m) return;
        const targetVal = parseInt(m[1], 10);
        const suffix = m[2] || "";
        const counter = { val: 0 };

        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.to(counter, {
              val: targetVal,
              duration: 1.35,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = `${Math.round(counter.val)}${suffix}`;
              },
            });
          },
        });
      });

      // 5. Why Choose TechForbs: Copy + 2x2 Pillar Cards
      revealStagger(
        ".tf-hire-why-copy",
        "p, .tf-hire-why-btn-wrap",
        { y: 24, opacity: 0 },
        { duration: 0.78, stagger: 0.11 }
      );

      revealStagger(
        ".tf-hire-pillars-grid",
        ".benefits_item",
        { y: 32, scale: 0.98, opacity: 0 },
        { duration: 0.8, stagger: 0.1 }
      );

      // 6. Hiring Models 3-Column Cards + Mid CTA
      revealStagger(
        ".tf-hire-models-grid",
        ".tf-hire-model-card",
        { y: 34, scale: 0.97, opacity: 0 },
        { duration: 0.82, stagger: 0.12 }
      );

      const midCta = root.querySelector<HTMLElement>(".tf-hire-mid-cta");
      if (midCta) {
        gsap.set(midCta, { y: 28, opacity: 0 });
        ScrollTrigger.create({
          trigger: midCta,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.to(midCta, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out",
              clearProps: "transform",
            });
          },
        });
      }

      // 7. Bottom CTA Banner & FAQ Accordion Rows
      const ctaBanner = root.querySelector<HTMLElement>(".tf-portal-cta-wrap .cta-banner");
      if (ctaBanner) {
        gsap.set(ctaBanner, { y: 32, opacity: 0 });
        ScrollTrigger.create({
          trigger: ctaBanner,
          start: "top 88%",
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

      revealStagger(
        ".tf-hire-faq-inner .faq",
        ".w-dyn-item",
        { y: 20, opacity: 0 },
        { duration: 0.65, stagger: 0.06 }
      );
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
