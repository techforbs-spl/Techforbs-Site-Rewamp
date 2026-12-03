"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cx, type SectionBaseProps } from "@/components/types";

export interface StackServiceItem {
  id: string;
  /** Short kinetic phrase shown in the sticky left headline (e.g. "Theme Customization."). */
  kineticLabel: string;
  /** Short name highlighted inline in the left paragraph. */
  inlineLabel: string;
  /** Card heading. */
  title: string;
  /** Top-right pill badge. */
  tag: string;
  /** Optional short summary paragraph. Omit for compact full-screen cards. */
  description?: string;
  /** Bullet deliverables rendered inside the card's visual detail box. */
  deliverables: string[];
  /** Tech/capability chips shown in the card's visual detail box. */
  stack: string[];
  /** Blue highlight callout at the bottom of the card. */
  highlight: string;
  /** Inquiry CTA label inside the card. */
  ctaLabel?: string;
}

export interface InnerServicesStackSectionProps extends SectionBaseProps {
  label?: string;
  headingBase?: string;
  descriptionPrefix?: string;
  descriptionSuffix?: string;
  items: StackServiceItem[];
  contactHref?: string;
}

function renderCardIcon(index: number) {
  switch (index % 6) {
    case 0:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      );
    case 1:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 2:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v6" />
          <path d="M8 6h8" />
          <rect x="5" y="8" width="14" height="8" rx="3" />
          <path d="M12 16v6" />
        </svg>
      );
    case 3:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M4.93 8.5l4.4 10.6M19.07 8.5l-4.4 10.6M8.5 8.5l3.5 10 3.5-10" />
        </svg>
      );
    case 4:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
  }
}

/**
 * Sticky-left kinetic headline + stacking right card deck modeled directly on
 * the homepage `WhoWeBuildFor` section, adapted for inner service offerings
 * with full deliverables and direct inquiry CTAs inside every card.
 */
export default function InnerServicesStackSection({
  id = "wordpress-services",
  className,
  label = "WORDPRESS SERVICES",
  headingBase = "WordPress engineering built for",
  descriptionPrefix = "Every layer of your WordPress platform demands clean engineering. We deliver tailored ",
  descriptionSuffix = " so your site stays fast, flexible, and reliable at scale.",
  items,
  contactHref = "/#contact-section",
}: InnerServicesStackSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cardEls = sectionRef.current?.querySelectorAll<HTMLElement>(".build-for__card");
      if (!cardEls || !cardEls.length) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 992px)", () => {
        cardEls.forEach((card, i) => {
          // Ensure deterministic stacking order so card i always overlays card i-1 cleanly
          gsap.set(card, { zIndex: i + 1, force3D: true });

          if (i > 0) {
            const rotStart = i % 2 === 1 ? -1.6 : 1.6;
            gsap.fromTo(
              card,
              {
                rotate: rotStart,
                scale: 0.96,
                opacity: 0.88,
                transformOrigin: "center top",
              },
              {
                rotate: 0,
                scale: 1,
                opacity: 1,
                ease: "power1.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 95%",
                  end: "top 115px",
                  scrub: 1.15,
                },
              }
            );

            const prevCard = cardEls[i - 1];
            if (prevCard) {
              gsap.to(prevCard, {
                scale: 0.955,
                opacity: 0.42,
                ease: "power1.inOut",
                scrollTrigger: {
                  trigger: card,
                  start: "top 92%",
                  end: "top 115px",
                  scrub: 1.15,
                },
              });
            }
          }

          ScrollTrigger.create({
            trigger: card,
            start: i === 0 ? "top 80%" : "top 240px",
            onEnter: () => setActiveIndex(i),
            onLeaveBack: () => setActiveIndex(Math.max(0, i - 1)),
          });
        });
      });

      mm.add("(max-width: 991px)", () => {
        cardEls.forEach((card, i) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 60%",
            end: "bottom 40%",
            onEnter: () => setActiveIndex(i),
            onEnterBack: () => setActiveIndex(i),
          });
        });
      });
    }, sectionRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [items.length]);

  const activeItem = items[activeIndex] || items[0];

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cx("section--build-for tf-inner-stack-section", className)}
    >
      <div className="container">
        <div className="build-for__inner">
          {/* Left Column: Sticky Kinetic Headline & Progress */}
          <div className="build-for__inner-left">
            <div className="heading_combined is-vertical">
              <div className="heading_label fade-up-alt">
                <div className="body-smaller text-uppercase section-label">{label}</div>
              </div>
              <h2 className="h2 is-56 build-for__heading">
                <span className="build-for__heading-base">{headingBase}</span>{" "}
                <span className="build-for__dynamic-slot" aria-live="polite">
                  {items.map((item, idx) => (
                    <span
                      key={item.id}
                      className={cx(
                        "build-for__dynamic-word",
                        activeIndex === idx && "is-active",
                        idx < activeIndex && "is-past",
                        idx > activeIndex && "is-future"
                      )}
                    >
                      {item.kineticLabel}
                    </span>
                  ))}
                </span>
              </h2>
            </div>

            <div className="max-w-760">
              <div className="build_rich-text w-richtext">
                <p className="build-for__description">
                  {descriptionPrefix}
                  <span className="build-for__para-slot">
                    <span className="build-for__para-highlight">{activeItem?.inlineLabel}</span>
                  </span>
                  {descriptionSuffix}
                </p>
              </div>
            </div>

            <div className="tf-stack-progress" aria-label="Service index">
              {items.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cx("tf-stack-progress-pill", activeIndex === idx && "is-active")}
                >
                  <span>0{idx + 1}</span>
                  <span>{item.inlineLabel}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Stacking Cards with Full Details + Inquiry Button */}
          <div className="build-for__inner-right">
            {items.map((item, idx) => (
              <div
                key={item.id}
                id={item.id}
                className={cx("build-for__card tf-stack-card", activeIndex === idx && "is-active-docked")}
                data-card-index={idx}
              >
                <div className="build-for__card-head">
                  <div className="build-for__card-head-left">
                    <div className="tf-stack-card-icon">{renderCardIcon(idx)}</div>
                    <h3 className="tf-stack-card-title">{item.title}</h3>
                  </div>
                  <div className="build-for__card-head-right">
                    <div className="cms-tag is-bigger">{item.tag}</div>
                  </div>
                </div>

                {/* Inner Deliverables & Stack Box (in the visual slot) */}
                <div className="tf-stack-visual-box">
                  <div className="tf-stack-visual-top">
                    <span className="tf-stack-visual-num">SERVICE 0{idx + 1}</span>
                    <div className="tf-inner-chips">
                      {item.stack.map((tech) => (
                        <span key={tech} className="tf-inner-chip tf-inner-chip--accent">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ul className="tf-inner-checklist">
                    {item.deliverables.map((d) => (
                      <li key={d}>
                        <svg
                          width="16"
                          height="16"
                          className="tf-inner-check-icon"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M5 10.5l3.2 3.2L15 7"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Optional short description + Blue Callout + Card Inquiry Action */}
                <div className="build-for__card-content">
                  {item.description && <p className="tf-inner-body">{item.description}</p>}
                  <div className="build-for__card-highlight">{item.highlight}</div>
                  <div className="tf-stack-card-footer">
                    <Link href={contactHref} className="tf-inner-btn-primary">
                      <span>{item.ctaLabel ?? `Inquire about ${item.inlineLabel}`}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                <div className="build-for__card-overlay" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
