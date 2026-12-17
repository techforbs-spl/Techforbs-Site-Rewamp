"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { resolveTestimonialAvatar, type StackedTestimonial } from "@/data/siteData";
import { useNearViewport } from "@/hooks/useNearViewport";
import { cx, type SectionBaseProps } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";

export interface TestimonialsSectionProps extends SectionBaseProps {
  /** Small uppercase eyebrow above the heading. */
  label?: string;
  /** Section heading. */
  title?: string;
  /** Testimonial cards. Defaults to the six verified TechForbs clients. */
  testimonials?: StackedTestimonial[];
  /** Optional lowercase keywords excluded from matching testimonials (e.g. ["shopify"] on WP/WooCommerce pages). */
  excludeKeywords?: string[];
}

/**
 * Precision Fidelity Pass #17: 100vh Single-Screen Circular Orbital Testimonials
 *
 * Visual & Motion Anatomy:
 * 1. Heading True Center: Absolute left-pinned badge + dead-centered editorial heading across viewport.
 * 2. 100vh Single-Screen Fit: Header + Orbital Stage + Pagination locked inside 100vh without vertical scroll.
 * 3. 3-Slot Circular Orbital Flow:
 *    - Center Active (Slot A): rotate(0deg), scale(1), full opacity & interaction
 *    - Left Upcoming (Slot B): rotate(-14deg), scale(0.76), lower-left peripheral slot
 *    - Right Completed (Slot C): rotate(14deg), scale(0.76), lower-right peripheral slot
 *    - Bottom-stacked bunch completely eliminated.
 * 4. Choreography: Cycles every 2.8s (or on click/arrow), moving Left -> Center -> Right in an infinite circular conveyor.
 */
