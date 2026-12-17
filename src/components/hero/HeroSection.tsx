"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { cx, type SectionBaseProps } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import {
  HERO_SCATTER_CHARS,
  buildSourceScatterLookup,
  scrambleSingleChar,
} from "./scatterLetters";

const Hero3DCanvas = dynamic(() => import("./Hero3DCanvas"), { ssr: false });

const DEFAULT_WORDS: [string, string, string] = ["Stores", "built", "to"];
const DEFAULT_ROTATING_WORDS = ["sell.", "scale.", "convert.", "win."];

function HeroShopifyPoster() {
  return (
    <div
      className="hero__3d-wrapper hero-poster-float"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        paddingBottom: "8%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      aria-hidden="true"
    >
      <div
        style={{
          position: "absolute",
          width: "clamp(260px, 65vw, 320px)",
          height: "clamp(260px, 65vw, 320px)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0, 229, 255, 0.16) 0%, rgba(0, 119, 255, 0.08) 45%, transparent 72%)",
          pointerEvents: "none",
        }}
      />
      <svg
        width="230"
        height="230"
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: "clamp(195px, 52vw, 245px)",
          height: "auto",
          transform: "perspective(640px) rotateY(-14deg) rotateX(4deg)",
        }}
      >
        <path
          d="M46.3675 10.9967C46.329 10.7167 46.0837 10.5618 45.881 10.5447C45.6786 10.5278 41.3965 10.2104 41.3965 10.2104C41.3965 10.2104 38.4226 7.25796 38.0962 6.93117C37.7696 6.60457 37.1317 6.70391 36.8841 6.77678C36.8477 6.78752 36.2344 6.97681 35.2199 7.29076C34.2264 4.43207 32.4732 1.80506 29.3888 1.80506C29.3036 1.80506 29.216 1.80851 29.1283 1.8135C28.2511 0.653414 27.1645 0.149414 26.2259 0.149414C19.0408 0.149414 15.6082 9.13147 14.5319 13.6959C11.7399 14.561 9.75654 15.176 9.5032 15.2556C7.94479 15.7445 7.8955 15.7936 7.69087 17.262C7.53687 18.3738 3.45923 49.9081 3.45923 49.9081L35.2331 55.8614L52.4493 52.137C52.4493 52.137 46.4055 11.2767 46.3675 10.9967Z"
          fill="#6E9434"
        />
        <path
          d="M45.8812 10.5448C45.6789 10.5279 41.3968 10.2105 41.3968 10.2105C41.3968 10.2105 38.4228 7.25802 38.0964 6.93123C37.9743 6.80964 37.8095 6.74731 37.6373 6.72046L35.2349 55.861L52.4495 52.137C52.4495 52.137 46.4057 11.2768 46.3677 10.9968C46.3292 10.7168 46.0839 10.5618 45.8812 10.5448Z"
          fill="#456C2C"
        />
        <path
          d="M29.3889 20.0573L27.266 26.3719C27.266 26.3719 25.4061 25.3792 23.1263 25.3792C19.7839 25.3792 19.6157 27.4767 19.6157 28.0053C19.6157 30.8893 27.1335 31.9943 27.1335 38.7496C27.1335 44.0644 23.7626 47.4867 19.2174 47.4867C13.7631 47.4867 10.9739 44.0922 10.9739 44.0922L12.4343 39.267C12.4343 39.267 15.3014 41.7285 17.7207 41.7285C19.3016 41.7285 19.9446 40.4839 19.9446 39.5744C19.9446 35.8125 13.7769 35.6447 13.7769 29.463C13.7769 24.2602 17.5113 19.2253 25.0494 19.2253C27.954 19.2253 29.3889 20.0573 29.3889 20.0573Z"
          fill="#EAEAEA"
        />
      </svg>
    </div>
  );
}

