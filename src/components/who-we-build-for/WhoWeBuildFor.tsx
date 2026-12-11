"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { type BuildForCard } from "@/data/siteData";
import { useNearViewport } from "@/hooks/useNearViewport";
import { cx, type SectionBaseProps } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import {
  HERO_MANIFESTO_TITLE,
  SCATTER_CHAR_LOOKUP,
} from "@/components/hero/scatterLetters";

export interface WhoWeBuildForProps extends SectionBaseProps {
  /** Small uppercase eyebrow above the heading. */
  label?: string;
  /** Section heading base text. */
  title?: string;
  /** Intro paragraph under the heading. */
  description?: string;
  /** Audience cards in the right-hand column. */
  cards?: BuildForCard[];
}

const AUDIENCE_STATES = [
  { key: "agencies", heading: "for Agencies.", para: "Agencies" },
  { key: "smes", heading: "for SMEs & Scaleups.", para: "SMEs & Scaleups" },
  { key: "startups", heading: "for Startups.", para: "Startups" },
  { key: "enterprise", heading: "for Enterprise.", para: "Enterprise" },
];

/**
 * Precision Fidelity Pass #18: Who We Build For
 * Scroll-synced kinetic audience text in left heading & paragraph,
 * driven 1-to-1 by the active sticky card on the right column.
 */
