"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { SolutionCategory } from "@/data/siteData";
import { cx } from "@/components/types";

import "swiper/css";
import "swiper/css/autoplay";

interface SolutionsMobileSliderProps {
  solutions: SolutionCategory[];
}

/**
 * Single-line auto-swiping carousel for the "What We Do" section on mobile/tablet (<= 991px).
 */
export default function SolutionsMobileSlider({ solutions }: SolutionsMobileSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  if (solutions.length === 0) return null;

  return (
    <div className="tf-sol-mobile-wrap" aria-label="Our solutions carousel">
      {/* Compact single-row pill strip showing active solution */}
      <div className="tf-sol-mobile-pills" role="tablist" aria-label="Solution categories">
        {solutions.map((item, idx) => {
          const isActive = activeIdx === idx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveIdx(idx);
                swiperRef.current?.slideToLoop(idx);
              }}
              className={cx("tf-sol-mobile-pill", isActive && "is-active")}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Auto-Swiping Horizontal Track (all 6 cards in one smooth swipeable line) */}
      <Swiper
        modules={[Autoplay]}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIdx(swiper.realIndex);
        }}
        loop={solutions.length > 1}
        speed={650}
        autoplay={
          solutions.length > 1
            ? {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        slidesPerView={1}
        centeredSlides={false}
        spaceBetween={12}
        breakpoints={{
          640: { slidesPerView: 1.25, spaceBetween: 16 },
          768: { slidesPerView: 1.6, spaceBetween: 18 },
        }}
        className="tf-sol-mobile-swiper"
      >
        {solutions.map((item) => (
          <SwiperSlide key={item.id} className="tf-sol-mobile-slide">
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
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Progress dots */}
      {solutions.length > 1 && (
        <div className="tf-sol-mobile-dots" aria-hidden="true">
          {solutions.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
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
