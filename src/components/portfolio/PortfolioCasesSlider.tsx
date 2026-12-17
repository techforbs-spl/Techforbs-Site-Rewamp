"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { PortfolioItem } from "@/data/siteData";
import PortfolioCard from "./PortfolioCard";

import "swiper/css";
import "swiper/css/navigation";

interface PortfolioCasesSliderProps {
  items: PortfolioItem[];
  onSwiperReady: (swiper: SwiperType) => void;
}

/** Lazily mounted Swiper 2-grid carousel for inner/technology portfolio showcases. */
export default function PortfolioCasesSlider({
  items,
  onSwiperReady,
}: PortfolioCasesSliderProps) {
  return (
    <Swiper
      modules={[Navigation]}
      onBeforeInit={onSwiperReady}
      onSwiper={onSwiperReady}
      loop={false}
      speed={700}
      spaceBetween={20}
      slidesPerView={1.15}
      breakpoints={{
        480: { slidesPerView: 1.25, spaceBetween: 16 },
        768: { slidesPerView: 2, spaceBetween: 20 },
        992: { slidesPerView: 2, spaceBetween: 24 },
        1280: { slidesPerView: 2, spaceBetween: 28 },
      }}
      className="cases-slider w-dyn-list"
      wrapperClass="swiper-wrapper w-dyn-items"
    >
      {items.map((item) => (
        <SwiperSlide key={item.id} className="w-dyn-item">
          <PortfolioCard item={item} href={`/portfolio/${item.id}`} eager />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
