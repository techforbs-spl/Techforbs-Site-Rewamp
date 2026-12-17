"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import { useNearViewport } from "@/hooks/useNearViewport";

export interface HomeSolutionsPortfolioContextValue {
  /** True when rendered inside the desktop sticky Solutions+Portfolio paired stage. */
  inStage: boolean;
  /** Controlled active Solutions tab driven by Phase 1 scroll progress on desktop. */
  activeSolutionTab: number;
  /** Jump scroll position directly to a Solutions tab index on desktop. */
  jumpToSolutionTab: (index: number) => void;
  /** Subscribe to Portfolio Phase-3 normalized scrub delta callbacks. */
  registerPortfolioScrub: (cb: (deltaProgress: number) => void) => () => void;
}

const HomeSolutionsPortfolioContext =
  createContext<HomeSolutionsPortfolioContextValue | null>(null);

export function useHomeSolutionsPortfolioStage() {
  return useContext(HomeSolutionsPortfolioContext);
}

/**
 * Coordinates What We Do (Solutions) and Portfolio inside a single desktop pinned stage:
 *  - Phase 1: What We Do stays crisply top-aligned (~530px) while Portfolio sits immediately
 *    below it with zero blank black space as tabs cycle 1 -> 6.
 *  - Phase 2: The pair glides smoothly upward until Portfolio reaches top: 0.
 *  - Phase 3: Portfolio scrolls 1-by-1 through projects before releasing cleanly to Testimonials.
 */