export interface HeroSectionProps extends SectionBaseProps {
  /** Static headline fragments: words[0] = "Stores", words[1] = "built", words[2] = "to" */
  words?: [string, string, string];
  /** Accent words cycled through: sell., scale., convert., win. */
  rotatingWords?: string[];
  /** How long each rotating word is held, in ms. */
  rotateInterval?: number;
  /** Screen-reader headline. */
  srHeadline?: string;
  /** Faceted background artwork behind the 3D stage. */
  backgroundImage?: string;
  /** Alt text for the background artwork. */
  backgroundAlt?: string;
  /** Supporting manifesto paragraph under the heading. */
  supportingText?: string;
  /** Optional mobile CTA target. */
  ctaHref?: string;
  /** Whether this hero plays the navbar's slide-down entrance. */
  animateHeader?: boolean;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function findActiveHeaderLogoImg(headerLogoLink: Element | null): HTMLImageElement | null {
  if (!headerLogoLink) return null;
  const desktopImg = headerLogoLink.querySelector<HTMLImageElement>(".header__logo-image--desktop");
  const mobileImg = headerLogoLink.querySelector<HTMLImageElement>(".header__logo-image--mobile");
  if (typeof window !== "undefined") {
    return (window.innerWidth > 991 ? desktopImg ?? mobileImg : mobileImg ?? desktopImg) ??
      headerLogoLink.querySelector<HTMLImageElement>("img");
  }
  return desktopImg ?? mobileImg ?? headerLogoLink.querySelector<HTMLImageElement>("img");
}

/**
 * Home Hero:
 *  - Blueprint TechForbs logo drawing at center -> smooth curved flight docking into existing Navbar logo
 *  - Classic Polygonal Shopify Hero (`Stores built / to [rotating word]`) + Interactive 3D bag on pedestal
 *  - Manifesto statement whose selected single letters scramble cleanly into Section 2 (`WhoWeBuildFor`)
 */
export default function HeroSection(props: HeroSectionProps = {}) {
  const { cms } = useSiteCms();
  const cmsHero = cms.home.hero;
  const navCfg = cms.navbar;
  const hasExplicit = Boolean(props.words || props.rotatingWords || props.backgroundImage);

  const id = props.id;
  const className = props.className;
  const words: [string, string, string] = props.words ?? [
    cmsHero.word1 || DEFAULT_WORDS[0],
    cmsHero.word2 || DEFAULT_WORDS[1],
    cmsHero.word3 || DEFAULT_WORDS[2],
  ];
  const rotatingWords =
    props.rotatingWords ??
    (cmsHero.rotatingWords.length > 0 ? cmsHero.rotatingWords : DEFAULT_ROTATING_WORDS);
  const rotateInterval = props.rotateInterval ?? cmsHero.rotateInterval ?? 2400;
  const srHeadline = props.srHeadline ?? cmsHero.srHeadline;
  const backgroundImage =
    props.backgroundImage ??
    cmsHero.backgroundImage ??
    "/images/hero/hero-section-image-extended.webp";
  const mobileBackgroundImage =
    cmsHero.mobileBackgroundImage ?? "/images/hero/hero-section-mobile.webp";
  const backgroundAlt =
    props.backgroundAlt ?? cmsHero.backgroundAlt ?? "TechForbs: Stores built to convert";
  const supportingText =
    props.supportingText ??
    cmsHero.supportingText ??
    "Scale your e-commerce platform with precision engineering, headless Shopify architectures, and enterprise development.";
  const animateHeader = props.animateHeader ?? true;

  const desktopFlightLogoSrc =
    navCfg.logoDesktop || "/images/brand/techforbs-logo-white.webp";
  const mobileFlightLogoSrc =
    !navCfg.logoMobile || navCfg.logoMobile === "/images/brand/techforbs-emblem.webp"
      ? "/images/brand/techforbs-horizontal-mobile-white.png"
      : navCfg.logoMobile;

  const sectionRef = useRef<HTMLElement>(null);
  const leftBlockRef = useRef<HTMLDivElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const canvasSlotRef = useRef<HTMLDivElement>(null);

  const introBackdropRef = useRef<HTMLDivElement>(null);
  const introRigRef = useRef<HTMLDivElement>(null);
  const introStrokeTRef = useRef<SVGPathElement>(null);
  const introStrokeFRef = useRef<SVGPathElement>(null);
  const introFillGroupRef = useRef<SVGGElement>(null);
  const introGlossyImgRef = useRef<HTMLImageElement>(null);
  const introGuidesRef = useRef<SVGGElement>(null);

  const flightLogoRef = useRef<HTMLDivElement>(null);
  const flightEmblemRef = useRef<HTMLImageElement>(null);
  const flightWordmarkRef = useRef<HTMLImageElement>(null);

  const textFlightLayerRef = useRef<HTMLDivElement>(null);
  const flightTokenRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const [wordIndex, setWordIndex] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);
  const [enable3D, setEnable3D] = useState(false);
  const [is3DReady, setIs3DReady] = useState(false);
  const is3DReadyRef = useRef(false);
  const [useFallbackPoster, setUseFallbackPoster] = useState(false);
  const flightWordmarkSrc = desktopFlightLogoSrc;

  const wordCount = rotatingWords.length;

