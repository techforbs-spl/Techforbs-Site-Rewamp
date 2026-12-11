"use client";

import React, { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import type { Swiper as SwiperType } from "swiper";
import { type PortfolioItem } from "@/data/siteData";
import { cx, type SectionBaseProps } from "@/components/types";
import { useNearViewport } from "@/hooks/useNearViewport";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import PortfolioCard from "./PortfolioCard";

const PortfolioSectionSlider = dynamic(() => import("./PortfolioSectionSlider"), {
  ssr: false,
});

export interface PortfolioSectionProps extends SectionBaseProps {
  /** Small uppercase eyebrow above the heading. */
  label?: string;
  /** Case-study slides. Defaults to the 10 home-page brands. */
  items?: PortfolioItem[];
}

/**
 * "Portfolio" — hand-drawn circle around the heading plus an autoplaying
 * Swiper of case-study cards loaded lazily once scrolled near the viewport.
 */
export default function PortfolioSection(props: PortfolioSectionProps = {}) {
  const { cms, publishedPortfolioItems } = useSiteCms();
  const cmsPf = cms.home.portfolio;
  const hasExplicit = Boolean(props.label || props.items);

  const id = props.id ?? "portfolio-section";
  const className = props.className;
  const label = props.label ?? cmsPf.label;
  const items = (props.items ?? publishedPortfolioItems).filter((i) => i.visible !== false);

  const swiperRef = useRef<SwiperType | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const circlePathRef = useRef<SVGPathElement>(null);
  const nearViewport = useNearViewport(sectionRef, "550px 0px");

  useEffect(() => {
    if (!nearViewport || typeof window === "undefined") return;
    let cancelled = false;
    let revertFn: (() => void) | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const ctx = gsap.context(() => {
        const path = circlePathRef.current;
        if (path) {
          const length = path.getTotalLength ? path.getTotalLength() : 800;
          if (prefersReducedMotion) {
            gsap.set(path, { strokeDashoffset: 0 });
          } else {
            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

            ScrollTrigger.create({
              trigger: sectionRef.current,
              start: "top 68%",
              once: true,
              onEnter: () => {
                gsap.to(path, {
                  strokeDashoffset: 0,
                  duration: 1.0,
                  ease: "expo.out",
                });
              },
            });
          }
        }

        const cards = sectionRef.current?.querySelectorAll(".case-item");
        if (cards && cards.length) {
          gsap.set(cards, { yPercent: 0, opacity: 1 });
        }
      }, sectionRef);

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, [nearViewport]);

  if (!hasExplicit && (!cmsPf.visible || items.length === 0)) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id={id}
      itemScope
      itemType="https://schema.org/CollectionPage"
      className={cx("section--portfolio is-main-page section-gray", className)}
    >
      <div className="wrapper-gray is-home-portfolio">
        {/* Top Heading Container with Title Circle Oval */}
        <div className="portfolio__top-container">
          <div className="portfolio__heading is-homepage">
            <div className="container">
              <div className="heading_combined">
                <div className="heading_label">
                  <div className="fade-up">
                    <div className="body-smaller text-uppercase section-label">{label}</div>
                  </div>
                </div>
                <div className="portfolio__heading-title is-homepage">
                  <h2 className="title_regular">
                    {cmsPf.headingPrefix}{" "}
                    <span className="portfolio-circle-wrap relative inline-block text-[#00e5ff] px-2 py-0.5 whitespace-nowrap">
                      {cmsPf.headingHighlight}
                      <span
                        data-wf--title-circle--variant="base"
                        className="title-circle service-hero_circle"
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "50%",
                          transform: "translate(-50%, -50%)",
                          width: "calc(100% + 2rem)",
                          height: "calc(100% + 1.4rem)",
                          pointerEvents: "none",
                          zIndex: 1,
                          opacity: 1,
                          display: "block",
                        }}
                      >
                        <svg
                          width="100%"
                          height="100%"
                          viewBox="0 0 453 89"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          preserveAspectRatio="none"
                          style={{ width: "100%", height: "100%" }}
                        >
                          <path
                            ref={circlePathRef}
                            d="M316.771 87C405.472 79.7966 451 58.571 451 43.7797C451 20.7054 350.488 2 226.5 2C102.512 2 2.00001 20.7054 2.00001 43.7797C2.00001 66.8539 102.512 85.5593 226.5 85.5593C268.367 85.5593 324.621 81.9576 362.299 71.8729"
                            stroke="#00e5ff"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </span>{" "}
                    {cmsPf.headingSuffix}
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Carousel - EXACT SEVEN BRANDS IN UNIFORM DIMENSIONS (Change 06 & Change 10) */}
        <div className="portfolio__bottom-container v2">
          {nearViewport ? (
            <PortfolioSectionSlider
              items={items}
              onSwiperReady={(swiper) => {
                swiperRef.current = swiper;
                void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
                  ScrollTrigger.refresh();
                });
              }}
            />
          ) : (
            <div className="portfolio-slider v2 tf-preview-grid-3">
              {items.slice(0, 3).map((item) => (
                <PortfolioCard key={item.id} item={item} href={`/portfolio/${item.id}`} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
