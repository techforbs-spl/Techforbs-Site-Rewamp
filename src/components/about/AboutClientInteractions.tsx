"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP Hero entrance, SVG oval stroke draw, counter animation, and ScrollTrigger
 * staggered reveals for `/about`, matching Service & Hire pages cadence.
 */
export default function AboutClientInteractions() {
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

    const root = document.querySelector<HTMLElement>(".tf-about-page");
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
                stagger: opts.stagger ?? 0.1,
                delay: opts.delay ?? 0,
                ease: "power2.out",
                clearProps: "transform",
              });
            },
          });
        });
      };

      // 1. Classic Web-Dev Hero Entrance & Oval Draw
      const heroCopyEls = root.querySelectorAll<HTMLElement>(
        ".tf-about-classic-title, .tf-about-classic-desc, .tf-about-classic-btn"
      );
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

      const heroBg = root.querySelector<HTMLElement>(".tf-about-classic-hero .service-hero-bg");
      if (heroBg) {
        gsap.fromTo(
          heroBg,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.0, ease: "power2.out", delay: 0.25 }
        );
      }

      const heroOval = root.querySelector<SVGPathElement>(".tf-about-hero-oval path");
      if (heroOval && heroOval.getTotalLength) {
        const len = heroOval.getTotalLength();
        gsap.set(heroOval, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(heroOval, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "expo.out",
          delay: 0.45,
        });
      }

      // 2. Who We Are / Philosophy Circled Oval Draw
      const philOval = root.querySelector<SVGPathElement>(
        ".tf-about-philosophy .tf-hero-circle-svg path"
      );
      if (philOval && philOval.getTotalLength) {
        const len = philOval.getTotalLength();
        gsap.set(philOval, { strokeDasharray: len, strokeDashoffset: len });
        ScrollTrigger.create({
          trigger: ".tf-about-philosophy",
          start: "top 82%",
          once: true,
          onEnter: () => {
            gsap.to(philOval, { strokeDashoffset: 0, duration: 1.15, ease: "expo.out" });
          },
        });
      }

      // 3. Stagger Reveals Across Sections
      revealStagger(
        ".tf-about-philosophy-grid, .tf-hire-center-head, .tf-about-services-left, .tf-about-culture-left",
        ".section-label, .tech-section-title, p",
        { y: 26, opacity: 0 },
        { duration: 0.8, stagger: 0.09 }
      );

      revealStagger(
        ".tf-about-reasons-grid",
        ".benefits_item",
        { y: 34, scale: 0.98, opacity: 0 },
        { duration: 0.82, stagger: 0.11 }
      );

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

      revealStagger(
        ".tf-about-services-right",
        ".tf-about-service-card",
        { y: 30, scale: 0.98, opacity: 0 },
        { duration: 0.8, stagger: 0.1 }
      );

      revealStagger(
        ".tf-about-culture-right",
        ".tf-about-director-card, .tf-about-values-grid",
        { y: 28, opacity: 0 },
        { duration: 0.8, stagger: 0.12 }
      );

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
