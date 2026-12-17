"use client";

import React, { useState, useEffect, useRef } from "react";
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
  const [mobileRevealed, setMobileRevealed] = useState<Record<number, boolean>>({ 0: true });
  const [scrollUnlocked, setScrollUnlocked] = useState(false);
  const nearViewport = useNearViewport(sectionRef, "60px 0px");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const unlock = () => setScrollUnlocked(true);
    if (window.scrollY > 2) {
      const id = window.setTimeout(unlock, 0);
      return () => window.clearTimeout(id);
    }
    window.addEventListener("scroll", unlock, { once: true, passive: true });
    window.addEventListener("wheel", unlock, { once: true, passive: true });
    window.addEventListener("touchmove", unlock, { once: true, passive: true });
    return () => {
      window.removeEventListener("scroll", unlock);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("touchmove", unlock);
    };
  }, []);

  const audienceStates = cards.map((card, idx) => ({
    key: card.id || `audience-${idx}`,
    heading: card.kineticHeading || AUDIENCE_STATES[idx]?.heading || `for ${card.title}.`,
    para: card.kineticPara || AUDIENCE_STATES[idx]?.para || card.title,
  }));

  useEffect(() => {
    if (!nearViewport || !scrollUnlocked || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const slotEls = sectionRef.current?.querySelectorAll<HTMLElement>(".build-for__card-slot");
    if (!slotEls || !slotEls.length) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const isMobileStack = window.innerWidth < 992;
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
            const rotStart = isMobileStack
              ? 0
              : k === 0
                ? 0
                : k % 2 === 1
                  ? -3.5
                  : 3.5;
            let depth = 0;
            for (let j = k + 1; j < total; j++) {
              depth += stackProgress[j];
            }
            const entryScale = (isMobileStack ? 0.97 : 0.96) + (isMobileStack ? 0.03 : 0.04) * arrive;
            const deckScale = Math.max(0.86, 1 - depth * (isMobileStack ? 0.032 : 0.026));
            const brightness = Math.max(0.58, 1 - depth * (isMobileStack ? 0.14 : 0.12));

            gsap.set(card, {
              rotate: rotStart * (1 - arrive),
              y: (isMobileStack ? 16 : 30) * (1 - arrive),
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
              start: isMobileStack ? "top 95%" : "top 92%",
              end: () => `top ${Math.round(getDockViewportTop(slot))}px`,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                arriveProgress[i] = self.progress;
                if (isMobileStack && self.progress > 0.08) {
                  setMobileRevealed((prev) => (prev[i] ? prev : { ...prev, [i]: true }));
                }
                syncDeck();
              },
            });

            ScrollTrigger.create({
              trigger: slot,
              start: isMobileStack ? "top 78%" : "top 72%",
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
                : `top ${Math.round(getDockViewportTop(slot) + (isMobileStack ? 140 : 120))}px`,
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
  }, [nearViewport, scrollUnlocked, cards.length]);

  if (!hasExplicit && (!cmsBf.visible || cards.length === 0)) {
    return null;
  }

  const activeAudience = audienceStates[activeAudienceIndex] || audienceStates[0] || {
    key: "default",
    heading: "",
    para: "your business",
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cx("section--build-for", className)}
    >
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

          {/* All Viewports: Vertical MindMarket-Style Sticky Stacking Card Deck */}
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
                      <img
                        loading="eager"
                        decoding="async"
                        fetchPriority="low"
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
                  <img
                    loading="eager"
                    decoding="async"
                    fetchPriority="low"
                    src={card.image}
                    srcSet={
                      card.image.startsWith("/images/ui/6aab97") && card.image.endsWith(".webp") && !card.image.endsWith("-p-500.webp")
                        ? `${card.image.replace(/\.webp$/, "-p-500.webp")} 500w, ${card.image} 1114w`
                        : undefined
                    }
                    sizes="(max-width: 991px) 92vw, 480px"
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
        </div>
      </div>
    </section>
  );
}
