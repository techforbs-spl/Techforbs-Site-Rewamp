"use client";

import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";
import { useNearViewport } from "@/hooks/useNearViewport";
import { cx, type SectionBaseProps } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";

const TOTAL_TEAM_IMAGES = 32;

const TEAM_CAROUSEL_IMAGES: readonly string[] = Array.from(
  { length: TOTAL_TEAM_IMAGES },
  (_, idx) => `/Our-Team-Caraousal/team-${String(idx + 1).padStart(2, "0")}.webp`
);

type SlotKey = "2a" | "2b" | "3" | "4" | "5a" | "5b";
type SlotIndexMap = Record<SlotKey, number>;

const INITIAL_SLOTS: SlotIndexMap = {
  "2a": 0,
  "3": 1,
  "4": 2,
  "5a": 3,
  "2b": 4,
  "5b": 5,
};

function buildSequence(startFrom: number, total: number): number[] {
  const arr: number[] = [];
  for (let i = startFrom; i < total; i += 1) {
    arr.push(i);
  }
  return arr;
}

function prefetchImage(src: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  return new Promise((resolve) => {
    const img = new window.Image();
    const finish = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => undefined).finally(resolve);
      } else {
        resolve();
      }
    };
    img.onload = finish;
    img.onerror = () => resolve();
    img.src = src;
    if (img.complete) finish();
  });
}

function CrossfadeTeamPic({
  src,
  alt,
  loading = "lazy",
}: {
  src: string;
  alt: string;
  loading?: "eager" | "lazy";
}) {
  const [baseSrc, setBaseSrc] = useState(src);
  const [topLayer, setTopLayer] = useState<{
    src: string;
    key: number;
    visible: boolean;
  } | null>(null);
  const settledSrcRef = useRef(src);
  const layerKeyRef = useRef(0);

  useEffect(() => {
    if (src === settledSrcRef.current) return;
    let cancelled = false;
    let clearTimer: number | null = null;
    let raf1: number | null = null;
    let raf2: number | null = null;

    prefetchImage(src).then(() => {
      if (cancelled) return;
      const outgoing = settledSrcRef.current;
      settledSrcRef.current = src;
      layerKeyRef.current += 1;
      const nextKey = layerKeyRef.current;

      setBaseSrc(outgoing);
      setTopLayer({ src, key: nextKey, visible: false });

      // Double-rAF ensures the browser paints opacity: 0 before transitioning to 1
      raf1 = window.requestAnimationFrame(() => {
        if (cancelled) return;
        raf2 = window.requestAnimationFrame(() => {
          if (cancelled) return;
          setTopLayer((cur) =>
            cur && cur.key === nextKey ? { ...cur, visible: true } : cur
          );
        });
      });

      clearTimer = window.setTimeout(() => {
        if (cancelled) return;
        setBaseSrc(src);
        setTopLayer((cur) => (cur && cur.key === nextKey ? null : cur));
      }, 600);
    });

    return () => {
      cancelled = true;
      if (raf1 !== null) window.cancelAnimationFrame(raf1);
      if (raf2 !== null) window.cancelAnimationFrame(raf2);
      if (clearTimer !== null) window.clearTimeout(clearTimer);
    };
  }, [src]);

  return (
    <div className="team__grid_pic">
      <img
        loading={loading}
        decoding="async"
        width={480}
        height={360}
        alt={alt}
        title={alt}
        src={baseSrc}
        className="team__grid_img tf-team-img-layer is-base"
      />
      {topLayer && (
        <img
          key={topLayer.key}
          loading="lazy"
          decoding="async"
          width={480}
          height={360}
          alt={alt}
          title={alt}
          src={topLayer.src}
          className={cx(
            "team__grid_img tf-team-img-layer",
            topLayer.visible ? "is-entering-active" : "is-entering"
          )}
        />
      )}
    </div>
  );
}

