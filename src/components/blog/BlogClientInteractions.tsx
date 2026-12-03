"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Hero oval SVG draw & scroll-triggered blog card reveal for `/blog` and `/blog/[slug]`.
 */
export default function BlogClientInteractions() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const circlePath = document.querySelector<SVGPathElement>(".tf-blog-page .tf-hero-circle-svg path");
      if (circlePath && circlePath.getTotalLength) {
        const len = circlePath.getTotalLength();
        gsap.set(circlePath, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(circlePath, {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: "expo.out",
          delay: 0.35,
        });
      }

      const cardsContainer = document.querySelector<HTMLElement>(".tf-blog-page .news__list");
      if (cardsContainer) {
        const items = cardsContainer.querySelectorAll<HTMLElement>(".news__item");
        if (items.length) {
          gsap.set(items, { y: 28, opacity: 0 });
          ScrollTrigger.create({
            trigger: cardsContainer,
            start: "top 88%",
            end: "max",
            once: true,
            onEnter: () => {
              gsap.to(items, {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.09,
                ease: "power2.out",
                clearProps: "transform",
              });
            },
          });
        }
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
