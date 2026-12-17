"use client";

import React, { useRef, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { Swiper as SwiperType } from "swiper";
import { type CustomerCard } from "@/data/siteData";
import { useNearViewport } from "@/hooks/useNearViewport";
import { cx, type SectionBaseProps } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";

const CustomersSlider = dynamic(() => import("./CustomersSlider"), {
  ssr: false,
});

export interface CustomersSectionProps extends SectionBaseProps {
  /** Small uppercase eyebrow above the heading. */
  label?: string;
  /** Slides shown in the carousel. Defaults to the home-page customers. */
  cards?: CustomerCard[];
}

/**
 * "Our Customers" — heading with an animated strikethrough plus a Swiper
 * carousel of customer cards loaded dynamically when approaching the viewport.
 */
export default function CustomersSection(props: CustomersSectionProps = {}) {
  const { cms } = useSiteCms();
  const cmsCust = cms.home.customers;
  const hasExplicit = Boolean(props.label || props.cards);

  const id = props.id ?? "customers-section";
  const className = props.className;
  const label = props.label ?? cmsCust.label;
  const cards = (props.cards ?? cmsCust.cards).filter((c) => c.visible !== false);

  const swiperRef = useRef<SwiperType | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const strikethroughRef = useRef<HTMLDivElement>(null);
  const [manualEnable, setManualEnable] = useState(false);
  const nearViewport = useNearViewport(sectionRef, "850px 0px");
  const sliderActive = manualEnable || nearViewport;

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
        const line = strikethroughRef.current;
        if (!line) return;

        if (prefersReducedMotion) {
          gsap.set(line, { scaleX: 1, transformOrigin: "left center" });
          return;
        }

        gsap.set(line, { scaleX: 0, transformOrigin: "left center" });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
          onEnter: () => {
            gsap.to(line, {
              scaleX: 1,
              duration: 0.85,
              ease: "power2.out",
            });
          },
        });
      }, sectionRef);

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, [nearViewport]);

  if (!hasExplicit && !cmsCust.visible) {
    return null;
  }

  return (
    <section ref={sectionRef} id={id} className={cx("section--customers", className)}>
      <div className="section__pattern customers__pattern w-embed" aria-hidden="true">
        <img
          src="/images/patterns/customers-pattern.svg"
          width={1103}
          height={986}
          loading="lazy"
          decoding="async"
          alt="Customers section geometric pattern"
          title="Customers section geometric pattern"
          style={{ width: "68.9375rem", height: "61.625rem", maxWidth: "none", display: "block" }}
        />
      </div>

      <div className="container customers-container">
        <div className="customers__container">
          <div className="customers__heading">
            <div className="heading_combined">
              <div className="heading_label fade-up-alt">
                <div className="body-smaller text-uppercase section-label">{label}</div>
              </div>
              <div className="customers__title title_regular">
                <div className="customers__title-row">
                  <div>{cmsCust.titleLine1}</div>
                  <div className="customers__title-strikethrough">
                    <div>{cmsCust.strikethroughWord}</div>
                    <div ref={strikethroughRef} className="customers__title-line"></div>
                  </div>
                  <div>
                    {cmsCust.titleLine2.replace(/\s*we$/i, "")}
                    <span className="mobile-words">&nbsp;we</span>
                  </div>
                  <div>
                    <span className="desktop-words">we </span>
                    {cmsCust.titleLine3}
                  </div>
                </div>
              </div>
            </div>

            {/* Reference Navigation Controls positioned directly at right of headline */}
            <div className="slider-buttons slider-buttons_customers">
              <button
                type="button"
                onClick={() => {
                  setManualEnable(true);
                  swiperRef.current?.slidePrev();
                }}
                className="button button_slider customers-slider-prev"
                aria-label="Previous customer slide"
              >
                <div className="button-slider-arrow w-embed">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M15 6L9 12L15 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setManualEnable(true);
                  swiperRef.current?.slideNext();
                }}
                className="button button_slider customers-slider-next"
                aria-label="Next customer slide"
              >
                <div className="button-slider-arrow w-embed">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 6L15 12L9 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </button>
            </div>
          </div>

          <div className="customers__slider" style={{ position: "relative" }}>
            {sliderActive ? (
              <CustomersSlider
                cards={cards}
                onSwiperReady={(swiper) => {
                  swiperRef.current = swiper;
                }}
              />
            ) : (
              <div className="customers-swiper tf-preview-grid-3" style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }}>
                {cards.map((card) => (
                  <div key={card.id} className="customers__item">
                    <img
                      className="customers__item-bg"
                      src={card.bgImage}
                      width={540}
                      height={460}
                      alt={`${card.brand} showcase background`}
                      title={`${card.brand} Showcase`}
                      loading="eager"
                      decoding="async"
                      fetchPriority="low"
                    />
                    <div className="customers__item-gradient"></div>
                    <div className="customers__item-logo-wrap">
                      <img
                        loading="eager"
                        decoding="async"
                        fetchPriority="low"
                        width={220}
                        height={48}
                        src={card.logo}
                        alt={card.brand}
                        title={card.brand}
                        className="customers__item-logo"
                      />
                    </div>
                    <p className="customers__item-desc">{card.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
