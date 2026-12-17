"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { CustomerCard } from "@/data/siteData";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

interface CustomersSliderProps {
  cards: CustomerCard[];
  onSwiperReady: (swiper: SwiperType) => void;
}

/** Lazily mounted Swiper carousel for the "Our Customers" section. */
export default function CustomersSlider({
  cards,
  onSwiperReady,
}: CustomersSliderProps) {
  const displayCards = cards.length < 14 ? [...cards, ...cards] : cards;

  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      onBeforeInit={onSwiperReady}
      onSwiper={onSwiperReady}
      loop={true}
      autoplay={{
        delay: 1500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      speed={750}
      resistanceRatio={0}
      spaceBetween={16}
      slidesPerView={1.1}
      breakpoints={{
        300: { centeredSlides: true, slidesPerView: 1.1, spaceBetween: 16 },
        768: { centeredSlides: true, slidesPerView: 2.2, spaceBetween: 16 },
        992: { slidesPerView: 3.53, spaceBetween: 24 },
        1600: { slidesPerView: 4.35, spaceBetween: 32 },
      }}
      className="customers-swiper w-dyn-list"
      wrapperClass="swiper-wrapper customers-swiper w-dyn-items"
    >
      {displayCards.map((card, idx) => (
        <SwiperSlide key={`${card.id}-${idx}`} className="w-dyn-item">
          <div className="customers__item">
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
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
