"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { SolutionCategory } from "@/data/siteData";

import "swiper/css";
import "swiper/css/autoplay";

interface SolutionsMobileSwiperProps {
  solutions: SolutionCategory[];
  initialSlide?: number;
  onSwiperReady: (swiper: SwiperType) => void;
  onSlideChange: (idx: number) => void;
}

export function SolutionMobileCard({ item }: { item: SolutionCategory }) {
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

/** Lazily mounted Swiper carousel for mobile/tablet What We Do section. */
export default function SolutionsMobileSwiper({
  solutions,
  initialSlide = 0,
  onSwiperReady,
  onSlideChange,
}: SolutionsMobileSwiperProps) {
  return (
    <Swiper
      modules={[Autoplay]}
      initialSlide={initialSlide}
      onBeforeInit={onSwiperReady}
      onSwiper={onSwiperReady}
      onSlideChange={(swiper) => {
        onSlideChange(swiper.realIndex);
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
          <SolutionMobileCard item={item} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
