"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { Swiper as SwiperType } from "swiper";
import type { SolutionCategory } from "@/data/siteData";
import { cx } from "@/components/types";
import { useNearViewport } from "@/hooks/useNearViewport";

const SolutionsMobileSwiper = dynamic(() => import("./SolutionsMobileSwiper"), {
  ssr: false,
});

interface SolutionsMobileSliderProps {
  solutions: SolutionCategory[];
}

function StaticSolutionCard({ item }: { item: SolutionCategory }) {
  return (
    <div className="solutions__tabs-pane-content tf-sol-mobile-card">
      <div className="solutions__tabs-head">
        <h3 className="heading-style-h3-24">{item.name}</h3>
        <div className="cms-tag is-bigger">{item.tag}</div>
        {item.description && (
          <p className="text-color-gray-40">{item.description}</p>
        )}
      </div>

      <ul
        role="list"
        className={`solutions__tabs-list ${
          item.id === "digital-marketing"
            ? "is-digital-marketing-list"
            : item.isDetailed
            ? "is-detailed-list"
            : ""
        }`}
      >
        {item.items.map((sub) => (
          <li
            key={sub.title}
            className={`solutions__tabs-item ${
              item.id === "digital-marketing"
                ? "is-digital-marketing-item"
                : item.isDetailed
                ? "is-detailed-item"
                : ""
            }`}
          >
            <div className={item.isDetailed ? "font-semibold text-white" : ""}>
              {sub.title}
            </div>
            {sub.desc && (
              <p className="text-xs text-gray-300 mt-1 leading-relaxed opacity-90">
                {sub.desc}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Single-line auto-swiping carousel for the "What We Do" section on mobile/tablet (<= 991px).
 * Renders a lightweight SSR preview card initially and loads Swiper only when nearing viewport on mobile.
 */
export default function SolutionsMobileSlider({ solutions }: SolutionsMobileSliderProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [manualActive, setManualActive] = useState(false);
  const nearViewport = useNearViewport(wrapRef, "800px 0px");

  useEffect(() => {
    const check = () => setIsMobileViewport(window.innerWidth <= 991);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  if (solutions.length === 0) return null;

  const shouldMountSwiper = isMobileViewport && (nearViewport || manualActive);
  const previewItem = solutions[activeIdx] || solutions[0];

  return (
    <div ref={wrapRef} className="tf-sol-mobile-wrap" aria-label="Our solutions carousel">
      {shouldMountSwiper ? (
        <SolutionsMobileSwiper
          solutions={solutions}
          initialSlide={activeIdx}
          onSwiperReady={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={setActiveIdx}
        />
      ) : (
        <div className="tf-sol-mobile-swiper">
          <div className="tf-sol-mobile-slide">
            <StaticSolutionCard item={previewItem} />
          </div>
        </div>
      )}

      {/* Progress dots */}
      {solutions.length > 1 && (
        <div className="tf-sol-mobile-dots" aria-hidden="true">
          {solutions.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setManualActive(true);
                setActiveIdx(idx);
                swiperRef.current?.slideToLoop(idx);
              }}
              className={cx("tf-sol-mobile-dot", activeIdx === idx && "is-active")}
              aria-label={`View ${item.name}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