  // Kinetic rotating word cycle
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (wordCount < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let swap: ReturnType<typeof setTimeout> | undefined;
    const timer = setInterval(() => {
      setWordVisible(false);
      swap = setTimeout(() => {
        setWordIndex((i) => (i + 1) % wordCount);
        setWordVisible(true);
      }, 260);
    }, rotateInterval);

    return () => {
      clearInterval(timer);
      if (swap) clearTimeout(swap);
    };
  }, [wordCount, rotateInterval]);

  // Mount Three.js 3D Shopify model cleanly after opening reveal & idle settle (zero TBT during first paint)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof window.WebGLRenderingContext !== "function"
    ) {
      const id = window.setTimeout(() => setUseFallbackPoster(true), 0);
      return () => window.clearTimeout(id);
    }

    const immediate = window.scrollY > 100;
    const isMobile = window.innerWidth <= 991;
    let mounted3D = false;
    let idleId = 0;

    const trigger3D = () => {
      if (mounted3D) return;
      mounted3D = true;
      setEnable3D(true);
    };

    const schedule3D = () => {
      const winWithIdle = window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof winWithIdle.requestIdleCallback === "function") {
        idleId = winWithIdle.requestIdleCallback(trigger3D, { timeout: 600 });
      } else {
        trigger3D();
      }
    };

    const delayMs = immediate ? 0 : isMobile ? 2800 : 1050;
    const t = window.setTimeout(schedule3D, delayMs);

    const onUserEngage = () => trigger3D();
    if (!immediate) {
      window.addEventListener("touchstart", onUserEngage, { once: true, passive: true });
      window.addEventListener("pointerdown", onUserEngage, { once: true, passive: true });
      window.addEventListener("wheel", onUserEngage, { once: true, passive: true });
    }

    return () => {
      window.clearTimeout(t);
      const winWithIdle = window as unknown as { cancelIdleCallback?: (id: number) => void };
      if (idleId && typeof winWithIdle.cancelIdleCallback === "function") {
        winWithIdle.cancelIdleCallback(idleId);
      }
      window.removeEventListener("touchstart", onUserEngage);
      window.removeEventListener("pointerdown", onUserEngage);
      window.removeEventListener("wheel", onUserEngage);
    };
  }, []);

  // Fallback only if WebGL fails to initialize within 4.5s
  useEffect(() => {
    if (!enable3D || is3DReadyRef.current) return;
    const safetyTimer = window.setTimeout(() => {
      if (!is3DReadyRef.current) {
        setUseFallbackPoster(true);
      }
    }, 4500);
    return () => window.clearTimeout(safetyTimer);
  }, [enable3D]);

  // Master Opening Sequence (Logo Creation -> Smooth Flight into Navbar Header) + Section 2 Letter Scatter
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loadedScrolled =
      typeof window !== "undefined" &&
      (window.scrollY > 100 || new URLSearchParams(window.location.search).has("scrollY"));

    let cancelled = false;
    let cleanupScatter: (() => void) | undefined;
    let flightRaf = 0;
    const timers: number[] = [];
    const anims: Animation[] = [];

    const root = sectionRef.current;
    if (!root) return;

    const header = animateHeader ? (document.querySelector(".header") as HTMLElement | null) : null;
    const headerLogoLink = document.querySelector(".header__logo");
    const activeLogoImg = findActiveHeaderLogoImg(headerLogoLink);
    const premeasuredLogoRect = activeLogoImg?.getBoundingClientRect();

    const heroStage = root.querySelector<HTMLElement>(".hero__content-top");
    const heroGradient = root.querySelector<HTMLElement>(".hero__gradient");
    const leftBlock = leftBlockRef.current;
    const manifesto = manifestoRef.current;
    const canvasSlot = canvasSlotRef.current;
    const buildForLeft = document.querySelector("[data-hero-text-dock]") as HTMLElement | null;

    const introBackdrop = introBackdropRef.current;
    const introRig = introRigRef.current;
    const strokeT = introStrokeTRef.current;
    const strokeF = introStrokeFRef.current;
    const fillGroup = introFillGroupRef.current;
    const glossyImg = introGlossyImgRef.current;
    const guides = introGuidesRef.current;
    const flightLogo = flightLogoRef.current;
    const flightEmblem = flightEmblemRef.current;
    const flightWordmark = flightWordmarkRef.current;
    if (flightWordmark) {
      flightWordmark.src = window.innerWidth <= 991 ? mobileFlightLogoSrc : desktopFlightLogoSrc;
    }

    let cachedSrcFont = 20;
    let cachedDestFont = 52;
    let cachedDestFamily = "inherit";
    let cachedDestWeight = "600";

    const refreshScatterStyleCache = () => {
      if (!manifesto || !buildForLeft) return;
      const firstSrc = manifesto.querySelector<HTMLElement>("[data-hero-src-char]");
      const firstDest = buildForLeft.querySelector<HTMLElement>("[data-bf-char]");
      if (firstSrc) {
        cachedSrcFont = parseFloat(window.getComputedStyle(firstSrc).fontSize) || 20;
      }
      if (firstDest) {
        const destStyle = window.getComputedStyle(firstDest);
        cachedDestFont = parseFloat(destStyle.fontSize) || 52;
        cachedDestFamily = destStyle.fontFamily;
        cachedDestWeight = destStyle.fontWeight;
      }
    };

    const updateTextScatter = (p: number) => {
      const textLayer = textFlightLayerRef.current;
      if (!textLayer || !manifesto || !buildForLeft) return;

      const curVw = window.innerWidth;
      const isMobileLayout = curVw <= 991;
      const staticPieces = manifesto.querySelectorAll<HTMLElement>(".hero-br-fade");
      const srcChars = manifesto.querySelectorAll<HTMLElement>("[data-hero-src-char]");
      const destChars = buildForLeft.querySelectorAll<HTMLElement>("[data-bf-char]");

      if (prefersReducedMotion || p <= 0.015 || p >= 0.96) {
        textLayer.style.opacity = "0";
        manifesto.style.opacity = p <= 0.035 || prefersReducedMotion ? "1" : "0";
        staticPieces.forEach((el) => { el.style.opacity = "1"; });
        srcChars.forEach((el) => { el.style.opacity = "1"; });
        const sec2Visible = prefersReducedMotion || p >= 0.91;
        buildForLeft.style.opacity = sec2Visible ? "1" : "0";
        destChars.forEach((el) => { el.style.opacity = sec2Visible ? "1" : "0"; });
        return;
      }

      const measurements: Array<{
        seed: (typeof HERO_SCATTER_CHARS)[number];
        idx: number;
        flightChar: HTMLSpanElement;
        destChar: HTMLElement;
        srcRect: DOMRect;
        destRect: DOMRect;
      }> = [];

      for (let idx = 0; idx < HERO_SCATTER_CHARS.length; idx++) {
        const seed = HERO_SCATTER_CHARS[idx];
        const flightChar = flightTokenRefs.current[seed.id];
        const srcChar = manifesto.querySelector<HTMLElement>(`[data-hero-src-char="${seed.id}"]`);
        const destChar = buildForLeft.querySelector<HTMLElement>(`[data-bf-char="${seed.id}"]`);
        if (!flightChar || !srcChar || !destChar) continue;
        measurements.push({
          seed, idx, flightChar, destChar,
          srcRect: srcChar.getBoundingClientRect(),
          destRect: destChar.getBoundingClientRect(),
        });
      }

      manifesto.style.opacity = "1";
      const restFade = 1 - clamp01((p - 0.015) / 0.14);
      staticPieces.forEach((el) => { el.style.opacity = restFade.toFixed(3); });
      srcChars.forEach((el) => { el.style.opacity = "0"; });

      const sec2BaseOpacity = clamp01((p - 0.35) / 0.38);
      buildForLeft.style.opacity = sec2BaseOpacity.toFixed(3);
      textLayer.style.opacity = "1";

      const srcFont = cachedSrcFont;
      const destFont = cachedDestFont;
      const targetScale = destFont / Math.max(1, srcFont);
      const mobileSpreadScale = isMobileLayout ? Math.max(0.42, (curVw - 64) / 520) : 1;

      for (const { seed, idx, flightChar, destChar, srcRect, destRect } of measurements) {
        const tokT = clamp01((p - 0.04 + seed.timeOffset) / 0.84);
        const docked = tokT >= 0.94;
        destChar.style.opacity = docked ? "1" : "0";
        if (docked) {
          flightChar.style.opacity = "0";
          continue;
        }
        if (srcRect.width <= 0 || destRect.width <= 0) {
          flightChar.style.opacity = "0";
          continue;
        }
        flightChar.style.opacity = "1";
        const ease = easeInOutCubic(tokT);
        const baseX = srcRect.left + (destRect.left - srcRect.left) * ease;
        const baseY = srcRect.top + (destRect.top - srcRect.top) * ease;
        const scatter = Math.pow(Math.sin(tokT * Math.PI), 0.85);
        const rawOffsetX = isMobileLayout ? (seed.randX - 160) * mobileSpreadScale : seed.randX;
        const rawOffsetY = isMobileLayout ? seed.randY * 0.65 : seed.randY;
        const curX = Math.max(12, Math.min(curVw - 28, baseX + rawOffsetX * scatter));
        const curY = baseY + rawOffsetY * scatter;
        const curRot = seed.randRot * scatter;
        const baseScale = 1 + (targetScale - 1) * ease;
        const curScale = baseScale * (1 + (seed.randScale - 1) * scatter);

        const activeChar = scrambleSingleChar(seed.char, tokT, idx);
        if (flightChar.textContent !== activeChar) flightChar.textContent = activeChar;

        if (scatter > 0.2 && tokT < 0.78) {
          flightChar.style.color = "#00e5ff";
          flightChar.style.textShadow = "0 0 18px rgba(0, 229, 255, 0.55)";
        } else {
          flightChar.style.color = "#ffffff";
          flightChar.style.textShadow = "none";
        }
        flightChar.style.fontFamily = cachedDestFamily;
        flightChar.style.fontWeight = cachedDestWeight;
        flightChar.style.fontSize = `${srcFont.toFixed(1)}px`;
        flightChar.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) rotate(${curRot.toFixed(2)}deg) scale(${curScale.toFixed(4)})`;
      }
    };

    let scatterLoading = false;
    let scatterTrigger: { progress: number; kill: () => void } | null = null;
    const setupScatterScroll = () => {
      if (scatterTrigger || scatterLoading || cancelled) return;
      scatterLoading = true;
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ default: gsap }, { ScrollTrigger }]) => {
          if (cancelled || !root) return;
          gsap.registerPlugin(ScrollTrigger);
          refreshScatterStyleCache();
          const st = ScrollTrigger.create({
            trigger: root,
            start: "top top",
            end: () =>
              `+=${Math.round(Math.max(380, root.offsetHeight * (window.innerWidth <= 991 ? 0.78 : 0.86)))}`,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateTextScatter(self.progress),
            onRefresh: (self) => {
              refreshScatterStyleCache();
              updateTextScatter(self.progress);
            },
          });
          scatterTrigger = st;
          updateTextScatter(st.progress);
          if (window.scrollY >= root.offsetHeight * 0.96 && st.progress < 0.95) {
            updateTextScatter(1);
          }
          cleanupScatter = () => st.kill();
        }
      );
    };

    const onEarlyScrollStart = () => {
      setupScatterScroll();
    };
    window.addEventListener("scroll", onEarlyScrollStart, { once: true, passive: true });
    window.addEventListener("wheel", onEarlyScrollStart, { once: true, passive: true });
    window.addEventListener("touchmove", onEarlyScrollStart, { once: true, passive: true });

    const handlePassiveScroll = () => {
      if (window.scrollY >= root.offsetHeight * 0.96) {
        setupScatterScroll();
        if (!scatterTrigger || scatterTrigger.progress < 0.95) {
          updateTextScatter(1);
        }
      }
    };
    window.addEventListener("scroll", handlePassiveScroll, { passive: true });

    if (prefersReducedMotion || loadedScrolled) {
      setupScatterScroll();
      document.documentElement.removeAttribute("data-hero-intro");
      if (introBackdrop) { introBackdrop.style.display = "none"; introBackdrop.style.opacity = "0"; }
      if (introRig) { introRig.style.display = "none"; introRig.style.opacity = "0"; }
      if (flightLogo) { flightLogo.style.display = "none"; flightLogo.style.opacity = "0"; }
      if (headerLogoLink) headerLogoLink.setAttribute("data-hero-docked", "true");
      if (header) { header.style.opacity = "1"; header.style.transform = "none"; }
      if (heroStage) { heroStage.style.opacity = "1"; heroStage.style.transform = "none"; }
      if (heroGradient) heroGradient.style.opacity = "1";
      root.querySelectorAll<HTMLElement>(".hero-word-text").forEach((el) => {
        el.style.opacity = "1"; el.style.transform = "none";
      });
      [leftBlock, manifesto, canvasSlot].forEach((node) => {
        if (node) { node.style.opacity = "1"; node.style.transform = "none"; }
      });
      if (window.scrollY > 300) updateTextScatter(1);
      return () => {
        cancelled = true;
        window.removeEventListener("scroll", onEarlyScrollStart);
        window.removeEventListener("wheel", onEarlyScrollStart);
        window.removeEventListener("touchmove", onEarlyScrollStart);
        window.removeEventListener("scroll", handlePassiveScroll);
        cleanupScatter?.();
        if (headerLogoLink) headerLogoLink.setAttribute("data-hero-docked", "true");
        if (buildForLeft) {
          buildForLeft.style.opacity = "1";
          buildForLeft.querySelectorAll<HTMLElement>("[data-bf-char]").forEach((el) => {
            el.style.opacity = "1";
          });
        }
      };
    }

    // Batch all initial DOM measurements BEFORE applying visual setup (zero forced reflow)
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rawLogoRect = premeasuredLogoRect;
    const targetRect =
      rawLogoRect && rawLogoRect.height > 0
        ? rawLogoRect
        : ({ left: 24, top: 20, width: vw <= 991 ? 180 : 220, height: vw <= 991 ? 26 : 38 } as DOMRect);

    const baseRigSize = vw <= 991 ? 76 : 108;
    const startScale = vw <= 991 ? 1.45 : 1.65;
    const renderedEmblemSize = baseRigSize * startScale;
    const initX = vw * 0.5 - baseRigSize * 0.5;
    const initY = vh * 0.48 - baseRigSize * 0.5;
    const srcCenterX = vw * 0.5;
    const srcCenterY = vh * 0.48;
    const tLen = 100;
    const fLen = 100;

    if (introBackdrop) {
      introBackdrop.style.display = "block";
      introBackdrop.style.opacity = "1";
    }
    if (introRig) {
      introRig.style.display = "block";
      introRig.style.width = `${baseRigSize}px`;
      introRig.style.height = `${baseRigSize}px`;
      introRig.style.transformOrigin = "50% 50%";
      introRig.style.transform = `translate3d(${initX}px, ${initY}px, 0) scale(${startScale})`;
      introRig.style.opacity = "1";
    }
    if (guides) { guides.style.opacity = "0"; guides.style.transformOrigin = "50% 50%"; }
    if (strokeT) {
      strokeT.style.strokeDasharray = `${tLen}`;
      strokeT.style.strokeDashoffset = `${tLen}`;
      strokeT.style.opacity = "1";
    }
    if (strokeF) {
      strokeF.style.strokeDasharray = `${fLen}`;
      strokeF.style.strokeDashoffset = `${fLen}`;
      strokeF.style.opacity = "1";
    }
    if (fillGroup) fillGroup.style.opacity = "0";
    if (glossyImg) { glossyImg.style.opacity = "0"; }
    if (flightLogo) {
      flightLogo.style.opacity = "0";
      flightLogo.style.display = "block";
      flightLogo.style.width = `${targetRect.width.toFixed(1)}px`;
      flightLogo.style.height = `${targetRect.height.toFixed(1)}px`;
    }

    const anim = (
      el: Element | null,
      kf: Keyframe[],
      delayMs: number,
      durMs: number,
      easing = "cubic-bezier(0.22, 1, 0.36, 1)"
    ) => {
      if (!el || typeof (el as HTMLElement).animate !== "function") return null;
      const a = (el as HTMLElement).animate(kf, { delay: delayMs, duration: durMs, easing, fill: "forwards" });
      anims.push(a);
      return a;
    };

    const updateHeaderFlight = (rawT: number) => {
      if (!flightLogo || !flightEmblem || !flightWordmark) return;
      const p = clamp01(rawT);
      const ease = easeInOutCubic(p);

      const destRect = targetRect;
      const emblemLocalX = destRect.height * 0.58;
      const emblemLocalY = destRect.height * 0.5;
      const destCenterX = destRect.left + emblemLocalX;
      const destCenterY = destRect.top + emblemLocalY;

      const arcOffsetX = Math.sin(p * Math.PI) * -28;
      const arcOffsetY = Math.sin(p * Math.PI) * -18;
      const curCenterX = srcCenterX + (destCenterX - srcCenterX) * ease + arcOffsetX;
      const curCenterY = srcCenterY + (destCenterY - srcCenterY) * ease + arcOffsetY;

      const startFlightScale = renderedEmblemSize / 1.18 / Math.max(1, destRect.height);
      const curScale = startFlightScale + (1 - startFlightScale) * ease;

      const x = curCenterX - emblemLocalX * curScale;
      const y = curCenterY - emblemLocalY * curScale;
      flightLogo.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${curScale.toFixed(4)})`;

      const emblemAlpha = 1 - clamp01((p - 0.52) / 0.34);
      const wordmarkAlpha = clamp01((p - 0.34) / 0.36);
      const clipRight = (1 - clamp01((p - 0.44) / 0.46)) * 82;

      flightEmblem.style.opacity = emblemAlpha.toFixed(3);
      flightWordmark.style.opacity = wordmarkAlpha.toFixed(3);
      flightWordmark.style.clipPath = `inset(0 ${clipRight.toFixed(1)}% 0 0)`;

      const docked = p >= 0.92;
      if (headerLogoLink && docked && headerLogoLink.getAttribute("data-hero-docked") !== "true") {
        headerLogoLink.setAttribute("data-hero-docked", "true");
      }
      const exitAlpha = 1 - clamp01((p - 0.92) / 0.08);
      flightLogo.style.opacity = exitAlpha.toFixed(3);
    };

    document.documentElement.classList.remove("tf-opening-active");

    // Stage 1: Blueprint vector stroke draw (WAAPI - crisp & fast compositor)
    anim(guides, [{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "scale(1)" }], 10, 240, "ease-out");
    anim(strokeT, [{ strokeDashoffset: tLen }, { strokeDashoffset: 0 }], 50, 340, "ease-in-out");
    anim(strokeF, [{ strokeDashoffset: fLen }, { strokeDashoffset: 0 }], 140, 260, "ease-in-out");

    // Stage 2: Crystal fill & 3D TechForbs glossy emblem reveal
    anim(fillGroup, [{ opacity: 0 }, { opacity: 1 }], 280, 240, "ease-out");
    anim(guides, [{ opacity: 1 }, { opacity: 0 }], 360, 200, "ease-out");
    anim(glossyImg, [{ opacity: 0, transform: "scale(0.97)" }, { opacity: 1, transform: "scale(1)" }], 360, 240, "ease-out");
    anim(strokeT, [{ opacity: 1 }, { opacity: 0 }], 440, 160);
    anim(strokeF, [{ opacity: 1 }, { opacity: 0 }], 440, 160);
    anim(fillGroup, [{ opacity: 1 }, { opacity: 0 }], 460, 160);

    // Stage 3: Backdrop reveal + Header/Hero crisp finish + Smooth Logo Flight to Navbar
    timers.push(
      window.setTimeout(() => {
        if (cancelled) return;
        document.documentElement.removeAttribute("data-hero-intro");
        if (introBackdrop) {
          anim(introBackdrop, [{ opacity: 1 }, { opacity: 0 }], 0, 380, "ease-in-out");
        }
        if (header) {
          anim(header, [{ opacity: 0.35, transform: "translate3d(0,-8px,0)" }, { opacity: 1, transform: "translate3d(0,0,0)" }], 20, 420);
        }
        if (heroStage) {
          anim(heroStage, [{ opacity: 0.96, transform: "scale(0.99)" }, { opacity: 1, transform: "none" }], 10, 460);
        }
        if (heroGradient) {
          anim(heroGradient, [{ opacity: 0.85 }, { opacity: 1 }], 10, 460);
        }
        root.querySelectorAll<HTMLElement>(".hero-text-line-1 .hero-word-text").forEach((el) => {
          anim(el, [{ opacity: 0.92, transform: "translateY(12%)" }, { opacity: 1, transform: "translateY(0)" }], 40, 460);
        });
        root.querySelectorAll<HTMLElement>(".hero-text-line-2 .hero-word-text").forEach((el) => {
          anim(el, [{ opacity: 0.92, transform: "translateY(12%)" }, { opacity: 1, transform: "translateY(0)" }], 90, 460);
        });
        if (canvasSlot) {
          anim(canvasSlot, [{ opacity: 0.9, transform: "scale(0.97)" }, { opacity: 1, transform: "none" }], 40, 500);
        }
        if (manifesto) {
          anim(manifesto, [{ opacity: 0.92, transform: "translate3d(0,6px,0)" }, { opacity: 1, transform: "none" }], 120, 460);
        }

        if (introRig) introRig.style.display = "none";
        updateHeaderFlight(0);
        const flightStart = performance.now();
        const flightDur = 720;
        const stepFlight = (now: number) => {
          if (cancelled) return;
          const p = Math.min(1, (now - flightStart) / flightDur);
          updateHeaderFlight(p);
          if (p < 1) {
            flightRaf = window.requestAnimationFrame(stepFlight);
          } else {
            if (headerLogoLink) headerLogoLink.setAttribute("data-hero-docked", "true");
            if (flightLogo) flightLogo.style.display = "none";
          }
        };
        flightRaf = window.requestAnimationFrame(stepFlight);
      }, 540)
    );

    timers.push(
      window.setTimeout(() => {
        if (cancelled) return;
        document.documentElement.removeAttribute("data-hero-intro");
        if (introBackdrop) { introBackdrop.style.display = "none"; introBackdrop.style.opacity = "0"; }
        if (introRig) { introRig.style.display = "none"; introRig.style.opacity = "0"; }
        if (flightLogo) { flightLogo.style.display = "none"; flightLogo.style.opacity = "0"; }
        if (headerLogoLink) headerLogoLink.setAttribute("data-hero-docked", "true");
      }, 1500)
    );

    return () => {
      cancelled = true;
      if (flightRaf) window.cancelAnimationFrame(flightRaf);
      timers.forEach((id) => window.clearTimeout(id));
      anims.forEach((a) => { try { a.cancel(); } catch {} });
      window.removeEventListener("scroll", onEarlyScrollStart);
      window.removeEventListener("wheel", onEarlyScrollStart);
      window.removeEventListener("touchmove", onEarlyScrollStart);
      window.removeEventListener("scroll", handlePassiveScroll);
      cleanupScatter?.();
      if (headerLogoLink) headerLogoLink.setAttribute("data-hero-docked", "true");
      if (buildForLeft) {
        buildForLeft.style.opacity = "1";
        buildForLeft.querySelectorAll<HTMLElement>("[data-bf-char]").forEach((el) => {
          el.style.opacity = "1";
        });
      }
    };
  }, [animateHeader, desktopFlightLogoSrc, mobileFlightLogoSrc]);

  if (!hasExplicit && !cmsHero.visible) {
    return null;
  }

  const supportingWords = supportingText.split(/\s+/).filter(Boolean);
  const descScatterLookup = buildSourceScatterLookup(supportingText);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cx("section--hero", className)}
      style={{ backgroundColor: "#101010" }}
    >
      {/* Opening Sequence: TechForbs Logo Blueprint Creation -> Smooth Flight into Navbar Header */}
      <div ref={introBackdropRef} className="hero-intro-backdrop" aria-hidden="true" />
      <div ref={introRigRef} className="hero-intro-rig" aria-hidden="true">
        <svg className="hero-intro-svg" viewBox="-12 -10 124 104" fill="none">
          <defs>
            <linearGradient id="tfIntroGrad" x1="10%" y1="10%" x2="90%" y2="85%">
              <stop offset="0%" stopColor="#28EBDB" />
              <stop offset="52%" stopColor="#0099FF" />
              <stop offset="100%" stopColor="#0068F0" />
            </linearGradient>
          </defs>

          <g ref={introGuidesRef} stroke="rgba(0, 229, 255, 0.34)" strokeWidth="0.45">
            <line x1="-10" y1="14" x2="110" y2="14" strokeDasharray="2 2" />
            <line x1="-10" y1="29" x2="110" y2="29" strokeDasharray="2 2" />
            <line x1="2" y1="84" x2="46" y2="4" strokeDasharray="2 2" />
            <line x1="50" y1="84" x2="98" y2="4" strokeDasharray="2 2" />
            <path d="M -6 -2 L -6 -6 L -2 -6" />
            <path d="M 102 -6 L 106 -6 L 106 -2" />
            <path d="M -6 86 L -6 90 L -2 90" />
            <path d="M 102 90 L 106 90 L 106 86" />
          </g>

          <g ref={introFillGroupRef}>
            <path
              d="M 14 14 L 96 14 L 87 29 L 52 29 L 22.6 78 L 16.5 65 L 37.5 29 L 5 29 Z"
              fill="url(#tfIntroGrad)"
            />
            <path d="M 56 37 L 86 37 L 75 55 L 45 55 Z" fill="#32465B" />
          </g>

          <path
            ref={introStrokeTRef}
            pathLength={100}
            d="M 14 14 L 96 14 L 87 29 L 52 29 L 22.6 78 L 16.5 65 L 37.5 29 L 5 29 Z"
            stroke="#00E5FF"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            ref={introStrokeFRef}
            pathLength={100}
            d="M 56 37 L 86 37 L 75 55 L 45 55 Z"
            stroke="#7DD3FC"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>

        <img
          ref={introGlossyImgRef}
          src="/images/footer-3d/techforbs-3d.png"
          width={220}
          height={220}
          alt="TechForbs 3D prism emblem"
          title="TechForbs 3D prism emblem"
          className="hero-intro-glossy"
        />
      </div>

      {/* Intro Flight Bridge: Created TechForbs Logo -> Navbar Top-Left Logo Slot */}
      <div ref={flightLogoRef} className="hero-flight-logo" aria-hidden="true">
        <img
          ref={flightEmblemRef}
          src="/images/footer-3d/techforbs-3d.png"
          width={220}
          height={220}
          alt="TechForbs brand emblem"
          title="TechForbs brand emblem"
          className="hero-flight-emblem"
        />
        <img
          ref={flightWordmarkRef}
          src={flightWordmarkSrc}
          width={360}
          height={48}
          alt="TechForbs wordmark logo"
          title="TechForbs wordmark logo"
          className="hero-flight-wordmark"
        />
      </div>

      {/* Scroll Flight Bridge: Selected Single Letters from Classic Hero -> Random Scatter -> Section 2 Left Column */}
      <div ref={textFlightLayerRef} className="hero-text-flight-layer" aria-hidden="true">
        {HERO_SCATTER_CHARS.map((token) => (
          <span
            key={token.id}
            ref={(el) => {
              flightTokenRefs.current[token.id] = el;
            }}
            className="hero-flight-token hero-flight-token--heading"
          >
            {token.char}
          </span>
        ))}
      </div>

      <div className="hero__content" style={{ backgroundColor: "#101010" }}>
        <div className="hero__gradient home-page" />

        <div className="hero__content-top hero-classic-root">
          {/* Responsive Polygonal Dark Stone Wall & Pedestal */}
          <picture style={{ display: "contents" }}>
            <source media="(max-width: 767px)" srcSet={mobileBackgroundImage} />
            <img
              src={backgroundImage}
              alt={backgroundAlt}
              title={backgroundAlt}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              width={1920}
              height={1080}
              className="hero__content-top-bg"
            />
          </picture>
          <div className="hero__bg-shadow-overlay" aria-hidden="true" />

          {/* Interactive 3D Green Shopify Bag on Right Plinth Pedestal (Poster holds stage cleanly until WebGL frame 1) */}
          <div ref={canvasSlotRef} className="hero-classic-3d-slot">
            {(!is3DReady || useFallbackPoster) && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 14,
                  opacity: is3DReady && !useFallbackPoster ? 0 : 1,
                  transition: "opacity 220ms ease-out",
                  pointerEvents: "none",
                }}
              >
                <HeroShopifyPoster />
              </div>
            )}
            {!useFallbackPoster && enable3D && (
              <Hero3DCanvas
                onReady={() => {
                  is3DReadyRef.current = true;
                  setIs3DReady(true);
                }}
              />
            )}
          </div>

          {/* Foreground Left Headline + Scatter Manifesto Statement */}
          <div className="container hero-classic-container">
            <div ref={leftBlockRef} className="hero-classic-left">
              <h1 className="hero-classic-h1">
                <span className="sr-only">
                  {srHeadline ?? `${words.join(" ")} ${rotatingWords[0] ?? ""}`.trim()}
                </span>

                <div className="hero-headline-lines" aria-hidden="true">
                  <div className="hero-text-line hero-text-line-1">
                    <span className="hero-word-text hero-classic-word">
                      {words[0]} {words[1]}
                    </span>
                  </div>

                  <div className="hero-text-line hero-text-line-2">
                    <span className="hero-word-text hero-classic-word">
                      {words[2]}{" "}
                      <span
                        className="hero-classic-accent-word"
                        data-visible={wordVisible ? "true" : "false"}
                      >
                        {rotatingWords[wordIndex] ?? ""}
                      </span>
                    </span>
                  </div>
                </div>
              </h1>

              {/* Manifesto Statement whose selected single letters scramble into Section 2 while scrolling */}
              <div ref={manifestoRef} className="hero-classic-manifesto">
                <p className="hero-classic-manifesto-desc">
                  {supportingWords.map((word, wIdx) => {
                    const chars = Array.from(word);
                    const nodes: React.ReactNode[] = [];
                    let fadeBuf = "";
                    const flushFade = (keySuffix: string) => {
                      if (!fadeBuf) return;
                      nodes.push(
                        <span key={`f-${wIdx}-${keySuffix}`} className="hero-br-fade">
                          {fadeBuf}
                        </span>
                      );
                      fadeBuf = "";
                    };
                    chars.forEach((ch, cIdx) => {
                      const scatterId = descScatterLookup.get(`${wIdx}-${cIdx}`);
                      if (scatterId) {
                        flushFade(String(cIdx));
                        nodes.push(
                          <span
                            key={scatterId}
                            className="hero-br-src-char"
                            data-hero-src-char={scatterId}
                          >
                            {ch}
                          </span>
                        );
                      } else {
                        fadeBuf += ch;
                      }
                    });
                    flushFade("end");
                    return (
                      <React.Fragment key={`classic-desc-w-${wIdx}`}>
                        <span className="bf-word">{nodes}</span>
                        {wIdx < supportingWords.length - 1 ? " " : null}
                      </React.Fragment>
                    );
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
