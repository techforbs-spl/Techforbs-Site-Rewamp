"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  resolveCanonicalPortfolioSlug,
  type PortfolioItem,
} from "@/data/siteData";
import { cx, type SectionBaseProps } from "@/components/types";
import { useNearViewport } from "@/hooks/useNearViewport";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import { handleImageFallback } from "@/lib/imageFallback";

export interface PortfolioSectionProps extends SectionBaseProps {
  /** Small uppercase eyebrow above the heading. */
  label?: string;
  /** Case-study projects shown in the Dual Half-Circle showcase. */
  items?: PortfolioItem[];
}

const HERO_SHOT_SLUGS = new Set([
  "allmax-nutrition",
  "adeeva-nutritionals",
  "kilongwan",
  "gima-academy",
  "bodhi-health",
  "finarkein",
  "structural-acrylic-systems",
  "digicio",
  "bridge-studio",
  "peddlers-30a",
]);

function getPortfolioHeroShots(item: PortfolioItem) {
  const slug = resolveCanonicalPortfolioSlug(item.id);
  if (HERO_SHOT_SLUGS.has(slug)) {
    return {
      desktop: `/images/portfolio/hero-shots/${slug}-desktop.webp`,
      mobile: `/images/portfolio/hero-shots/${slug}-mobile.webp`,
    };
  }
  return {
    desktop: item.image,
    mobile: item.image,
  };
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function normalizeModularIndex(idx: number, count: number) {
  if (count <= 0) return 0;
  return ((idx % count) + count) % count;
}

/**
 * Shortest signed ring distance from continuousIdx to index i across [0, count).
 */
function wrappedDelta(index: number, continuousIdx: number, count: number) {
  let delta = normalizeModularIndex(index - continuousIdx, count);
  if (delta > count / 2) delta -= count;
  return delta;
}

/**
 * Dual Half-Circle Auto-Marquee Portfolio Showcase:
 * - Left Half-Circle: Borderless Desktop Home Hero screenshots gliding continuously along an arc
 * - Center Stage: Active project headline, technology tags, Case Study CTA & clickable dot indicators
 * - Right Half-Circle: Borderless Mobile Home Hero screenshots rotating in mirrored lockstep
 * Runs smoothly on an independent card-only auto-marquee without pinning viewport scroll.
 */
export default function PortfolioSection(props: PortfolioSectionProps = {}) {
  const { cms, publishedPortfolioItems } = useSiteCms();
  const cmsPf = cms.home.portfolio;
  const hasExplicit = Boolean(props.label || props.items);

  const id = props.id ?? "portfolio-section";
  const className = props.className;
  const label = props.label ?? cmsPf.label ?? "Portfolio";
  const items = (props.items ?? publishedPortfolioItems).filter(
    (i) => i.visible !== false
  );

  const sectionRef = useRef<HTMLElement>(null);
  const nearViewport = useNearViewport(sectionRef, "800px 0px");
  const circlePathRef = useRef<SVGPathElement>(null);
  const touchStartX = useRef<number | null>(null);

  const leftCardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rightCardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const continuousIdxRef = useRef(0);
  const tweenTargetRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);
  const pauseUntilRef = useRef(0);
  const isInViewRef = useRef(false);

  const count = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  // Apply continuous circular half-arc transforms across all desktop (left) & mobile (right) screenshots
  const layoutWheels = useCallback(
    (continuousIdx: number) => {
      const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
      const isDesktop = vw >= 992;
      if (!isDesktop || count === 0) return;

      const angleStep = 0.54;
      const radiusX = vw >= 1400 ? 310 : 240;
      const radiusY = vw >= 1400 ? 325 : 275;

      for (let i = 0; i < count; i++) {
        const delta = wrappedDelta(i, continuousIdx, count);
        const theta = delta * angleStep;
        const absTheta = Math.abs(theta);

        const inArc = absTheta <= Math.PI * 0.56;
        const cosT = Math.cos(clamp(theta, -Math.PI * 0.5, Math.PI * 0.5));
        const sinT = Math.sin(clamp(theta, -Math.PI * 0.5, Math.PI * 0.5));

        const absDelta = Math.abs(delta);
        const scale = clamp(1.04 - absDelta * 0.16, 0.58, 1.04);
        const opacity =
          absDelta <= 0.45
            ? 1
            : inArc
              ? clamp(1 - Math.pow((absDelta - 0.45) / 1.9, 1.35), 0, 1)
              : 0;
        const zIndex = Math.max(1, 30 - Math.round(absDelta * 8));

        const leftEl = leftCardRefs.current[i];
        if (leftEl) {
          const lx = (cosT - 1) * radiusX;
          const ly = sinT * radiusY;
          const lRot = delta * 11.5;
          leftEl.style.transform = `translate3d(${lx.toFixed(1)}px, calc(-50% + ${ly.toFixed(1)}px), 0) rotate(${lRot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          leftEl.style.opacity = opacity.toFixed(3);
          leftEl.style.zIndex = String(zIndex);
          leftEl.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
          leftEl.setAttribute("data-active", absDelta < 0.45 ? "true" : "false");
        }

        const rightEl = rightCardRefs.current[i];
        if (rightEl) {
          const rx = -(cosT - 1) * radiusX;
          const ry = sinT * radiusY;
          const rRot = -delta * 11.5;
          rightEl.style.transform = `translate3d(${rx.toFixed(1)}px, calc(-50% + ${ry.toFixed(1)}px), 0) rotate(${rRot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          rightEl.style.opacity = opacity.toFixed(3);
          rightEl.style.zIndex = String(zIndex);
          rightEl.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
          rightEl.setAttribute("data-active", absDelta < 0.45 ? "true" : "false");
        }
      }
    },
    [count]
  );

  // Smooth jump via dot indicator, mobile swipe, or clicking any preview card on either wheel
  const jumpToProject = useCallback(
    (targetIdx: number) => {
      if (count <= 0) return;
      const normalized = normalizeModularIndex(targetIdx, count);
      pauseUntilRef.current = performance.now() + 2600;

      if (typeof window !== "undefined" && window.innerWidth >= 992) {
        const delta = wrappedDelta(normalized, continuousIdxRef.current, count);
        tweenTargetRef.current = continuousIdxRef.current + delta;
      } else {
        continuousIdxRef.current = normalized;
        tweenTargetRef.current = null;
        activeIndexRef.current = normalized;
        setActiveIndex(normalized);
      }
    },
    [count]
  );

  // Cyan circle outline entrance animation (triggers once when scrolling into view)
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

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const ctx = gsap.context(() => {
        const path = circlePathRef.current;
        if (path) {
          const length = path.getTotalLength ? path.getTotalLength() : 800;
          if (prefersReducedMotion) {
            gsap.set(path, { strokeDashoffset: 0 });
          } else {
            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
            ScrollTrigger.create({
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
              onEnter: () => {
                gsap.to(path, {
                  strokeDashoffset: 0,
                  duration: 1.0,
                  ease: "expo.out",
                });
              },
            });
          }
        }
      }, sectionRef);

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, [nearViewport]);

  // Independent continuous card-only auto-marquee loop (Desktop smooth orbit + Mobile cadence)
  useEffect(() => {
    if (typeof window === "undefined" || count <= 1) {
      layoutWheels(0);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    layoutWheels(continuousIdxRef.current);

    let rafId = 0;
    let lastTime = performance.now();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = Boolean(entry?.isIntersecting);
        if (isInViewRef.current) {
          lastTime = performance.now();
        }
      },
      { rootMargin: "160px 0px", threshold: 0.02 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const handleVisibility = () => {
      lastTime = performance.now();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const handleResize = () => layoutWheels(continuousIdxRef.current);
    window.addEventListener("resize", handleResize);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.06);
      lastTime = now;

      if (!prefersReducedMotion && !document.hidden && isInViewRef.current) {
        if (tweenTargetRef.current !== null) {
          const diff = tweenTargetRef.current - continuousIdxRef.current;
          if (Math.abs(diff) < 0.008) {
            continuousIdxRef.current = normalizeModularIndex(
              tweenTargetRef.current,
              count
            );
            tweenTargetRef.current = null;
          } else {
            continuousIdxRef.current += diff * Math.min(1, dt * 8.5);
          }
        } else if (!isPausedRef.current && now >= pauseUntilRef.current) {
          const isDesktop = window.innerWidth >= 992;
          // Smoothly orbit cards continuously (~0.34 projects/sec on desktop; crisp step every ~3s on mobile)
          const speed = isDesktop ? 0.34 : 0.31;
          continuousIdxRef.current = normalizeModularIndex(
            continuousIdxRef.current + dt * speed,
            count
          );
        }

        layoutWheels(continuousIdxRef.current);
        const nextIdx = normalizeModularIndex(
          Math.round(continuousIdxRef.current),
          count
        );
        if (nextIdx !== activeIndexRef.current) {
          activeIndexRef.current = nextIdx;
          setActiveIndex(nextIdx);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
    };
  }, [count, layoutWheels]);

  if (!hasExplicit && (!cmsPf.visible || items.length === 0)) {
    return null;
  }

  if (!activeItem) return null;

  const activeCaseHref = `/portfolio/${resolveCanonicalPortfolioSlug(activeItem.id)}`;
  const activeShots = getPortfolioHeroShots(activeItem);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    isPausedRef.current = true;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    isPausedRef.current = false;
    pauseUntilRef.current = performance.now() + 3400;
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta < -42) {
      jumpToProject(activeIndex + 1);
    } else if (delta > 42) {
      jumpToProject(activeIndex - 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      itemScope
      itemType="https://schema.org/CollectionPage"
      className={cx("section--portfolio portfolio-dual-arc-section section-gray", className)}
    >
      <div className="portfolio-arc-pin">
        {/* Top Centered Heading */}
        <div className="portfolio-arc-header">
          <div className="container">
            <div className="heading_combined is-portfolio-centered">
              <div className="heading_label">
                <div className="body-smaller text-uppercase section-label">{label}</div>
              </div>
              <div className="portfolio__heading-title is-homepage">
                <h2 className="title_regular">
                  {cmsPf.headingPrefix || "From designs to"}{" "}
                  <span className="portfolio-circle-wrap relative inline-block text-[#00e5ff] px-2 py-0.5 whitespace-nowrap">
                    {cmsPf.headingHighlight || "pixel perfect"}
                    <span
                      data-wf--title-circle--variant="base"
                      className="title-circle service-hero_circle"
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "calc(100% + 2rem)",
                        height: "calc(100% + 1.4rem)",
                        pointerEvents: "none",
                        zIndex: 1,
                        opacity: 1,
                        display: "block",
                      }}
                    >
                      <svg
                        width="100%"
                        height="100%"
                        viewBox="0 0 453 89"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                        style={{ width: "100%", height: "100%" }}
                      >
                        <path
                          ref={circlePathRef}
                          d="M316.771 87C405.472 79.7966 451 58.571 451 43.7797C451 20.7054 350.488 2 226.5 2C102.512 2 2.00001 20.7054 2.00001 43.7797C2.00001 66.8539 102.512 85.5593 226.5 85.5593C268.367 85.5593 324.621 81.9576 362.299 71.8729"
                          stroke="#00e5ff"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </span>{" "}
                  {cmsPf.headingSuffix || "web solutions"}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Dual Half-Circle Auto-Marquee Theater */}
        <div
          className="portfolio-arc-stage"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
        >
          {/* LEFT HALF-CIRCLE: Clean Borderless Desktop Home Hero Screenshots */}
          <div className="portfolio-wheel portfolio-wheel--left" aria-label="Desktop project showcases">
            {items.map((item, idx) => {
              const shots = getPortfolioHeroShots(item);
              return (
                <button
                  key={`desktop-${item.id}`}
                  ref={(el) => {
                    leftCardRefs.current[idx] = el;
                  }}
                  type="button"
                  className="portfolio-arc-card portfolio-arc-card--desktop"
                  onClick={() => jumpToProject(idx)}
                  aria-label={`View ${item.brand} desktop home hero`}
                >
                  <div
                    className="portfolio-device-screen portfolio-device-screen--desktop"
                    style={{ backgroundColor: item.bgColor }}
                  >
                    <img
                      src={shots.desktop}
                      alt={`${item.title} desktop home hero`}
                      title={item.title}
                      width={560}
                      height={350}
                      loading="lazy"
                      decoding="async"
                      onError={(e) =>
                        handleImageFallback(
                          e,
                          item.image || "/images/portfolio/techforbs-home-hero.jpg"
                        )
                      }
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* CENTER STAGE: Clean Focused Headline, Tags, Case Study CTA & Dots */}
          <div className="portfolio-arc-center" aria-live="polite">
            <div className="portfolio-center-card" key={activeItem.id}>
              <h3 className="portfolio-center-title" itemProp="headline">
                {activeItem.title}
              </h3>

              <div className="portfolio-center-tags">
                {activeItem.tags.map((tag) => (
                  <span key={tag} className="portfolio-center-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="portfolio-center-actions">
                <Link href={activeCaseHref} className="portfolio-center-case-link">
                  View Case Study
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="portfolio-center-controls">
              <div className="portfolio-step-dots" role="tablist" aria-label="Projects">
                {items.map((item, idx) => (
                  <button
                    key={`dot-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={item.brand}
                    className={cx("portfolio-step-dot", idx === activeIndex && "is-active")}
                    onClick={() => jumpToProject(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT HALF-CIRCLE: Clean Borderless Mobile Home Hero Screenshots */}
          <div className="portfolio-wheel portfolio-wheel--right" aria-label="Mobile project showcases">
            {items.map((item, idx) => {
              const shots = getPortfolioHeroShots(item);
              return (
                <button
                  key={`mobile-${item.id}`}
                  ref={(el) => {
                    rightCardRefs.current[idx] = el;
                  }}
                  type="button"
                  className="portfolio-arc-card portfolio-arc-card--mobile"
                  onClick={() => jumpToProject(idx)}
                  aria-label={`View ${item.brand} mobile home hero`}
                >
                  <div
                    className="portfolio-device-screen portfolio-device-screen--mobile"
                    style={{ backgroundColor: item.bgColor }}
                  >
                    <img
                      src={shots.mobile}
                      alt={`${item.title} mobile home hero`}
                      title={item.title}
                      width={288}
                      height={512}
                      loading="lazy"
                      decoding="async"
                      onError={(e) =>
                        handleImageFallback(
                          e,
                          item.image || "/images/portfolio/techforbs-home-hero.jpg"
                        )
                      }
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tablet & Mobile Interactive Auto-Marquee & Touch Stage */}
        <div
          className="portfolio-mobile-stage"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="portfolio-mobile-devices" key={`mob-devices-${activeItem.id}`}>
            <Link
              href={activeCaseHref}
              className="portfolio-arc-card portfolio-arc-card--desktop is-static"
              aria-label={`Explore ${activeItem.brand} desktop case study`}
            >
              <div
                className="portfolio-device-screen portfolio-device-screen--desktop"
                style={{ backgroundColor: activeItem.bgColor }}
              >
                <img
                  src={activeShots.desktop}
                  alt={`${activeItem.title} desktop home hero`}
                  title={activeItem.title}
                  width={560}
                  height={350}
                  loading="lazy"
                  decoding="async"
                  onError={(e) =>
                    handleImageFallback(
                      e,
                      activeItem.image || "/images/portfolio/techforbs-home-hero.jpg"
                    )
                  }
                />
              </div>
            </Link>

            <Link
              href={activeCaseHref}
              className="portfolio-arc-card portfolio-arc-card--mobile is-static"
              aria-label={`Explore ${activeItem.brand} mobile case study`}
            >
              <div
                className="portfolio-device-screen portfolio-device-screen--mobile"
                style={{ backgroundColor: activeItem.bgColor }}
              >
                <img
                  src={activeShots.mobile}
                  alt={`${activeItem.title} mobile home hero`}
                  title={activeItem.title}
                  width={288}
                  height={512}
                  loading="lazy"
                  decoding="async"
                  onError={(e) =>
                    handleImageFallback(
                      e,
                      activeItem.image || "/images/portfolio/techforbs-home-hero.jpg"
                    )
                  }
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
