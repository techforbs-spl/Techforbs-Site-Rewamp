"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { resolveCanonicalPortfolioSlug, type PortfolioItem } from "@/data/siteData";
import PortfolioCard from "./PortfolioCard";

import "swiper/css";
import "swiper/css/navigation";

interface PortfolioSectionSliderProps {
  items: PortfolioItem[];
  onSwiperReady: (swiper: SwiperType) => void;
}

/** Lazily mounted portfolio Swiper carousel (used on responsive tablet/mobile viewports). */
export default function PortfolioSectionSlider({
  items,
  onSwiperReady,
}: PortfolioSectionSliderProps) {
  const registerGlobal = (swiper: SwiperType) => {
    onSwiperReady(swiper);
    if (typeof window !== "undefined") {
      (window as unknown as { __portfolioSwiper?: SwiperType }).__portfolioSwiper = swiper;
    }
  };

  return (
    <Swiper
      modules={[Autoplay, Navigation]}
      onBeforeInit={registerGlobal}
      onSwiper={registerGlobal}
      loop={true}
      speed={1000}
      centeredSlides={true}
      autoplay={{
        delay: 3200,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      }}
      spaceBetween={16}
      slidesPerView={1.25}
      breakpoints={{
        480: { slidesPerView: 1.45, spaceBetween: 16 },
        992: { slidesPerView: 3, spaceBetween: 36 },
      }}
      className="portfolio-slider v2 w-dyn-list"
      wrapperClass="swiper-wrapper w-dyn-items"
    >
      {items.map((item) => (
        <SwiperSlide key={item.id} className="w-dyn-item">
          <PortfolioCard
            item={item}
            href={`/portfolio/${resolveCanonicalPortfolioSlug(item.id)}`}
            eager
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
