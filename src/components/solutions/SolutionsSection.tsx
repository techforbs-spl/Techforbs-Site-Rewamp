"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import { type SolutionCategory } from "@/data/siteData";
import { useNearViewport } from "@/hooks/useNearViewport";
import { cx, type SectionBaseProps } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import { useHomeSolutionsPortfolioStage } from "./HomeSolutionsPortfolioStage";

const SolutionsMobileSlider = dynamic(() => import("./SolutionsMobileSlider"), {
  ssr: false,
});

export type { ServiceSubpoint, SolutionCategory } from "@/data/siteData";
export { SOLUTIONS } from "@/data/siteData";

export interface SolutionsSectionProps extends SectionBaseProps {
  /** Small uppercase eyebrow above the heading. */
  label?: string;
  /** Section heading. */
  title?: string;
  /** Tab contents. Defaults to the six home-page solution categories. */
  solutions?: SolutionCategory[];
}

/**
 * Precision Fidelity Pass #18: What We Do (Solutions)
 * Pinned Scroll-Driven 6-Card Sequencer & 1-to-1 Left Tab Synchronization.
 */
export default function SolutionsSection(props: SolutionsSectionProps = {}) {
  const { cms } = useSiteCms();
  const cmsSol = cms.home.solutions;
  const hasExplicit = Boolean(props.label || props.title || props.solutions);

  const id = props.id ?? "solutions-section";
  const className = props.className;
  const label = props.label ?? cmsSol.label;
  const title = props.title ?? cmsSol.title;
  const solutions = (props.solutions ?? cmsSol.categories).filter((c) => c.visible !== false);

  const stage = useHomeSolutionsPortfolioStage();
  const [rawActiveTab, setActiveTab] = useState(0);
  const currentTab = stage?.inStage ? stage.activeSolutionTab : rawActiveTab;
  const activeTab = solutions.length > 0 ? Math.min(currentTab, solutions.length - 1) : 0;
  const sectionRef = useRef<HTMLElement>(null);
  const scrollTriggerRef = useRef<ScrollTriggerType | null>(null);
  const nearViewport = useNearViewport(sectionRef, "240px 0px");

  useEffect(() => {
    if (stage?.inStage) return;
    if (!nearViewport || typeof window === "undefined") return;
    if (window.innerWidth < 992) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;
    let refreshTimer: number | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 992px)", () => {
          if (!sectionRef.current) return;
          const total = solutions.length;
          const st = ScrollTrigger.create({
            id: "solutions-pin",
            trigger: sectionRef.current,
            pin: true,
            pinSpacing: true,
            start: "top top",
            end: "+=1100",
            scrub: 0.2,
            anticipatePin: 1,
            refreshPriority: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const step = Math.min(
                total - 1,
                Math.max(0, Math.floor(self.progress * total))
              );
              setActiveTab(step);
            },
          });
          scrollTriggerRef.current = st;

          return () => {
            st.kill();
            if (scrollTriggerRef.current === st) {
              scrollTriggerRef.current = null;
            }
          };
        });
      }, sectionRef);

      refreshTimer = window.setTimeout(() => {
        if (!cancelled) ScrollTrigger.refresh();
      }, 250);

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      if (refreshTimer !== undefined) window.clearTimeout(refreshTimer);
      revertFn?.();
    };
  }, [nearViewport, solutions.length, stage?.inStage]);

  const handleTabClick = (index: number) => {
    if (stage?.inStage) {
      stage.jumpToSolutionTab(index);
      return;
    }
    setActiveTab(index);
    if (typeof window !== "undefined" && window.innerWidth >= 992 && scrollTriggerRef.current) {
      const st = scrollTriggerRef.current;
      const targetProgress = (index + 0.5) / solutions.length;
      const targetScroll = st.start + targetProgress * (st.end - st.start);
      const lenis = (window as unknown as { lenis?: { scrollTo: (pos: number) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(targetScroll);
      } else {
        window.scrollTo({
          top: targetScroll,
          behavior: "smooth",
        });
      }
    }
  };

  if (!hasExplicit && (!cmsSol.visible || solutions.length === 0)) {
    return null;
  }

  return (
    <section ref={sectionRef} id={id} className={cx("section--solutions", className)}>
      <div className="solutions__inner">
        <div className="solutions__inner-head">
          <div className="heading_combined">
            <div className="heading_label fade-up-alt">
              <div className="body-smaller text-uppercase section-label">{label}</div>
            </div>
            <div className="max-w-760">
              <h2 className="title_regular">{title}</h2>
            </div>
          </div>
        </div>

        <div className="solutions__inner-content">
          {/* Desktop / Laptop (Pinned 6-Card Sequencer Stage) */}
          <div className="solutions__tabs w-tabs tf-solutions-desktop">
            {/* Left Tabs Nav (1-to-1 Sync with scroll progress) */}
            <div className="solutions__tabs-nav w-tab-menu" role="tablist">
              {solutions.map((item, index) => {
                const isActive = activeTab === index;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => handleTabClick(index)}
                    className={cx(
                      "solutions__tabs-nav-item w-inline-block w-tab-link",
                      isActive && "w--current is-active"
                    )}
                    style={{
                      background: "none",
                      border: "none",
                      textAlign: "left",
                      cursor: "pointer",
                      width: "100%",
                    }}
                    role="tab"
                    aria-selected={isActive}
                  >
                    <div className="solutions__tab-label">{item.name}</div>
                  </button>
                );
              })}
            </div>

            {/* Right Tab Content Panel (Animated 6-Card Sequencer Stage) */}
            <div className="solutions__tabs-content w-tab-content">
              {solutions.map((item, index) => {
                let stateClass = "is-future";
                if (activeTab === index) {
                  stateClass = "is-active";
                } else if (index < activeTab) {
                  stateClass = "is-past";
                }

                return (
                  <div
                    key={item.id}
                    className={cx(
                      "solutions__tabs-pane w-tab-pane",
                      stateClass
                    )}
                    role="tabpanel"
                    aria-hidden={activeTab !== index}
                  >
                    {(nearViewport || activeTab === index) && (
                      <div className="solutions__tabs-pane-content">
                        <div className="solutions__tabs-head">
                          <h3 className="heading-style-h3-24">{item.name}</h3>
                          <div className="cms-tag is-bigger">{item.tag}</div>
                          {item.description && (
                            <p className="text-color-gray-40">{item.description}</p>
                          )}
                        </div>

                        <ul
                          role="list"
                          className={`solutions__tabs-list ${
                            item.id === "digital-marketing"
                              ? "is-digital-marketing-list"
                              : item.isDetailed
                              ? "is-detailed-list"
                              : ""
                          }`}
                        >
                          {item.items.map((sub) => (
                            <li
                              key={sub.title}
                              className={`solutions__tabs-item ${
                                item.id === "digital-marketing"
                                  ? "is-digital-marketing-item"
                                  : item.isDetailed
                                  ? "is-detailed-item"
                                  : ""
                              }`}
                            >
                              <div className={item.isDetailed ? "font-semibold text-white" : ""}>
                                {sub.title}
                              </div>
                              {sub.desc && (
                                <p className="text-xs text-gray-300 mt-1 leading-relaxed opacity-90">
                                  {sub.desc}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet (Single-Line Auto-Swiping Horizontal Carousel) */}
          <div className="tf-solutions-mobile">
            <SolutionsMobileSlider solutions={solutions} />
          </div>
        </div>
      </div>
    </section>
  );
}
