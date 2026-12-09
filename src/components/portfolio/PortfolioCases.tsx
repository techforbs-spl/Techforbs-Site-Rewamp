"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { Swiper as SwiperType } from "swiper";
import { type PortfolioItem } from "@/data/siteData";
import { useNearViewport } from "@/hooks/useNearViewport";
import { cx } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import PortfolioCard from "./PortfolioCard";

const PortfolioCasesSlider = dynamic(() => import("./PortfolioCasesSlider"), {
  ssr: false,
});

export interface PortfolioCasesProps {
  /** DOM id of the section. */
  id?: string;
  /** Extra class names appended to the section. */
  className?: string;
  /** Section heading. */
  title?: string;
  /** Case-study slides. Defaults to the full TechForbs portfolio. */
  items?: PortfolioItem[];
  /** Where each card and the "View all" button point. */
  portfolioHref?: string;
  /** Label of the button under the slider. `null` hides it. */
  viewAllLabel?: string | null;
}

/**
 * Services & technology page 2-grid client-success showcase ("Winning with us").
 * Renders static preview cards on initial load and hydrates Swiper cleanly when scrolled near.
 */
export default function PortfolioCases({
  id = "why-we",
  className,
  title = "Winning with us: our clients' success",
  items: explicitItems,
  portfolioHref = "/portfolio",
  viewAllLabel = "View all",
}: PortfolioCasesProps = {}) {
  const { publishedPortfolioItems } = useSiteCms();
  const items = (explicitItems ?? publishedPortfolioItems).filter((i) => i.visible !== false);
  const sectionRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const [manualEnable, setManualEnable] = useState(false);
  const nearViewport = useNearViewport(sectionRef, "550px 0px");
  const sliderActive = manualEnable || nearViewport;

  const handlePortfolioNavigate = () => {
    if (portfolioHref === "/" && typeof window !== "undefined") {
      window.sessionStorage.setItem("scrollTarget", "portfolio-section");
    }
  };

  return (
    <section ref={sectionRef} id={id} className={cx("tech-benefits", className)}>
      <h2 className="tech-section-title mb-60">
        {title === "Winning with us: our clients' success" ? (
          <>
            Winning with us:{" "}
            <span style={{ color: "#00e5ff" }}>our clients&apos; success</span>
          </>
        ) : (
          title
        )}
      </h2>

      <div className="cases-wrap is-services-page">
        {sliderActive ? (
          <PortfolioCasesSlider
            items={items}
            onSwiperReady={(swiper) => {
              swiperRef.current = swiper;
            }}
          />
        ) : (
          <div className="cases-slider tf-preview-grid-2">
            {items.slice(0, 2).map((item) => (
              <PortfolioCard key={item.id} item={item} href={`/portfolio/${item.id}`} />
            ))}
          </div>
        )}

        <div className="slider-buttons slider-buttons_portfolio">
          <button
            type="button"
            onClick={() => {
              setManualEnable(true);
              swiperRef.current?.slidePrev();
            }}
            className="button button_slider swis-portfolio-prev"
            aria-label="Previous case study"
          >
            <div className="button-slider-arrow w-embed">
              <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
                <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
          </button>
          <button
            type="button"
            onClick={() => {
              setManualEnable(true);
              swiperRef.current?.slideNext();
            }}
            className="button button_slider swis-portfolio-next"
            aria-label="Next case study"
          >
            <div className="button-slider-arrow w-embed">
              <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
                <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      {viewAllLabel && (
        <div className="fade-up-alt">
          <div className="tech-benefits-buttons">
            <Link href={portfolioHref} onClick={handlePortfolioNavigate} className="button">
              {viewAllLabel}
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
