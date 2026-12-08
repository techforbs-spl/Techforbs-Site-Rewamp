"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import gsap from "gsap";
import {
  PORTFOLIO_SHOWCASE_DATA,
  type PortfolioShowcaseCategory,
  type PortfolioShowcaseItem,
} from "@/data/siteData";
import { buildResponsiveImageProps } from "@/lib/cloudinaryUrl";
import { useIsClient } from "@/hooks/useIsClient";
import { cx } from "@/components/types";
import Navbar from "@/components/navigation/Navbar";
import CtaBanner from "@/components/cta/CtaBanner";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

type FilterValue = "all" | PortfolioShowcaseCategory;
type ViewMode = "carousel" | "grid";

const CATEGORY_LABELS: ReadonlyArray<{
  value: PortfolioShowcaseCategory;
  label: string;
}> = [
  { value: "ecommerce", label: "E-Commerce" },
  { value: "healthcare", label: "HealthTech" },
  { value: "enterprise", label: "Fintech & SaaS" },
  { value: "experience", label: "Architecture & Mobility" },
];

function ShowcaseCard({
  item,
  index,
  isActive,
  onSelect,
}: {
  item: PortfolioShowcaseItem;
  index: number;
  isActive: boolean;
  onSelect: () => void;
}) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);
  const imgFailed = failedImageUrl === item.image;
  const logoFailed = failedLogoUrl === item.logoSrc;
  const mainImgProps = buildResponsiveImageProps(item.image, {
    widths: [480, 768, 960, 1280],
    defaultWidth: 960,
    sizes: "(max-width: 767px) 92vw, (max-width: 1199px) 48vw, 580px",
  });
  const logoImgProps = buildResponsiveImageProps(item.logoSrc, {
    widths: [240, 480],
    defaultWidth: 320,
    sizes: "180px",
  });

  return (
    <article
      id={`tf-pf-card-${item.id}`}
      className={cx("tf-pf-card", isActive && "is-active")}
      onClick={onSelect}
    >
      <div className="tf-pf-card__media" style={{ backgroundColor: item.bgColor }}>
        {!imgFailed ? (
          <img
            src={mainImgProps.src}
            srcSet={mainImgProps.srcSet}
            sizes={mainImgProps.sizes}
            alt={item.title}
            width={1080}
            height={1080}
            loading={index < 3 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : undefined}
            decoding="async"
            onError={() => setFailedImageUrl(item.image)}
            className="tf-pf-card__img"
          />
        ) : (
          <div className="tf-pf-card__fallback" role="img" aria-label={item.title}>
            <span>{item.brand}</span>
          </div>
        )}

        <div className="tf-pf-card__overlay" />

        <div className="tf-pf-card__top-bar">
          <div className="tf-pf-card__logo-pill">
            {!logoFailed ? (
              <img
                src={logoImgProps.src}
                srcSet={logoImgProps.srcSet}
                sizes={logoImgProps.sizes}
                alt={item.logoAlt}
                loading={index < 3 ? "eager" : "lazy"}
                decoding="async"
                onError={() => setFailedLogoUrl(item.logoSrc)}
                className={cx(
                  "tf-pf-card__logo-img",
                  item.logoMode === "original" && "is-original"
                )}
              />
            ) : (
              <span className="tf-pf-card__logo-fallback">{item.brand}</span>
            )}
          </div>
          <span className="tf-pf-card__index-badge">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="tf-pf-card__body">
        <div className="tf-pf-card__meta">
          <span className="tf-pf-card__industry">{item.industry}</span>
          <span className="tf-pf-card__dot" aria-hidden="true" />
          <span className="tf-pf-card__deliverable">{item.deliverable}</span>
        </div>

        <h3 className="tf-pf-card__title">{item.title}</h3>
        <p className="tf-pf-card__desc">{item.description}</p>

        <div className="tf-pf-card__tags" aria-label={`${item.brand} capabilities`}>
          {item.tags.map((tag) => (
            <span key={tag} className="cms-tag tf-pf-card__tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export interface PortfolioPageViewProps {
  items?: PortfolioShowcaseItem[];
}

/**
 * Unlisted `/portfolio` page view featuring an interactive brand logo selector
 * synchronized with a flagship project card carousel and filterable showcase grid.
 */
export default function PortfolioPageView({
  items: initialItems = PORTFOLIO_SHOWCASE_DATA,
}: PortfolioPageViewProps = {}) {
  const mounted = useIsClient();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ovalPathRef = useRef<SVGPathElement | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  const [items, setItems] = useState<PortfolioShowcaseItem[]>(initialItems);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("carousel");
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [failedSelectorLogos, setFailedSelectorLogos] = useState<Record<string, string>>({});

  const filterOptions = useMemo(
    () => [
      { value: "all" as const, label: "All Brands", count: items.length },
      ...CATEGORY_LABELS.map((cat) => ({
        value: cat.value,
        label: cat.label,
        count: items.filter((entry) => entry.category === cat.value).length,
      })),
    ],
    [items]
  );

  const filteredItems = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => item.category === filter);
  }, [filter, items]);

  const activeItem = filteredItems[activeSlideIndex] ?? filteredItems[0];

  useEffect(() => {
    const remotePortfolioUrl = (process.env.NEXT_PUBLIC_PORTFOLIO_API_URL ?? "").trim();
    if (!remotePortfolioUrl) return;

    let cancelled = false;
    fetch(remotePortfolioUrl, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; items?: PortfolioShowcaseItem[] } | null) => {
        if (!cancelled && data?.ok && Array.isArray(data.items) && data.items.length > 0) {
          setItems(data.items);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        if (ovalPathRef.current) gsap.set(ovalPathRef.current, { strokeDashoffset: 0 });
        return;
      }

      gsap.fromTo(
        ".tf-pf-hero-reveal",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: "power2.out" }
      );

      if (ovalPathRef.current) {
        const path = ovalPathRef.current;
        const length = path.getTotalLength ? path.getTotalLength() : 800;
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.25,
          delay: 0.2,
          ease: "power2.out",
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleFilterChange = (nextFilter: FilterValue) => {
    setFilter(nextFilter);
    setActiveSlideIndex(0);
    window.requestAnimationFrame(() => {
      swiperRef.current?.slideTo(0, 450);
    });
  };

  const handleBrandSelect = (itemId: string) => {
    const idxInFiltered = filteredItems.findIndex((entry) => entry.id === itemId);
    if (idxInFiltered !== -1) {
      setActiveSlideIndex(idxInFiltered);
      if (viewMode === "carousel") {
        swiperRef.current?.slideTo(idxInFiltered, 650);
      } else {
        document
          .getElementById(`tf-pf-card-${itemId}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    const globalIdx = items.findIndex((entry) => entry.id === itemId);
    if (globalIdx !== -1) {
      setFilter("all");
      setActiveSlideIndex(globalIdx);
      window.requestAnimationFrame(() => {
        if (viewMode === "carousel") {
          swiperRef.current?.slideTo(globalIdx, 650);
        } else {
          document
            .getElementById(`tf-pf-card-${itemId}`)
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    }
  };

  return (
    <SmoothScroll>
      <div ref={rootRef} className="tf-portfolio-page">
        <Navbar />

        <main>
          {/* 01. Editorial Hero */}
          <section className="tf-pf-hero">
            <div className="tf-pf-hero__glow" aria-hidden="true" />
            <div className="container tf-pf-container">
              <div className="tf-pf-hero__inner">
                <div className="tf-pf-hero-reveal tf-pf-eyebrow-pill">
                  <span className="tf-pf-eyebrow-dot" aria-hidden="true" />
                  <span>CURATED WORK • {items.length} GLOBAL BRANDS</span>
                </div>

                <h1 className="tf-pf-hero-reveal tf-pf-hero__title">
                  Digital work crafted for{" "}
                  <span className="portfolio-circle-wrap tf-pf-hero__circled">
                    flagship
                    <span className="title-circle tf-pf-hero__oval" aria-hidden="true">
                      <svg
                        width="100%"
                        height="100%"
                        viewBox="0 0 453 89"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                      >
                        <path
                          ref={ovalPathRef}
                          d="M316.771 87C405.472 79.7966 451 58.571 451 43.7797C451 20.7054 350.488 2 226.5 2C102.512 2 2.00001 20.7054 2.00001 43.7797C2.00001 66.8539 102.512 85.5593 226.5 85.5593C268.367 85.5593 324.621 81.9576 362.299 71.8729"
                          stroke="#00e5ff"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </span>{" "}
                  brands worldwide
                </h1>

                <p className="tf-pf-hero-reveal tf-pf-hero__subtitle">
                  Explore how TechForbs engineers high-converting Shopify Plus storefronts, clinical
                  commerce experiences, open-finance ecosystems, and bespoke web applications across
                  ten global partners.
                </p>

                <div className="tf-pf-hero-reveal tf-pf-stats-strip">
                  <div className="tf-pf-stat">
                    <span className="tf-pf-stat__num">{items.length}</span>
                    <span className="tf-pf-stat__label">Featured Brand Partners</span>
                  </div>
                  <div className="tf-pf-stat">
                    <span className="tf-pf-stat__num">5+</span>
                    <span className="tf-pf-stat__label">Global Delivery Markets</span>
                  </div>
                  <div className="tf-pf-stat">
                    <span className="tf-pf-stat__num">360°</span>
                    <span className="tf-pf-stat__label">Strategy, UI/UX &amp; Engineering</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 02. Interactive 10-Brand Logo Strip + Synchronized Card Carousel */}
          <section className="tf-pf-showcase" aria-label="10-Brand Portfolio Showcase">
            <div className="container tf-pf-container">
              <div className="tf-pf-section-head">
                <div>
                  <div className="section-label text-uppercase">
                    ALL {items.length} BRAND PARTNERS
                  </div>
                  <h2 className="tf-pf-section-title">Select a brand to inspect the showcase</h2>
                </div>

                <div className="tf-pf-view-controls">
                  <div className="tf-pf-view-toggle" role="group" aria-label="Layout view mode">
                    <button
                      type="button"
                      className={cx("tf-pf-toggle-btn", viewMode === "carousel" && "is-active")}
                      onClick={() => setViewMode("carousel")}
                    >
                      Carousel
                    </button>
                    <button
                      type="button"
                      className={cx("tf-pf-toggle-btn", viewMode === "grid" && "is-active")}
                      onClick={() => setViewMode("grid")}
                    >
                      Grid ({items.length})
                    </button>
                  </div>
                </div>
              </div>

              {/* Brand Logo Cards Selector Grid */}
              <div
                className="tf-pf-logos-grid"
                role="tablist"
                aria-label="Brand partners selector"
              >
                {items.map((item, globalIdx) => {
                  const isSelected = activeItem?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={`Jump to ${item.brand}`}
                      className={cx("tf-pf-logo-card", isSelected && "is-active")}
                      onClick={() => handleBrandSelect(item.id)}
                    >
                      <span className="tf-pf-logo-card__num">
                        {String(globalIdx + 1).padStart(2, "0")}
                      </span>
                      <div className="tf-pf-logo-card__img-wrap">
                        {failedSelectorLogos[item.id] !== item.logoSrc ? (
                          (() => {
                            const thumbProps = buildResponsiveImageProps(item.logoSrc, {
                              widths: [200, 400],
                              defaultWidth: 280,
                              sizes: "140px",
                            });
                            return (
                              <img
                                src={thumbProps.src}
                                srcSet={thumbProps.srcSet}
                                sizes={thumbProps.sizes}
                                alt={item.logoAlt}
                                loading={globalIdx < 5 ? "eager" : "lazy"}
                                decoding="async"
                                onError={() =>
                                  setFailedSelectorLogos((prev) => ({
                                    ...prev,
                                    [item.id]: item.logoSrc,
                                  }))
                                }
                                className={cx(
                                  "tf-pf-logo-card__img",
                                  item.logoMode === "original" && "is-original"
                                )}
                              />
                            );
                          })()
                        ) : (
                          <span className="tf-pf-card__logo-fallback">{item.brand}</span>
                        )}
                      </div>
                      <span className="tf-pf-logo-card__industry">{item.industry}</span>
                    </button>
                  );
                })}
              </div>

              {/* Filter Chips & Carousel Transport Controls */}
              <div className="tf-pf-toolbar">
                <div className="tf-pf-filters" role="group" aria-label="Filter by industry">
                  {filterOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={cx("tf-pf-filter-chip", filter === opt.value && "is-active")}
                      onClick={() => handleFilterChange(opt.value)}
                    >
                      <span>{opt.label}</span>
                      <span className="tf-pf-filter-count">{opt.count}</span>
                    </button>
                  ))}
                </div>

                {viewMode === "carousel" && (
                  <div className="tf-pf-transport">
                    <span className="tf-pf-counter" aria-live="polite">
                      <strong>{String(activeSlideIndex + 1).padStart(2, "0")}</strong> /{" "}
                      {String(filteredItems.length).padStart(2, "0")}
                    </span>
                    <div className="tf-pf-arrows">
                      <button
                        type="button"
                        aria-label="Previous brand showcase"
                        className="button button_slider is-prev tf-pf-arrow-btn"
                        onClick={() => swiperRef.current?.slidePrev()}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M19 12H5M5 12L12 19M5 12L12 5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      <button
                        type="button"
                        aria-label="Next brand showcase"
                        className="button button_slider is-next tf-pf-arrow-btn"
                        onClick={() => swiperRef.current?.slideNext()}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M5 12H19M19 12L12 5M19 12L12 19"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Main Card Carousel or Full Card Grid */}
              {filteredItems.length === 0 ? (
                <div className="tf-pf-empty">
                  <p>No projects currently in this category.</p>
                  <button
                    type="button"
                    className="button"
                    onClick={() => handleFilterChange("all")}
                  >
                    Show All Brands
                  </button>
                </div>
              ) : viewMode === "carousel" ? (
                <div className="tf-pf-carousel-shell">
                  {mounted ? (
                    <Swiper
                      key={filter}
                      modules={[Navigation, Autoplay, Keyboard]}
                      onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                      }}
                      onSlideChange={(swiper) => {
                        setActiveSlideIndex(swiper.realIndex ?? swiper.activeIndex ?? 0);
                      }}
                      rewind={true}
                      speed={700}
                      grabCursor={true}
                      keyboard={{ enabled: true }}
                      autoplay={{
                        delay: 4200,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                      }}
                      slidesPerView={1.08}
                      spaceBetween={18}
                      breakpoints={{
                        640: { slidesPerView: 1.45, spaceBetween: 22 },
                        992: { slidesPerView: 2.05, spaceBetween: 26 },
                        1280: { slidesPerView: 2.35, spaceBetween: 28 },
                      }}
                      className="tf-pf-swiper"
                    >
                      {filteredItems.map((item, idx) => (
                        <SwiperSlide key={item.id} className="tf-pf-slide">
                          <ShowcaseCard
                            item={item}
                            index={items.findIndex((p) => p.id === item.id)}
                            isActive={idx === activeSlideIndex}
                            onSelect={() => {
                              setActiveSlideIndex(idx);
                              swiperRef.current?.slideTo(idx, 600);
                            }}
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  ) : (
                    <div className="tf-pf-grid">
                      {filteredItems.slice(0, 3).map((item, idx) => (
                        <ShowcaseCard
                          key={item.id}
                          item={item}
                          index={idx}
                          isActive={idx === 0}
                          onSelect={() => {}}
                        />
                      ))}
                    </div>
                  )}

                  {/* Interactive Carousel Progress Dots */}
                  <div className="tf-pf-dots" role="tablist" aria-label="Slide pagination">
                    {filteredItems.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeSlideIndex}
                        aria-label={`Show slide ${idx + 1}: ${item.brand}`}
                        className={cx("tf-pf-dot-pill", idx === activeSlideIndex && "is-active")}
                        onClick={() => {
                          setActiveSlideIndex(idx);
                          swiperRef.current?.slideTo(idx, 650);
                        }}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="tf-pf-grid">
                  {filteredItems.map((item, idx) => (
                    <ShowcaseCard
                      key={item.id}
                      item={item}
                      index={items.findIndex((p) => p.id === item.id)}
                      isActive={activeItem?.id === item.id}
                      onSelect={() => setActiveSlideIndex(idx)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 03. Shared Conversion Banner & Contact */}
          <div className="container tf-pf-cta-wrap">
            <CtaBanner
              titlePrefix="Ready to build your next"
              titleAccent="flagship"
              title="digital experience?"
              ctaLabel="Start a project"
              ctaHref="#contact-section"
            />
          </div>

          <ContactSection fieldIdPrefix="portfolio-contact" />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