export interface TeamSectionProps extends SectionBaseProps {
  /** Small uppercase eyebrow above the heading. */
  label?: string;
  /** Heading text before the circled words. */
  headingPrefix?: string;
  /** Words wrapped by the hand-drawn circle. */
  headingHighlight?: string;
  /** Line under the photo grid. */
  caption?: string;
  /** Pull quote under the caption. */
  quote?: string;
}

/**
 * "Our Team" — circled heading over a photo grid that cycles through layout
 * states and steps sequentially through all 32 team photos without repeats
 * until every photo has been displayed once.
 */
export default function TeamSection(props: TeamSectionProps = {}) {
  const { cms } = useSiteCms();
  const cmsTeam = cms.home.team;
  const hasExplicit = Boolean(
    props.label || props.headingPrefix || props.headingHighlight || props.caption || props.quote
  );

  const id = props.id ?? "team-section";
  const className = props.className;
  const label = props.label ?? cmsTeam.label;
  const headingPrefix = props.headingPrefix ?? cmsTeam.headingPrefix;
  const headingHighlight = props.headingHighlight ?? cmsTeam.headingHighlight;
  const caption = props.caption ?? cmsTeam.caption;
  const quote = props.quote ?? cmsTeam.quote;

  const gallery = useMemo(() => {
    const activeImages = cmsTeam.images
      .filter((img) => img.visible !== false)
      .map((img) => img.src);
    return activeImages.length > 0 ? activeImages : [...TEAM_CAROUSEL_IMAGES];
  }, [cmsTeam.images]);
  const totalPhotos = gallery.length;

  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const ovalPathRef = useRef<SVGPathElement | null>(null);

  const [slots, setSlots] = useState<SlotIndexMap>(INITIAL_SLOTS);
  const slotsRef = useRef<SlotIndexMap>(INITIAL_SLOTS);
  const queueRef = useRef<number[]>(buildSequence(Math.min(6, totalPhotos), totalPhotos));
  const nearViewport = useNearViewport(sectionRef, "900px 0px");

  const getPhoto = (idx: number) => gallery[((idx % totalPhotos) + totalPhotos) % totalPhotos];

  const advanceSlot = useCallback(
    (slotKey: SlotKey) => {
      if (totalPhotos <= 1) return;
      const currentSlots = slotsRef.current;
      const activeOtherValues = new Set(
        (Object.entries(currentSlots) as [SlotKey, number][])
          .filter(([k]) => k !== slotKey)
          .map(([, v]) => v % totalPhotos)
      );

      if (queueRef.current.length === 0) {
        queueRef.current = buildSequence(0, totalPhotos);
      }

      let pickPos = queueRef.current.findIndex((idx) => !activeOtherValues.has(idx));
      if (pickPos === -1) {
        queueRef.current = buildSequence(0, totalPhotos);
        pickPos = queueRef.current.findIndex((idx) => !activeOtherValues.has(idx));
        if (pickPos === -1) pickPos = 0;
      }

      const [nextImgIdx] = queueRef.current.splice(pickPos, 1);
      const safeIdx = typeof nextImgIdx === "number" ? nextImgIdx : 0;
      const updated: SlotIndexMap = { ...currentSlots, [slotKey]: safeIdx };
      slotsRef.current = updated;
      setSlots(updated);

      const upcoming = queueRef.current.slice(0, 4);
      for (const idx of upcoming) {
        if (gallery[idx]) void prefetchImage(gallery[idx]);
      }
    },
    [gallery, totalPhotos]
  );

  useEffect(() => {
    if (!nearViewport) return;
    for (let i = 4; i < Math.min(16, totalPhotos); i += 1) {
      if (gallery[i]) void prefetchImage(gallery[i]);
    }
  }, [nearViewport, gallery, totalPhotos]);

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
          ".team__animation .heading_combined",
          { y: 18 },
          {
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );

        if (ovalPathRef.current) {
          const path = ovalPathRef.current;
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });

          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: path,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
        }

        const classMods = [
          "state_v0_mod",
          "state_v1_mod",
          "state_v2_mod",
          "state_v3_mod",
          "state_v4_mod",
          "state_v5_mod",
        ];
        const STEP_SECONDS = 1.7;
        const mm = gsap.matchMedia();

        mm.add("(min-width: 992px)", () => {
          const items = gridRef.current?.querySelectorAll<HTMLElement>(".team__grid_item");
          if (!items || !items.length) return;

          let curClassIndex = 0;
          let delayedCall: gsap.core.Tween | null = null;
          let stopAnim = false;
          const pendingTimeouts: number[] = [];

          const scheduleTimeout = (fn: () => void, ms: number) => {
            const id = window.setTimeout(() => {
              if (!stopAnim) fn();
            }, ms);
            pendingTimeouts.push(id);
          };

          items.forEach((item) => {
            classMods.forEach((c) => item.classList.remove(c));
            item.classList.add(classMods[0]);
          });

          function changeGridClass(item: HTMLElement, prevIdx: number, nextIdx: number) {
            item.classList.remove(classMods[prevIdx]);
            item.classList.add(classMods[nextIdx]);
          }

          function nextState() {
            if (stopAnim) return;
            const prevIdx = curClassIndex;
            const nextIdx = (curClassIndex + 1) % classMods.length;
            items?.forEach((item) => changeGridClass(item, prevIdx, nextIdx));
            curClassIndex = nextIdx;

            if (nextIdx === 1) {
              scheduleTimeout(() => advanceSlot("2a"), 960);
            } else if (nextIdx === 2) {
              advanceSlot("3");
            } else if (nextIdx === 3) {
              advanceSlot("4");
              scheduleTimeout(() => {
                advanceSlot("5a");
                advanceSlot("2b");
              }, 960);
            } else if (nextIdx === 4) {
              advanceSlot("3");
            } else if (nextIdx === 5) {
              advanceSlot("2a");
              advanceSlot("4");
              scheduleTimeout(() => advanceSlot("5b"), 960);
            } else if (nextIdx === 0) {
              advanceSlot("5a");
              advanceSlot("3");
            }

            delayedCall = gsap.delayedCall(STEP_SECONDS, nextState);
          }

          delayedCall = gsap.delayedCall(STEP_SECONDS, nextState);

          return () => {
            stopAnim = true;
            if (delayedCall) delayedCall.kill();
            for (const id of pendingTimeouts) window.clearTimeout(id);
          };
        });

        mm.add("(max-width: 991px)", () => {
          const items = gridRef.current?.querySelectorAll<HTMLElement>(".team__grid_item");
          if (items) {
            items.forEach((item) => {
              classMods.forEach((c) => item.classList.remove(c));
              item.classList.add(classMods[0]);
            });
          }

          if (slotsRef.current === INITIAL_SLOTS) {
            queueRef.current = buildSequence(Math.min(4, totalPhotos), totalPhotos);
          }

          const mobileOrder: SlotKey[] = ["2a", "3", "4", "5a"];
          let step = 0;
          const intervalId = window.setInterval(() => {
            advanceSlot(mobileOrder[step % mobileOrder.length]);
            step += 1;
          }, 1700);

          return () => {
            window.clearInterval(intervalId);
          };
        });
      }, sectionRef);

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, [nearViewport, advanceSlot, totalPhotos]);

  if (!hasExplicit && !cmsTeam.visible) {
    return null;
  }

  return (
    <section ref={sectionRef} id={id} className={cx("section--team", className)}>
      <div className="section__pattern team__pattern w-embed" aria-hidden="true">
        <img
          src="/images/patterns/team-pattern.svg"
          width={1096}
          height={986}
          loading="lazy"
          decoding="async"
          alt="Our team section geometric pattern"
          title="Our team section geometric pattern"
          style={{ width: "68.5rem", height: "61.625rem", maxWidth: "none", display: "block" }}
        />
      </div>

      <div className="container">
        <div className="team__animation">
          <div className="heading_combined">
            <div className="heading_label fade-up-alt">
              <div className="body-smaller text-uppercase section-label">{label}</div>
            </div>
            <div className="team__heading-title">
              <h2 className="title_regular">
                {headingPrefix}{" "}
                <span className="team-circle-wrap relative inline-block text-[#00e5ff] px-2 py-0.5 whitespace-nowrap">
                  {headingHighlight}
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
                        ref={ovalPathRef}
                        d="M316.771 87C405.472 79.7966 451 58.571 451 43.7797C451 20.7054 350.488 2 226.5 2C102.512 2 2.00001 20.7054 2.00001 43.7797C2.00001 66.8539 102.512 85.5593 226.5 85.5593C268.367 85.5593 324.621 81.9576 362.299 71.8729"
                        stroke="#00e5ff"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h2>
            </div>
          </div>

          <div className="team__lottieanim">
            <div className="team__grid__wrap">
              <div className="w-dyn-list">
                <div ref={gridRef} role="list" className="team__grid w-dyn-items">
                  {/* Grid Item 1: Blue accent block */}
                  <div role="listitem" className="team__grid_item state_v0_mod w-dyn-item">
                    <div className="team__grid_pic_wrap" />
                  </div>

                  {/* Grid Item 2: Dynamic Team Photos 2a & 2b (with diagonal clip-path wipe) */}
                  <div role="listitem" className="team__grid_item state_v0_mod w-dyn-item">
                    <div className="team__grid_pic_wrap">
                      <CrossfadeTeamPic
                        src={getPhoto(slots["2a"])}
                        alt="TechForbs Engineering Team"
                        loading={nearViewport ? "eager" : "lazy"}
                      />
                      <CrossfadeTeamPic
                        src={getPhoto(slots["2b"])}
                        alt="TechForbs Team Discussion"
                        loading={nearViewport ? "eager" : "lazy"}
                      />
                    </div>
                  </div>

                  {/* Grid Item 3: Dynamic Team Photo Slot 3 */}
                  <div role="listitem" className="team__grid_item state_v0_mod w-dyn-item">
                    <div className="team__grid_pic_wrap">
                      <CrossfadeTeamPic
                        src={getPhoto(slots["3"])}
                        alt="TechForbs Developers Collaborating"
                        loading={nearViewport ? "eager" : "lazy"}
                      />
                    </div>
                  </div>

                  {/* Grid Item 4: Dynamic Center Team Photo Slot 4 */}
                  <div role="listitem" className="team__grid_item state_v0_mod w-dyn-item">
                    <div className="team__grid_pic_wrap">
                      <CrossfadeTeamPic
                        src={getPhoto(slots["4"])}
                        alt="TechForbs Team Culture"
                        loading={nearViewport ? "eager" : "lazy"}
                      />
                    </div>
                  </div>

                  {/* Grid Item 5: Dynamic Team Photos 5a & 5b (with diagonal clip-path wipe) */}
                  <div role="listitem" className="team__grid_item state_v0_mod w-dyn-item">
                    <div className="team__grid_pic_wrap">
                      <CrossfadeTeamPic
                        src={getPhoto(slots["5a"])}
                        alt="TechForbs Solution Architects"
                        loading={nearViewport ? "eager" : "lazy"}
                      />
                      <CrossfadeTeamPic
                        src={getPhoto(slots["5b"])}
                        alt="TechForbs Studio Life"
                        loading={nearViewport ? "eager" : "lazy"}
                      />
                    </div>
                  </div>

                  {/* Grid Item 6: Invisible spacer */}
                  <div role="listitem" className="team__grid_item state_v0_mod w-dyn-item">
                    <div className="team__grid_pic_wrap w-condition-invisible" />
                  </div>

                  {/* Grid Item 7: Blue accent block */}
                  <div role="listitem" className="team__grid_item state_v0_mod w-dyn-item">
                    <div className="team__grid_pic_wrap" />
                  </div>
                </div>
              </div>
            </div>

            <div className="team__lottieanim-caption">
              <p className="color-white-70">{caption}</p>
              <p className="body-bigger our-team-quote">{quote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