export default function TestimonialsSection(props: TestimonialsSectionProps = {}) {
  const { cms } = useSiteCms();
  const cmsTesti = cms.home.testimonials;
  const hasExplicit = Boolean(props.label || props.title || props.testimonials);

  const id = props.id ?? "testimonials-section";
  const className = props.className;
  const label = props.label ?? cmsTesti.label;
  const title = props.title ?? cmsTesti.title;
  const normalizedExcludes = (props.excludeKeywords ?? []).map((kw) => kw.toLowerCase());
  const testimonials = (props.testimonials ?? cmsTesti.items).filter((t) => {
    if (t.visible === false) return false;
    if (normalizedExcludes.length === 0) return true;
    const haystack = `${t.name} ${t.company} ${t.pullQuote} ${t.fullQuote}`.toLowerCase();
    return !normalizedExcludes.some((kw) => haystack.includes(kw));
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const nearViewport = useNearViewport(sectionRef, "850px 0px");

  const [rawActiveIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [slideDir, setSlideDir] = useState<"next" | "prev" | null>(null);
  const gestureStartX = useRef<number | null>(null);
  const gestureStartY = useRef<number | null>(null);
  const lastGestureX = useRef<number | null>(null);
  const gestureAxisLocked = useRef<"x" | "y" | null>(null);
  const didSwipeRef = useRef(false);

  const total = testimonials.length;
  const activeIndex = total > 0 ? Math.min(rawActiveIndex, total - 1) : 0;

  const nextSlide = useCallback(() => {
    if (total <= 0) return;
    setSlideDir("next");
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total <= 0) return;
    setSlideDir("prev");
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = (index: number) => {
    setSlideDir(index >= activeIndex ? "next" : "prev");
    setActiveIndex(index);
  };

  // Auto-advance every 2.8s continuously once near viewport (pauses while hovered or swiping)
  useEffect(() => {
    if (!nearViewport || isHovered || isDragging || total <= 1) return;
    const interval = setInterval(() => {
      setSlideDir("next");
      setActiveIndex((prev) => (prev + 1) % total);
    }, 2800);
    return () => clearInterval(interval);
  }, [nearViewport, isHovered, isDragging, total, activeIndex]);

  // Entrance animation loaded lazily once section approaches viewport
  useEffect(() => {
    if (!nearViewport || !sectionRef.current) return;
    let cancelled = false;
    let revertFn: (() => void) | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".testimonials-heading",
          { y: 16 },
          {
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".testimonials-orbital-wrapper",
          { y: 20 },
          {
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }, sectionRef);

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, [nearViewport]);

  // Shared Horizontal Swipe / Drag Engine (Touch + Mouse/Pen)
  const beginGesture = (x: number, y: number) => {
    gestureStartX.current = x;
    gestureStartY.current = y;
    lastGestureX.current = x;
    gestureAxisLocked.current = null;
    didSwipeRef.current = false;
    setIsDragging(true);
  };

  const moveGesture = (x: number, y: number) => {
    if (gestureStartX.current === null || gestureStartY.current === null) return;
    lastGestureX.current = x;
    const dx = x - gestureStartX.current;
    const dy = y - gestureStartY.current;

    if (!gestureAxisLocked.current && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      gestureAxisLocked.current = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
    }

    if (gestureAxisLocked.current === "x") {
      if (Math.abs(dx) > 6) didSwipeRef.current = true;
      const clamped = Math.max(-135, Math.min(135, dx));
      setDragOffset(clamped);
    }
  };

  const endGesture = (finalX?: number) => {
    if (gestureStartX.current !== null) {
      const resolvedEnd =
        typeof finalX === "number"
          ? finalX
          : lastGestureX.current ?? gestureStartX.current;
      const dx = resolvedEnd - gestureStartX.current;

      if (gestureAxisLocked.current !== "y" && Math.abs(dx) >= 34) {
        didSwipeRef.current = true;
        if (dx < 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    }

    gestureStartX.current = null;
    gestureStartY.current = null;
    lastGestureX.current = null;
    gestureAxisLocked.current = null;
    setDragOffset(0);
    setIsDragging(false);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    beginGesture(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    moveGesture(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    endGesture(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    beginGesture(t.clientX, t.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    moveGesture(t.clientX, t.clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const t = e.changedTouches[0];
    endGesture(t ? t.clientX : undefined);
  };

  if (!hasExplicit && (!cmsTesti.visible || total === 0)) {
    return null;
  }

  const handleCardClick = (offset: number) => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    if (offset === 1) {
      nextSlide();
    } else if (offset === total - 1) {
      prevSlide();
    } else if (offset === 0) {
      nextSlide();
    }
  };

  return (
    <section ref={sectionRef} id={id} className={cx("section--testimonials", className)}>
      <div className="section__pattern testimonials__pattern w-embed" aria-hidden="true">
        <img
          src="/images/patterns/testimonials-pattern.svg"
          width={720}
          height={986}
          loading="lazy"
          decoding="async"
          alt="Testimonials section geometric pattern"
          title="Testimonials section geometric pattern"
          style={{ width: "45rem", height: "61.625rem", maxWidth: "none", display: "block" }}
        />
      </div>

      {/* ZONE 1: Section Heading (True Center Across Viewport) */}
      <div className="portfolio__heading testimonials-heading">
        <div className="container" style={{ position: "relative" }}>
          <div className="testimonials-heading__badge">
            <span className="body-smaller text-uppercase section-label">{label}</span>
          </div>
          <h2 className="title_regular testimonials-title-centered">{title}</h2>
        </div>
      </div>

      {/* ZONE 2: 3-Slot Circular Orbital Conveyor Stage */}
      <div className="testimonials-orbital-wrapper">
          {/* Left Arrow Button */}
          <button
            type="button"
            className="testimonials-deck-btn testimonials-deck-btn--prev"
            onClick={prevSlide}
            aria-label="Previous testimonial"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Orbital Stage */}
          <div
            ref={deckRef}
            className="testimonials-orbital-stage"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              if (isDragging) endGesture();
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => endGesture()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => endGesture()}
            role="region"
            aria-label="Client Testimonials Circular Orbit"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") nextSlide();
              if (e.key === "ArrowLeft") prevSlide();
            }}
          >
            {testimonials.map((t, idx) => {
              const offset = (idx - activeIndex + total) % total;

              let slotClass = "orbital-slot--hidden";
              let isAriaHidden = true;

              if (offset === 0) {
                // SLOT A: Center Active Card
                slotClass = "orbital-slot--center";
                isAriaHidden = false;
              } else if (offset === 1) {
                // SLOT B: Left Upcoming Card (tilted -14deg)
                slotClass = "orbital-slot--left";
                isAriaHidden = false;
              } else if (offset === total - 1) {
                // SLOT C: Right Completed Card (tilted +13deg, always visible for seamless closed circular orbit)
                slotClass = "orbital-slot--right";
                isAriaHidden = false;
              } else if (offset === 2) {
                // Pre-stage Queue Left
                slotClass = "orbital-slot--queue-left";
              } else if (offset === total - 2) {
                // Post-stage Queue Right
                slotClass = "orbital-slot--queue-right";
              }

              return (
                <article
                  key={t.id}
                  className={cx(
                    "testimonials-deck-card",
                    slotClass,
                    offset === 0 && slideDir === "next" && "is-slide-next",
                    offset === 0 && slideDir === "prev" && "is-slide-prev"
                  )}
                  style={
                    offset === 0 && isDragging && dragOffset !== 0
                      ? ({
                          "--testi-drag-x": `${dragOffset}px`,
                          transition: "none",
                        } as React.CSSProperties)
                      : undefined
                  }
                  aria-hidden={isAriaHidden}
                  onClick={() => handleCardClick(offset)}
                >
                  {/* ZONE A: Header Row */}
                  <div className="testimonials-deck-header">
                    <div className="testimonials-deck-author">
                      <img
                        src={resolveTestimonialAvatar(t.avatar, t.name)}
                        alt={t.name}
                        title={t.name}
                        width={56}
                        height={56}
                        className="testimonials-deck-avatar"
                        loading={nearViewport ? "eager" : "lazy"}
                        decoding="async"
                        fetchPriority="low"
                      />
                      <div className="testimonials-deck-author-meta">
                        <h3 className="testimonials-deck-name">{t.name}</h3>
                        <p className="testimonials-deck-company">{t.company}</p>
                      </div>
                    </div>

                    {/* Right Client Brand Logo (Pass #16) */}
                    <div className="testimonial-card__brand-logo-wrap">
                      <img
                        src={t.logo}
                        alt={t.company}
                        title={t.company}
                        width={140}
                        height={42}
                        className="testimonial-card__brand-logo"
                        loading={nearViewport ? "eager" : "lazy"}
                        decoding="async"
                        fetchPriority="low"
                      />
                    </div>
                  </div>

                  {/* Hairline Divider */}
                  <div className="testimonials-deck-divider" />

                  {/* ZONE B: Bottom Body Split */}
                  <div className="testimonials-deck-body">
                    {/* Left Column: Editorial Serif Pull-Quote */}
                    <blockquote className="testimonials-deck-pullquote">
                      {t.pullQuote}
                    </blockquote>

                    {/* Right Column: Full Detailed Quote */}
                    <p className="testimonials-deck-fullquote">
                      {t.fullQuote}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Arrow Button */}
          <button
            type="button"
            className="testimonials-deck-btn testimonials-deck-btn--next"
            onClick={nextSlide}
            aria-label="Next testimonial"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

      {/* ZONE 3: Bottom Pagination Pill / Dot Bar + Mobile Swipe Arrows */}
      <div
          className="testimonials-deck-controls"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button
            type="button"
            className="testimonials-mobile-arrow"
            onClick={prevSlide}
            aria-label="Previous testimonial"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div
            className="testimonials-deck-pagination"
            role="tablist"
            aria-label="Testimonial Navigation"
          >
            {testimonials.map((t, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1}: ${t.name}`}
                  className={cx("testimonials-deck-dot", isActive && "is-active")}
                  onClick={() => goToSlide(idx)}
                />
              );
            })}
          </div>

          <button
            type="button"
            className="testimonials-mobile-arrow"
            onClick={nextSlide}
            aria-label="Next testimonial"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
    </section>
  );
}