export default function HomeSolutionsPortfolioStage({
  children,
}: {
  children: React.ReactNode;
}) {
  const { cms, publishedPortfolioItems } = useSiteCms();
  const solCount = Math.max(
    1,
    cms.home.solutions.categories.filter((c) => c.visible !== false).length
  );
  const pfCount = Math.max(
    1,
    publishedPortfolioItems.filter((i) => i.visible !== false).length
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const moverRef = useRef<HTMLDivElement>(null);
  const nearViewport = useNearViewport(stageRef, "750px 0px");

  const [activeSolutionTab, setActiveSolutionTab] = useState(0);
  const activeSolutionTabRef = useRef(0);
  const stRef = useRef<{ start: number; end: number } | null>(null);
  const phase1FractionRef = useRef(0.32);
  const lastPfProgressRef = useRef(0);
  const pfCallbacksRef = useRef<Set<(delta: number) => void>>(new Set());

  const registerPortfolioScrub = useCallback((cb: (deltaProgress: number) => void) => {
    pfCallbacksRef.current.add(cb);
    return () => {
      pfCallbacksRef.current.delete(cb);
    };
  }, []);

  const jumpToSolutionTab = useCallback((index: number) => {
    setActiveSolutionTab(index);
    activeSolutionTabRef.current = index;
    if (typeof window === "undefined" || window.innerWidth < 992 || !stRef.current) return;
    const { start, end } = stRef.current;
    const p1 = phase1FractionRef.current;
    const targetProgress = ((index + 0.5) / Math.max(1, solCount)) * p1;
    const targetScroll = start + targetProgress * (end - start);
    const lenis = (window as unknown as { lenis?: { scrollTo: (pos: number) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(targetScroll);
    } else {
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  }, [solCount]);

  useEffect(() => {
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
      if (cancelled || !stageRef.current || !pinRef.current || !moverRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 992px)", () => {
          const pinEl = pinRef.current;
          const moverEl = moverRef.current;
          if (!pinEl || !moverEl) return;

          const getLayoutMetrics = () => {
            const solEl = moverEl.querySelector<HTMLElement>("#solutions-section");
            const solHeight = solEl ? solEl.offsetHeight : 540;
            const pinH = pinEl.clientHeight || window.innerHeight || 840;
            const moverH = moverEl.scrollHeight;
            const maxSlideY = Math.max(solHeight, moverH - pinH);
            const tailTravel = Math.max(0, maxSlideY - solHeight);

            const span1 = 960;
            const span2 = Math.max(380, Math.round(solHeight * 0.92));
            const span3 = Math.max(1700, Math.max(1, pfCount - 1) * 260);
            const span4 = tailTravel > 4 ? Math.max(240, Math.round(tailTravel * 0.95)) : 0;
            const total = span1 + span2 + span3 + span4;
            return {
              solHeight,
              maxSlideY,
              p1: span1 / total,
              p2: (span1 + span2) / total,
              p3: (span1 + span2 + span3) / total,
              total,
            };
          };

          lastPfProgressRef.current = 0;

          const st = ScrollTrigger.create({
            id: "solutions-portfolio-pin",
            trigger: pinEl,
            pin: true,
            pinSpacing: true,
            start: "top top",
            end: () => `+=${getLayoutMetrics().total}`,
            scrub: 0.25,
            anticipatePin: 1,
            refreshPriority: 1,
            invalidateOnRefresh: true,
            onRefresh: () => {
              phase1FractionRef.current = getLayoutMetrics().p1;
            },
            onUpdate: (self) => {
              const { solHeight, maxSlideY, p1, p2, p3 } = getLayoutMetrics();
              phase1FractionRef.current = p1;
              const prog = self.progress;

              if (prog <= p1) {
                moverEl.style.transform = "translate3d(0, 0px, 0)";
                const local = p1 > 0 ? prog / p1 : 0;
                const step = Math.min(
                  solCount - 1,
                  Math.max(0, Math.floor(local * solCount))
                );
                if (step !== activeSolutionTabRef.current) {
                  activeSolutionTabRef.current = step;
                  setActiveSolutionTab(step);
                }
                lastPfProgressRef.current = 0;
              } else if (prog <= p2) {
                if (activeSolutionTabRef.current !== solCount - 1) {
                  activeSolutionTabRef.current = solCount - 1;
                  setActiveSolutionTab(solCount - 1);
                }
                const slideT = (prog - p1) / Math.max(0.001, p2 - p1);
                const y = -slideT * solHeight;
                moverEl.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
                lastPfProgressRef.current = 0;
              } else if (prog <= p3) {
                moverEl.style.transform = `translate3d(0, ${(-solHeight).toFixed(1)}px, 0)`;
                const pfProg = (prog - p2) / Math.max(0.001, p3 - p2);
                const deltaP = pfProg - lastPfProgressRef.current;
                lastPfProgressRef.current = pfProg;
                if (Math.abs(deltaP) > 0.0003) {
                  pfCallbacksRef.current.forEach((cb) => cb(deltaP));
                }
              } else {
                if (lastPfProgressRef.current < 1) {
                  const finishDelta = 1 - lastPfProgressRef.current;
                  lastPfProgressRef.current = 1;
                  if (Math.abs(finishDelta) > 0.0003) {
                    pfCallbacksRef.current.forEach((cb) => cb(finishDelta));
                  }
                }
                const tailT = (prog - p3) / Math.max(0.001, 1 - p3);
                const tailTravel = Math.max(0, maxSlideY - solHeight);
                const y = -(solHeight + tailT * tailTravel);
                moverEl.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
              }
            },
          });

          stRef.current = st;
          phase1FractionRef.current = getLayoutMetrics().p1;

          let resizeDebounce: number | undefined;
          let prevMoverH = moverEl.scrollHeight;
          const ro =
            typeof ResizeObserver !== "undefined"
              ? new ResizeObserver(() => {
                  const nextH = moverEl.scrollHeight;
                  if (Math.abs(nextH - prevMoverH) > 4) {
                    prevMoverH = nextH;
                    if (resizeDebounce !== undefined) window.clearTimeout(resizeDebounce);
                    resizeDebounce = window.setTimeout(() => {
                      if (!cancelled) ScrollTrigger.refresh();
                    }, 120);
                  }
                })
              : null;
          ro?.observe(moverEl);

          return () => {
            ro?.disconnect();
            if (resizeDebounce !== undefined) window.clearTimeout(resizeDebounce);
            moverEl.style.transform = "";
            if (stRef.current === st) stRef.current = null;
            st.kill();
          };
        });
      }, stageRef);

      refreshTimer = window.setTimeout(() => {
        if (!cancelled) ScrollTrigger.refresh();
      }, 280);

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      if (refreshTimer !== undefined) window.clearTimeout(refreshTimer);
      revertFn?.();
    };
  }, [nearViewport, solCount, pfCount]);

  const ctxValue = useMemo(
    () => ({
      inStage: true,
      activeSolutionTab,
      jumpToSolutionTab,
      registerPortfolioScrub,
    }),
    [activeSolutionTab, jumpToSolutionTab, registerPortfolioScrub]
  );

  return (
    <HomeSolutionsPortfolioContext.Provider value={ctxValue}>
      <div
        ref={stageRef}
        className="tf-sp-stage"
        id="solutions-portfolio-stage"
      >
        <div ref={pinRef} className="tf-sp-pin">
          <div ref={moverRef} className="tf-sp-mover">
            {children}
          </div>
        </div>
      </div>
    </HomeSolutionsPortfolioContext.Provider>
  );
}
