"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  resolveCanonicalPortfolioSlug,
  type PortfolioItem,
} from "@/data/siteData";
import { cx, type SectionBaseProps } from "@/components/types";
import { useNearViewport } from "@/hooks/useNearViewport";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import { handleImageFallback } from "@/lib/imageFallback";
import { useHomeSolutionsPortfolioStage } from "../solutions/HomeSolutionsPortfolioStage";
import PortfolioCard from "./PortfolioCard";

const PortfolioSectionSlider = dynamic(() => import("./PortfolioSectionSlider"), {
  ssr: false,
});

export interface PortfolioSectionProps extends SectionBaseProps {
  /** Small uppercase eyebrow above the heading. */
  label?: string;
  /** Case-study projects shown in the Portfolio showcase. */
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
 * Desktop: Left Content / Right Dual Parallel Half-Circle Showcase
 *  - Left Column: Project headline, tags, Case Study CTA & indicator dots
 *  - Middle-Right Arc: Borderless Mobile Home Hero screenshots on curved right-facing path
 *  - Far-Right Arc: Borderless Desktop Home Hero screenshots on parallel right-facing path
 *  - Continuous card auto-marquee runs seamlessly even on hover + responds 1-by-1 to scroll pin
 * Mobile (<= 991px): Restores the classic horizontal card carousel (`PortfolioSectionSlider`).
 */
export default function PortfolioSection(props: PortfolioSectionProps = {}) {
  const { cms, publishedPortfolioItems } = useSiteCms();
  const stage = useHomeSolutionsPortfolioStage();
  const cmsPf = cms.home.portfolio;
  const hasExplicit = Boolean(props.label || props.items);

  const id = props.id ?? "portfolio-section";
  const className = props.className;
  const label = props.label ?? cmsPf.label ?? "Portfolio";
  const items = (props.items ?? publishedPortfolioItems).filter(
    (i) => i.visible !== false
  );

  const sectionRef = useRef<HTMLElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const nearViewport = useNearViewport(sectionRef, "480px 0px");
  const circlePathRef = useRef<SVGPathElement>(null);

  const mobileCardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const desktopCardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const continuousIdxRef = useRef(0);
  const tweenTargetRef = useRef<number | null>(null);
  const isInViewRef = useRef(false);
  const lastScrollProgressRef = useRef(0);
  const lastUserScrollAtRef = useRef(0);

  const count = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  // Layout both right-side parallel '(' half-circle wheels (Mobile center-right + Desktop far-right)
  const layoutWheels = useCallback(
    (continuousIdx: number) => {
      const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
      const vh = typeof window !== "undefined" ? window.innerHeight : 900;
      if (vw < 992 || count === 0) return;

      const pinH = pinTargetRef.current?.clientHeight || vh;
      const angleStep = pinH >= 800 ? 0.52 : 0.55;
      const mobileRadiusX = vw >= 1700 ? 195 : vw >= 1400 ? 170 : 135;
      const desktopRadiusX = vw >= 1700 ? 305 : vw >= 1400 ? 265 : 205;
      const radiusY = Math.round(clamp(pinH * 0.37, 225, 420));

      for (let i = 0; i < count; i++) {
        const delta = wrappedDelta(i, continuousIdx, count);
        const theta = delta * angleStep;
        const absTheta = Math.abs(theta);

        const inArc = absTheta <= Math.PI * 0.6;
        const cosT = Math.cos(clamp(theta, -Math.PI * 0.5, Math.PI * 0.5));
        const sinT = Math.sin(clamp(theta, -Math.PI * 0.5, Math.PI * 0.5));

        const absDelta = Math.abs(delta);
        const scale = clamp(1.04 - absDelta * 0.145, 0.56, 1.04);
        const opacity =
          absDelta <= 0.45
            ? 1
            : inArc
              ? clamp(1 - Math.pow((absDelta - 0.45) / 2.25, 1.3), 0, 1)
              : 0;
        const zIndex = Math.max(1, 30 - Math.round(absDelta * 8));

        // Center-Right Arc: Mobile Home Hero screenshots
        const mobileEl = mobileCardRefs.current[i];
        if (mobileEl) {
          const mx = -(cosT - 1) * mobileRadiusX;
          const my = sinT * radiusY;
          const mRot = -delta * 11.5;
          mobileEl.style.transform = `translate3d(${mx.toFixed(1)}px, calc(-50% + ${my.toFixed(1)}px), 0) rotate(${mRot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          mobileEl.style.opacity = opacity.toFixed(3);
          mobileEl.style.zIndex = String(zIndex);
          mobileEl.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
          mobileEl.setAttribute("data-active", absDelta < 0.45 ? "true" : "false");
        }

        // Far-Right Arc: Desktop Home Hero screenshots parallel to Mobile
        const desktopEl = desktopCardRefs.current[i];
        if (desktopEl) {
          const dx = -(cosT - 1) * desktopRadiusX;
          const dy = sinT * radiusY;
          const dRot = -delta * 11.5;
          desktopEl.style.transform = `translate3d(${dx.toFixed(1)}px, calc(-50% + ${dy.toFixed(1)}px), 0) rotate(${dRot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          desktopEl.style.opacity = opacity.toFixed(3);
          desktopEl.style.zIndex = String(zIndex);
          desktopEl.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
          desktopEl.setAttribute("data-active", absDelta < 0.45 ? "true" : "false");
        }
      }
    },
    [count]
  );

  // Smooth jump via indicator dot or clicking any project preview on either right-hand arc
  const jumpToProject = useCallback(
    (targetIdx: number) => {
      if (count <= 0) return;
      const normalized = normalizeModularIndex(targetIdx, count);
      const delta = wrappedDelta(normalized, continuousIdxRef.current, count);
      tweenTargetRef.current = continuousIdxRef.current + delta;
    },
    [count]
  );

  // Cyan circle reveal + Desktop ScrollTrigger pin (scrolls smoothly card-by-card before next section)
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

        if (!prefersReducedMotion && count > 1 && pinTargetRef.current && !stage?.inStage) {
          const mm = gsap.matchMedia();
          mm.add("(min-width: 992px)", () => {
            lastScrollProgressRef.current = 0;
            const st = ScrollTrigger.create({
              id: "portfolio-pin",
              trigger: pinTargetRef.current,
              pin: true,
              pinSpacing: true,
              start: "top top",
              end: () => `+=${Math.max(1800, (count - 1) * 280)}`,
              scrub: 0.35,
              anticipatePin: 1,
              refreshPriority: 0,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const deltaP = self.progress - lastScrollProgressRef.current;
                lastScrollProgressRef.current = self.progress;
                if (Math.abs(deltaP) > 0.0004) {
                  tweenTargetRef.current = null;
                  lastUserScrollAtRef.current = performance.now();
                  continuousIdxRef.current = normalizeModularIndex(
                    continuousIdxRef.current + deltaP * (count - 1),
                    count
                  );
                }
              },
            });
            return () => {
              st.kill();
            };
          });
        }
      }, sectionRef);

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, [nearViewport, count, stage?.inStage]);

  // Subscribe to shared desktop Home Solutions+Portfolio Phase-3 scroll scrubbing when inside stage
  useEffect(() => {
    if (!stage?.inStage || count <= 1) return;
    return stage.registerPortfolioScrub((deltaP) => {
      if (Math.abs(deltaP) > 0.0003) {
        tweenTargetRef.current = null;
        lastUserScrollAtRef.current = performance.now();
        continuousIdxRef.current = normalizeModularIndex(
          continuousIdxRef.current + deltaP * (count - 1),
          count
        );
      }
    });
  }, [stage, count]);

  // Continuous Desktop Auto-Marquee loop (never stops on mouse hover; pauses briefly only during active user scroll/tween)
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
      { rootMargin: "180px 0px", threshold: 0.02 }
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

      if (
        !prefersReducedMotion &&
        !document.hidden &&
        isInViewRef.current &&
        window.innerWidth >= 992
      ) {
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
        } else if (now - lastUserScrollAtRef.current > 240) {
          // Always auto-rotates along both right arcs even while hovering cursor over the section
          continuousIdxRef.current = normalizeModularIndex(
            continuousIdxRef.current + dt * 0.34,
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

  return (
    <section
      ref={sectionRef}
      id={id}
      itemScope
      itemType="https://schema.org/CollectionPage"
      className={cx("section--portfolio portfolio-dual-arc-section section-gray", className)}
    >
      <div ref={pinTargetRef} className="portfolio-arc-pin">
        {/* Top Left-Aligned Eyebrow & Headline */}
        <div className="portfolio-arc-header">
          <div className="container">
            <div className="heading_combined is-portfolio-left">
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

        {/* Desktop Theater: Left Content | Center-Right Mobile Arc | Far-Right Desktop Arc */}
        <div className="portfolio-arc-stage portfolio-desktop-theater">
          {/* LEFT STAGE: Active Project Title, Tags, Case Study Link & Clickable Dots */}
          <div className="portfolio-arc-center portfolio-arc-content-left" aria-live="polite">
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
                {(nearViewport ? items : items.slice(0, 1)).map((item, idx) => (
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

          {/* CENTER-RIGHT ARC: Borderless Mobile Home Hero Screenshots */}
          <div className="portfolio-wheel portfolio-wheel--center" aria-label="Mobile project showcases">
            {items.map((item, idx) => {
              if (!nearViewport && activeIndex === 0 && idx !== 0) {
                return null;
              }
              const shots = getPortfolioHeroShots(item);
              return (
                <button
                  key={`mobile-${item.id}`}
                  ref={(el) => {
                    mobileCardRefs.current[idx] = el;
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

          {/* FAR-RIGHT ARC: Borderless Desktop Home Hero Screenshots */}
          <div className="portfolio-wheel portfolio-wheel--right" aria-label="Desktop project showcases">
            {items.map((item, idx) => {
              if (!nearViewport && activeIndex === 0 && idx !== 0) {
                return null;
              }
              const shots = getPortfolioHeroShots(item);
              return (
                <button
                  key={`desktop-${item.id}`}
                  ref={(el) => {
                    desktopCardRefs.current[idx] = el;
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
        </div>

        {/* Tablet & Mobile Carousel (<= 991px): Restores Original Classic Card Slider */}
        <div className="portfolio-mobile-legacy">
          <div className="portfolio__bottom-container v2">
            {nearViewport ? (
              <PortfolioSectionSlider
                items={items}
                onSwiperReady={() => {
                  void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
                    ScrollTrigger.refresh();
                  });
                }}
              />
            ) : (
              <div className="portfolio-slider v2 tf-preview-grid-3">
                {items.slice(0, 1).map((item) => (
                  <PortfolioCard
                    key={item.id}
                    item={item}
                    href={`/portfolio/${resolveCanonicalPortfolioSlug(item.id)}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
