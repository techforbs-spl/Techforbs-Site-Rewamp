"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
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

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Dual Half-Circle Scroll Portfolio Showcase:
 * - Left Half-Circle: Desktop project frames rotating smoothly along a curved arc
 * - Center Stage: Active project brand, title, description, tags, case study link, and stepper controls
 * - Right Half-Circle: Mobile project frames rotating in mirrored lockstep
 * Scrolling vertically scrubs both half-circle wheels cleanly across live CMS portfolio items.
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
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const circlePathRef = useRef<SVGPathElement>(null);
  const scrollTriggerRef = useRef<ScrollTriggerType | null>(null);
  const touchStartX = useRef<number | null>(null);

  const leftCardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rightCardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  const count = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  // Apply continuous half-circle arc transforms across all desktop (left) & mobile (right) frames
  const layoutWheels = useCallback(
    (continuousIdx: number) => {
      const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
      const isDesktop = vw >= 992;
      if (!isDesktop) return;

      const angleStep = 0.56;
      const radiusX = vw >= 1400 ? 310 : 240;
      const radiusY = vw >= 1400 ? 325 : 275;

      for (let i = 0; i < count; i++) {
        const delta = i - continuousIdx;
        const theta = delta * angleStep;
        const absTheta = Math.abs(theta);

        const inArc = absTheta <= Math.PI * 0.56;
        const cosT = Math.cos(clamp(theta, -Math.PI * 0.5, Math.PI * 0.5));
        const sinT = Math.sin(clamp(theta, -Math.PI * 0.5, Math.PI * 0.5));

        const absDelta = Math.abs(delta);
        const scale = clamp(1.04 - absDelta * 0.16, 0.58, 1.04);
        const opacity = inArc ? clamp(1 - Math.pow(absDelta / 2.35, 1.45), 0, 1) : 0;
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

  // Smooth jump via dot indicator, prev/next buttons, or clicking any card on either half-circle wheel
  const jumpToProject = useCallback(
    (targetIdx: number) => {
      const clampedIdx = clamp(targetIdx, 0, Math.max(0, count - 1));
      const st = scrollTriggerRef.current;

      if (st && typeof window !== "undefined" && window.innerWidth >= 992) {
        const progress = count > 1 ? clampedIdx / (count - 1) : 0;
        const targetScroll = st.start + (st.end - st.start) * progress;
        const lenis = (
          window as unknown as {
            lenis?: { scrollTo: (y: number, opts?: object) => void };
          }
        ).lenis;
        if (lenis) {
          lenis.scrollTo(targetScroll, { duration: 0.75 });
        } else {
          window.scrollTo({ top: targetScroll, behavior: "smooth" });
        }
      } else {
        activeIndexRef.current = clampedIdx;
        setActiveIndex(clampedIdx);
        layoutWheels(clampedIdx);
      }
    },
    [count, layoutWheels]
  );

  useEffect(() => {
    if (!nearViewport || typeof window === "undefined") return;
    let cancelled = false;
    let revertFn: (() => void) | undefined;

    layoutWheels(activeIndexRef.current);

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

        if (!prefersReducedMotion && count > 1 && pinTargetRef.current) {
          const mm = gsap.matchMedia();
          mm.add("(min-width: 992px)", () => {
            const st = ScrollTrigger.create({
              trigger: pinTargetRef.current,
              pin: true,
              start: "top top",
              end: () => `+=${Math.max(1800, (count - 1) * 340)}`,
              scrub: 0.35,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const continuous = clamp(self.progress * (count - 1), 0, count - 1);
                layoutWheels(continuous);
                const nextIdx = clamp(Math.round(continuous), 0, count - 1);
                if (nextIdx !== activeIndexRef.current) {
                  activeIndexRef.current = nextIdx;
                  setActiveIndex(nextIdx);
                }
              },
            });
            scrollTriggerRef.current = st;
            return () => {
              scrollTriggerRef.current = null;
              st.kill();
            };
          });
        }
      }, sectionRef);

      revertFn = () => ctx.revert();
    })();

    const handleResize = () => layoutWheels(activeIndexRef.current);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
      revertFn?.();
    };
  }, [nearViewport, count, layoutWheels]);

  if (!hasExplicit && (!cmsPf.visible || items.length === 0)) {
    return null;
  }

  if (!activeItem) return null;

  const activeCaseHref = `/portfolio/${resolveCanonicalPortfolioSlug(activeItem.id)}`;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta < -42 && activeIndex < count - 1) {
      jumpToProject(activeIndex + 1);
    } else if (delta > 42 && activeIndex > 0) {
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
      <div ref={pinTargetRef} className="portfolio-arc-pin">
        {/* Top Heading */}
        <div className="portfolio-arc-header">
          <div className="container">
            <div className="heading_combined">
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

        {/* Desktop Dual Half-Circle Theater */}
        <div className="portfolio-arc-stage">
          {/* LEFT HALF-CIRCLE: Desktop Mockup Wheel */}
          <div className="portfolio-wheel portfolio-wheel--left" aria-label="Desktop project showcases">
            <div className="portfolio-wheel-track portfolio-wheel-track--left" aria-hidden="true" />
            <span className="portfolio-wheel-tag portfolio-wheel-tag--left" aria-hidden="true">
              Desktop View
            </span>

            {items.map((item, idx) => (
              <button
                key={`desktop-${item.id}`}
                ref={(el) => {
                  leftCardRefs.current[idx] = el;
                }}
                type="button"
                className="portfolio-arc-card portfolio-arc-card--desktop"
                onClick={() => jumpToProject(idx)}
                aria-label={`View ${item.brand} desktop showcase`}
              >
                <div className="portfolio-device-chrome">
                  <span className="portfolio-device-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="portfolio-device-domain">{item.brand}</span>
                </div>
                <div
                  className="portfolio-device-screen portfolio-device-screen--desktop"
                  style={{ backgroundColor: item.bgColor }}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} desktop view`}
                    title={item.title}
                    width={640}
                    height={440}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                    onError={(e) =>
                      handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                    }
                  />
                </div>
              </button>
            ))}
          </div>

          {/* CENTER STAGE: Active Project Name & Details */}
          <div className="portfolio-arc-center" aria-live="polite">
            <div className="portfolio-center-card" key={activeItem.id}>
              <div className="portfolio-center-meta">
                <span className="portfolio-center-index">
                  {String(activeIndex + 1).padStart(2, "0")}{" "}
                  <small>/ {String(count).padStart(2, "0")}</small>
                </span>
                <span className="portfolio-center-industry">{activeItem.industry}</span>
              </div>

              <span className="portfolio-center-brand">{activeItem.brand}</span>
              <h3 className="portfolio-center-title" itemProp="headline">
                {activeItem.title}
              </h3>
              <p className="portfolio-center-desc">{activeItem.description}</p>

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

            {/* Interactive Stepper Controls */}
            <div className="portfolio-center-controls">
              <button
                type="button"
                className="portfolio-step-btn"
                onClick={() => jumpToProject(activeIndex - 1)}
                disabled={activeIndex <= 0}
                aria-label="Previous project"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m18 15-6-6-6 6" />
                </svg>
              </button>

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

              <button
                type="button"
                className="portfolio-step-btn"
                onClick={() => jumpToProject(activeIndex + 1)}
                disabled={activeIndex >= count - 1}
                aria-label="Next project"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
            <span className="portfolio-scroll-hint">Scroll to rotate both arcs</span>
          </div>

          {/* RIGHT HALF-CIRCLE: Mobile Mockup Wheel */}
          <div className="portfolio-wheel portfolio-wheel--right" aria-label="Mobile project showcases">
            <div className="portfolio-wheel-track portfolio-wheel-track--right" aria-hidden="true" />
            <span className="portfolio-wheel-tag portfolio-wheel-tag--right" aria-hidden="true">
              Mobile View
            </span>

            {items.map((item, idx) => (
              <button
                key={`mobile-${item.id}`}
                ref={(el) => {
                  rightCardRefs.current[idx] = el;
                }}
                type="button"
                className="portfolio-arc-card portfolio-arc-card--mobile"
                onClick={() => jumpToProject(idx)}
                aria-label={`View ${item.brand} mobile showcase`}
              >
                <div className="portfolio-mobile-notch" aria-hidden="true" />
                <div
                  className="portfolio-device-screen portfolio-device-screen--mobile"
                  style={{ backgroundColor: item.bgColor }}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} mobile view`}
                    title={item.title}
                    width={240}
                    height={420}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                    onError={(e) =>
                      handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                    }
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tablet & Mobile Interactive Touch Stage */}
        <div
          className="portfolio-mobile-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="portfolio-mobile-devices">
            <Link
              href={activeCaseHref}
              className="portfolio-arc-card portfolio-arc-card--desktop is-static"
              aria-label={`Explore ${activeItem.brand} desktop case study`}
            >
              <div className="portfolio-device-chrome">
                <span className="portfolio-device-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="portfolio-device-domain">{activeItem.brand} · Desktop</span>
              </div>
              <div
                className="portfolio-device-screen portfolio-device-screen--desktop"
                style={{ backgroundColor: activeItem.bgColor }}
              >
                <img
                  src={activeItem.image}
                  alt={`${activeItem.title} desktop`}
                  title={activeItem.title}
                  width={640}
                  height={440}
                  loading="lazy"
                  decoding="async"
                  onError={(e) =>
                    handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                  }
                />
              </div>
            </Link>

            <Link
              href={activeCaseHref}
              className="portfolio-arc-card portfolio-arc-card--mobile is-static"
              aria-label={`Explore ${activeItem.brand} mobile case study`}
            >
              <div className="portfolio-mobile-notch" aria-hidden="true" />
              <div
                className="portfolio-device-screen portfolio-device-screen--mobile"
                style={{ backgroundColor: activeItem.bgColor }}
              >
                <img
                  src={activeItem.image}
                  alt={`${activeItem.title} mobile`}
                  title={activeItem.title}
                  width={240}
                  height={420}
                  loading="lazy"
                  decoding="async"
                  onError={(e) =>
                    handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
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