export default function WhoWeBuildFor(props: WhoWeBuildForProps = {}) {
  const { cms } = useSiteCms();
  const cmsBf = cms.home.buildFor;
  const hasExplicit = Boolean(props.label || props.title || props.description || props.cards);

  const id = props.id ?? "build-for-section";
  const className = props.className;
  const label = props.label ?? cmsBf.label;
  const title = props.title ?? cmsBf.title;
  const rawCards = props.cards ?? cmsBf.cards;
  const cards = rawCards.filter((c) => c.visible !== false);

  const sectionRef = useRef<HTMLElement>(null);
  const [activeAudienceIndex, setActiveAudienceIndex] = useState(0);
  const [mobileOrbitIndex, setMobileOrbitIndex] = useState(0);
  const [mobilePaused, setMobilePaused] = useState(false);
  const [mobileRevealed, setMobileRevealed] = useState<Record<number, boolean>>({ 0: true });
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchAxis = useRef<"x" | "y" | null>(null);
  const nearViewport = useNearViewport(sectionRef, "200px 0px");

  // Mobile-only (<= 767px) continuous auto-rotating half-round orbital showcase synced with heading
  useEffect(() => {
    if (!nearViewport || typeof window === "undefined" || cards.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mq = window.matchMedia("(max-width: 767px)");
    if (!mq.matches || mobilePaused) return;

    const timer = window.setInterval(() => {
      setMobileOrbitIndex((prev) => {
        const next = (prev + 1) % cards.length;
        setActiveAudienceIndex(next);
        return next;
      });
    }, 3000);

    return () => window.clearInterval(timer);
  }, [nearViewport, cards.length, mobilePaused]);

  const audienceStates = cards.map((card, idx) => ({
    key: card.id || `audience-${idx}`,
    heading: card.kineticHeading || AUDIENCE_STATES[idx]?.heading || `for ${card.title}.`,
    para: card.kineticPara || AUDIENCE_STATES[idx]?.para || card.title,
  }));

  useEffect(() => {
    if (!nearViewport || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const slotEls = sectionRef.current?.querySelectorAll<HTMLElement>(".build-for__card-slot");
    if (!slotEls || !slotEls.length) return;

    // Tablet (768–991px): use zero-cost IntersectionObserver for kinetic heading & smooth reveal (<= 767px uses orbital marquee)
    if (window.innerWidth < 992) {
      if (window.innerWidth <= 767) return;
      const observers: IntersectionObserver[] = [];
      slotEls.forEach((slot, idx) => {
        const ioFocus = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              setActiveAudienceIndex(idx);
            }
          },
          { rootMargin: "-40% 0px -40% 0px", threshold: 0.01 }
        );
        const ioReveal = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              setMobileRevealed((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
              ioReveal.disconnect();
            }
          },
          { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
        );
        ioFocus.observe(slot);
        ioReveal.observe(slot);
        observers.push(ioFocus, ioReveal);
      });
      return () => observers.forEach((io) => io.disconnect());
    }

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
        const slotsArr = Array.from(slotEls);
        const total = slotsArr.length;
        const arriveProgress: number[] = slotsArr.map((_, idx) => (idx === 0 ? 1 : 0));
        const stackProgress: number[] = slotsArr.map(() => 0);

        const getDockViewportTop = (slot: HTMLElement) => {
          const cs = window.getComputedStyle(slot);
          const topPx = Number.parseFloat(cs.top);
          const translateY =
            cs.transform && cs.transform !== "none"
              ? new DOMMatrix(cs.transform).m42
              : 0;
          return (Number.isFinite(topPx) ? topPx : 72) + translateY;
        };

        const syncDeck = () => {
          slotsArr.forEach((slot, k) => {
            const card = slot.querySelector<HTMLElement>(".build-for__card");
            if (!card) return;
            const arrive = k === 0 ? 1 : arriveProgress[k];
            const rotStart = k === 0 ? 0 : k % 2 === 1 ? -3.5 : 3.5;
            let depth = 0;
            for (let j = k + 1; j < total; j++) {
              depth += stackProgress[j];
            }
            const entryScale = 0.96 + 0.04 * arrive;
            const deckScale = Math.max(0.88, 1 - depth * 0.026);
            const brightness = Math.max(0.62, 1 - depth * 0.12);

            gsap.set(card, {
              rotate: rotStart * (1 - arrive),
              y: 30 * (1 - arrive),
              scale: entryScale * deckScale,
              filter: `brightness(${brightness.toFixed(3)})`,
              transformOrigin: "top center",
            });
          });
        };

        slotsArr.forEach((slot, i) => {
          if (i > 0) {
            ScrollTrigger.create({
              trigger: slot,
              start: "top 92%",
              end: () => `top ${Math.round(getDockViewportTop(slot))}px`,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                arriveProgress[i] = self.progress;
                syncDeck();
              },
            });

            ScrollTrigger.create({
              trigger: slot,
              start: "top 72%",
              end: () => `top ${Math.round(getDockViewportTop(slot))}px`,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                stackProgress[i] = self.progress;
                syncDeck();
              },
            });
          }

          ScrollTrigger.create({
            trigger: slot,
            start: () =>
              i === 0
                ? "top 80%"
                : `top ${Math.round(getDockViewportTop(slot) + 120)}px`,
            invalidateOnRefresh: true,
            onEnter: () => setActiveAudienceIndex(i),
            onLeaveBack: () => setActiveAudienceIndex(Math.max(0, i - 1)),
          });
        });

        syncDeck();
      }, sectionRef);

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, [nearViewport, cards.length]);

  if (!hasExplicit && (!cmsBf.visible || cards.length === 0)) {
    return null;
  }

  const activeAudience = audienceStates[activeAudienceIndex] || audienceStates[0] || {
    key: "default",
    heading: "",
    para: "your business",
  };

  return (
    <section ref={sectionRef} id={id} className={cx("section--build-for", className)}>
      <div className="spacer-42"></div>
      <div className="build-for__seciton-overlay-wrap">
        <div className="build-for__seciton-overlay"></div>
      </div>
      <div className="container">
        <div className="build-for__inner">
          {/* Left Column: Sticky Title with Scroll-Synced Kinetic Target & Dynamic Copy */}
          <div className="build-for__inner-left" data-hero-text-dock="ready">
            <div className="heading_combined is-vertical">
              <div className="heading_label fade-up-alt">
                <div className="body-smaller text-uppercase section-label">{label}</div>
              </div>
              <h2 className="h2 is-56 build-for__heading">
                <span className="build-for__heading-base">
                  {title === HERO_MANIFESTO_TITLE
                    ? title.split(" ").map((word, wIdx, wordsArr) => (
                        <React.Fragment key={wIdx}>
                          <span className="bf-word">
                            {Array.from(word).map((ch, cIdx) => {
                              const scatterId = SCATTER_CHAR_LOOKUP.get(`${wIdx}-${cIdx}`);
                              return scatterId ? (
                                <span
                                  key={scatterId}
                                  className="bf-target-char"
                                  data-bf-char={scatterId}
                                >
                                  {ch}
                                </span>
                              ) : (
                                ch
                              );
                            })}
                          </span>
                          {wIdx < wordsArr.length - 1 ? " " : ""}
                        </React.Fragment>
                      ))
                    : title}
                </span>{" "}
                <span className="build-for__dynamic-slot" aria-live="polite">
                  {audienceStates.map((item, idx) => (
                    <span
                      key={item.key}
                      className={cx(
                        "build-for__dynamic-word",
                        activeAudienceIndex === idx && "is-active",
                        idx < activeAudienceIndex && "is-past",
                        idx > activeAudienceIndex && "is-future"
                      )}
                    >
                      {item.heading}
                    </span>
                  ))}
                </span>
              </h2>
            </div>
            <div className="max-w-760">
              <div className="build_rich-text w-richtext">
                <p className="build-for__description">
                  {props.description ? (
                    props.description
                  ) : (
                    <>
                      {cmsBf.descriptionPrefix}{" "}
                      <span className="build-for__para-slot">
                        <span className="build-for__para-highlight">{activeAudience.para}</span>
                      </span>{" "}
                      {cmsBf.descriptionSuffix}
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Desktop & Tablet (>= 768px): Stacked Scroll-Synced Cards (Untouched) */}
          <div className="build-for__inner-right">
            {cards.map((card, idx) => (
              <div
                key={card.id || `${card.title}-${idx}`}
                className="build-for__card-slot"
                data-card-index={idx}
                style={{ "--card-index": idx, zIndex: idx + 1 } as React.CSSProperties}
              >
                <div
                  className={cx(
                    "build-for__card",
                    activeAudienceIndex === idx && "is-active-docked",
                    mobileRevealed[idx] && "is-mob-revealed"
                  )}
                >
                  <div className="build-for__card-head">
                    <div className="build-for__card-head-left">
                      <Image
                        loading="lazy"
                        unoptimized={!card.icon.startsWith("/images/")}
                        src={card.icon}
                        alt={card.title}
                        title={card.title}
                        width={28}
                        height={28}
                        className="build-for__card-icon"
                      />
                      <h4 className="build-for__card-title">{card.title}</h4>
                    </div>
                    <div className="build-for__card-head-right">
                      <div className="cms-tag is-bigger">{card.tag}</div>
                    </div>
                  </div>
                  <Image
                    loading="lazy"
                    sizes="(max-width: 991px) 92vw, 480px"
                    unoptimized={!card.image.startsWith("/images/")}
                    src={card.image}
                    alt={card.title}
                    title={card.title}
                    width={1114}
                    height={627}
                    className="build-for__card-image"
                  />
                  <div className="build-for__card-content">
                    <div className="build-for__card-text">
                      <div className="build_rich-text w-richtext">
                        <p>{card.text}</p>
                      </div>
                    </div>
                    <div className="build-for__card-highlight">{card.highlight}</div>
                  </div>
                  <div className="build-for__card-overlay"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Only (<= 767px): Self-Contained Continuous Half-Round Orbital Card Marquee */}
          <div
            className="bf-mobile-orbit"
            aria-label="Audiences we build for showcase"
            onTouchStart={(e) => {
              const t = e.touches[0];
              if (!t) return;
              touchStartX.current = t.clientX;
              touchStartY.current = t.clientY;
              touchAxis.current = null;
              setMobilePaused(true);
            }}
            onTouchMove={(e) => {
              const t = e.touches[0];
              if (!t || touchStartX.current === null || touchStartY.current === null) return;
              const dx = t.clientX - touchStartX.current;
              const dy = t.clientY - touchStartY.current;
              if (!touchAxis.current && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
                touchAxis.current = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
              }
            }}
            onTouchEnd={(e) => {
              const t = e.changedTouches[0];
              if (t && touchStartX.current !== null && touchAxis.current !== "y") {
                const dx = t.clientX - touchStartX.current;
                if (Math.abs(dx) > 32) {
                  setMobileOrbitIndex((prev) => {
                    const next =
                      dx < 0
                        ? (prev + 1) % cards.length
                        : (prev - 1 + cards.length) % cards.length;
                    setActiveAudienceIndex(next);
                    return next;
                  });
                }
              }
              touchStartX.current = null;
              touchStartY.current = null;
              touchAxis.current = null;
              window.setTimeout(() => setMobilePaused(false), 1800);
            }}
          >
            <div className="bf-mobile-orbit__stage">
              {cards.map((card, idx) => {
                const total = cards.length;
                const offset = (idx - mobileOrbitIndex + total) % total;
                let slotClass = "is-hidden";
                if (offset === 0) slotClass = "is-center";
                else if (offset === 1) slotClass = "is-right";
                else if (offset === total - 1) slotClass = "is-left";
                else if (offset === 2) slotClass = "is-queue-right";

                return (
                  <div
                    key={`mob-${card.id || card.title}-${idx}`}
                    className={cx("bf-mobile-orbit__slot", slotClass)}
                    style={{ zIndex: offset === 0 ? 10 : offset === 1 || offset === total - 1 ? 2 : 0 }}
                    aria-hidden={offset !== 0}
                    onClick={() => {
                      if (offset === 1) {
                        const next = (mobileOrbitIndex + 1) % total;
                        setMobileOrbitIndex(next);
                        setActiveAudienceIndex(next);
                      } else if (offset === total - 1) {
                        const prev = (mobileOrbitIndex - 1 + total) % total;
                        setMobileOrbitIndex(prev);
                        setActiveAudienceIndex(prev);
                      }
                    }}
                  >
                    <div className="build-for__card bf-mobile-orbit__card">
                      <div className="build-for__card-head">
                        <div className="build-for__card-head-left">
                          <Image
                            loading="lazy"
                            unoptimized={!card.icon.startsWith("/images/")}
                            src={card.icon}
                            alt={card.title}
                            title={card.title}
                            width={24}
                            height={24}
                            className="build-for__card-icon"
                          />
                          <h4 className="build-for__card-title">{card.title}</h4>
                        </div>
                        <div className="build-for__card-head-right">
                          <div className="cms-tag is-bigger">{card.tag}</div>
                        </div>
                      </div>
                      <Image
                        loading="lazy"
                        sizes="(max-width: 991px) 92vw, 480px"
                        unoptimized={!card.image.startsWith("/images/")}
                        src={card.image}
                        alt={card.title}
                        title={card.title}
                        width={1114}
                        height={627}
                        className="build-for__card-image"
                      />
                      <div className="build-for__card-content">
                        <div className="build-for__card-text">
                          <p>{card.text}</p>
                        </div>
                        <div className="build-for__card-highlight">{card.highlight}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {cards.length > 1 && (
              <div className="bf-mobile-orbit__dots" aria-label="Audience slides">
                {cards.map((card, idx) => (
                  <button
                    key={`mob-dot-${card.id || card.title}-${idx}`}
                    type="button"
                    onClick={() => {
                      setMobileOrbitIndex(idx);
                      setActiveAudienceIndex(idx);
                    }}
                    className={cx(
                      "bf-mobile-orbit__dot",
                      mobileOrbitIndex === idx && "is-active"
                    )}
                    aria-label={`Show ${card.title}`}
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
