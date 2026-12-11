"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { cx, type SectionBaseProps } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";

const Hero3DCanvas = dynamic(() => import("./Hero3DCanvas"), { ssr: false });

if (typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  void import("./Hero3DCanvas");
}

function HeroShopifyPoster() {
  return (
    <div
      className="hero__3d-wrapper hero-poster-float"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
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
          fill="#95BF46"
        />
        <path
          d="M45.8812 10.5448C45.6789 10.5279 41.3968 10.2105 41.3968 10.2105C41.3968 10.2105 38.4228 7.25802 38.0964 6.93123C37.9743 6.80964 37.8095 6.74731 37.6373 6.72046L35.2349 55.861L52.4495 52.137C52.4495 52.137 46.4057 11.2768 46.3677 10.9968C46.3292 10.7168 46.0839 10.5618 45.8812 10.5448Z"
          fill="#5E8E3E"
        />
        <path
          d="M29.3889 20.0573L27.266 26.3719C27.266 26.3719 25.4061 25.3792 23.1263 25.3792C19.7839 25.3792 19.6157 27.4767 19.6157 28.0053C19.6157 30.8893 27.1335 31.9943 27.1335 38.7496C27.1335 44.0644 23.7626 47.4867 19.2174 47.4867C13.7631 47.4867 10.9739 44.0922 10.9739 44.0922L12.4343 39.267C12.4343 39.267 15.3014 41.7285 17.7207 41.7285C19.3016 41.7285 19.9446 40.4839 19.9446 39.5744C19.9446 35.8125 13.7769 35.6447 13.7769 29.463C13.7769 24.2602 17.5113 19.2253 25.0494 19.2253C27.954 19.2253 29.3889 20.0573 29.3889 20.0573Z"
          fill="white"
        />
      </svg>
    </div>
  );
}

const DEFAULT_WORDS: [string, string, string] = ["Stores", "built", "to"];
const DEFAULT_ROTATING_WORDS = ["sell.", "scale.", "convert.", "win."];

export interface HeroSectionProps extends SectionBaseProps {
  /**
   * The static headline fragments around the 3D model:
   * words[0] = "Stores", words[1] = "built", words[2] = "to"
   */
  words?: [string, string, string];
  /**
   * Accent words cycled through: sell., scale., convert., win.
   */
  rotatingWords?: string[];
  /** How long each rotating word is held, in ms. */
  rotateInterval?: number;
  /** Screen-reader headline. */
  srHeadline?: string;
  /** Faceted background artwork behind the 3D stage. */
  backgroundImage?: string;
  /** Alt text for the background artwork. */
  backgroundAlt?: string;
  /** Paragraph under the headline (mobile only). */
  supportingText?: string;
  /** Target of the floating mobile contact button. */
  ctaHref?: string;
  /**
   * Whether this hero plays the navbar's slide-down entrance.
   */
  animateHeader?: boolean;
}

/**
 * Home hero: 60% Left Typography / 40% Right 3D Shopify Stage with
 * clean left-extended polygonal architectural stage background.
 */
export default function HeroSection(props: HeroSectionProps = {}) {
  const { cms } = useSiteCms();
  const cmsHero = cms.home.hero;
  const hasExplicit = Boolean(props.words || props.rotatingWords || props.backgroundImage);

  const id = props.id;
  const className = props.className;
  const words: [string, string, string] = props.words ?? [
    cmsHero.word1 || DEFAULT_WORDS[0],
    cmsHero.word2 || DEFAULT_WORDS[1],
    cmsHero.word3 || DEFAULT_WORDS[2],
  ];
  const rotatingWords = props.rotatingWords ?? (cmsHero.rotatingWords.length > 0 ? cmsHero.rotatingWords : DEFAULT_ROTATING_WORDS);
  const rotateInterval = props.rotateInterval ?? cmsHero.rotateInterval ?? 2400;
  const srHeadline = props.srHeadline ?? cmsHero.srHeadline;
  const backgroundImage = props.backgroundImage ?? cmsHero.backgroundImage ?? "/images/hero/hero-section-image-extended.webp";
  const mobileBackgroundImage = cmsHero.mobileBackgroundImage ?? "/images/hero/hero-section-mobile.webp";
  const backgroundAlt = props.backgroundAlt ?? cmsHero.backgroundAlt ?? "TechForbs: Stores built to convert";
  const supportingText =
    props.supportingText ??
    cmsHero.supportingText ??
    "Scale your e-commerce platform with precision engineering, headless Shopify architectures, and enterprise development.";
  const ctaHref = props.ctaHref ?? cmsHero.ctaHref ?? "#contact-section";
  const animateHeader = props.animateHeader ?? true;

  const sectionRef = useRef<HTMLElement>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);
  const [enable3D, setEnable3D] = useState(false);
  const [is3DReady, setIs3DReady] = useState(false);
  const [useFallbackPoster, setUseFallbackPoster] = useState(false);

  const wordCount = rotatingWords.length;

  // Kinetic rotating word cycle: 2400ms hold, 360ms crossfade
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
      }, 360);
    }, rotateInterval);

    return () => {
      clearInterval(timer);
      if (swap) clearTimeout(swap);
    };
  }, [wordCount, rotateInterval]);

  // Mount Three.js 3D hero canvas immediately on load across desktop & mobile (zero static SVG swap)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setUseFallbackPoster(true);
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      const hasWebgl = Boolean(
        canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl")
      );
      if (!hasWebgl) {
        setUseFallbackPoster(true);
        return;
      }
    } catch {
      setUseFallbackPoster(true);
      return;
    }

    setEnable3D(true);
  }, []);

  // Graceful fallback only if WebGL fails to initialize within 4.5s
  useEffect(() => {
    if (!enable3D || is3DReady) return;
    const safetyTimer = window.setTimeout(() => {
      setUseFallbackPoster(true);
    }, 4500);
    return () => window.clearTimeout(safetyTimer);
  }, [enable3D, is3DReady]);

  void animateHeader;

  if (!hasExplicit && !cmsHero.visible) {
    return null;
  }

  return (
    <section ref={sectionRef} id={id} className={cx("section--hero", className)} style={{ backgroundColor: "#101010" }}>
      <div className="hero__content" style={{ backgroundColor: "#101010" }}>
        <div className="hero__gradient home-page" />
        <div
          className="hero__content-top"
          style={{
            position: "relative",
            minHeight: "clamp(600px, 78vh, 780px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            paddingTop: "4.25rem",
            paddingBottom: "1.5rem",
            transformOrigin: "50% 50%",
          }}
        >
          {/* Extended Clean Hero Background Artwork */}
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={mobileBackgroundImage}
              {...(mobileBackgroundImage.endsWith(".webp") ? { type: "image/webp" } : {})}
            />
            <source
              srcSet={backgroundImage}
              {...(backgroundImage.endsWith(".webp") ? { type: "image/webp" } : {})}
            />
            <img
              src={backgroundImage}
              loading="eager"
              decoding="sync"
              width={2880}
              height={1101}
              alt={backgroundAlt}
              title={backgroundAlt}
              fetchPriority="high"
              className="hero__content-top-bg"
              style={{
                pointerEvents: "none",
                objectPosition: "78% 40%",
                "--hero-bg-scale": "1",
              } as React.CSSProperties}
            />
          </picture>

          {/* Subtle architectural shadow overlay specifically on the BG image container */}
          <div className="hero__bg-shadow-overlay" aria-hidden="true" />

          {/* 60% Left Typography / 40% Right 3D Stage Composition */}
          <div className="hero-composition-wrap">
            <div className="hero-split-container">
              {/* 60% Left Part: Headline Typography */}
              <div className="hero-col-left">
                <h1 className="hero-heading-h1" style={{ margin: 0, padding: 0 }}>
                  <span className="sr-only">
                    {srHeadline ?? `${words.join(" ")} ${rotatingWords[0] ?? ""}`.trim()}
                  </span>

                  <div className="hero-headline-lines" aria-hidden="true">
                    <div className="hero-text-line hero-text-line-1">
                      <span className="hero-word-text">{words[0]} {words[1]}</span>
                    </div>

                    <div className="hero-text-line hero-text-line-2">
                      <span className="hero-word-text">
                        {words[2]}{" "}
                        <span
                          className="hero-word-accent"
                          data-visible={wordVisible ? "true" : "false"}
                        >
                          {rotatingWords[wordIndex] ?? ""}
                        </span>
                      </span>
                    </div>
                  </div>
                </h1>

                {/* Supporting paragraph (visible on tablet/mobile only) */}
                <div className="hero__content-text">
                  <p>{supportingText}</p>
                </div>

                {/* Floating / Mobile Contact Icon */}
                <div className="hero__content-buttons">
                  <a href={ctaHref} title="Contact us" className="w-inline-block">
                    <div
                      className="hero__heading-icon-inner hover mobile-icon"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "52px",
                        height: "52px",
                        borderRadius: "50%",
                        backgroundColor: "#0077ff",
                        color: "#ffffff",
                        boxShadow: "0 6px 22px rgba(0, 119, 255, 0.45)",
                        transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                      }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                    </div>
                    <span className="sr-only">Contact</span>
                  </a>
                </div>
              </div>

              {/* 40% Right Part: 3D Shopify Model floating above the Square Stage */}
              <div className="hero-col-right">
                <div className="hero-3d-stage-container" style={{ position: "relative" }}>
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      margin: "auto",
                      width: "clamp(240px, 60vw, 320px)",
                      height: "clamp(240px, 60vw, 320px)",
                      borderRadius: "50%",
                      background:
                        "radial-gradient(circle, rgba(149, 191, 71, 0.14) 0%, rgba(0, 190, 255, 0.08) 48%, transparent 74%)",
                      pointerEvents: "none",
                      opacity: is3DReady ? 0.55 : 0.9,
                      transition: "opacity 0.5s ease-out",
                    }}
                  />
                  {useFallbackPoster && !is3DReady && (
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        zIndex: 1,
                      }}
                    >
                      <HeroShopifyPoster />
                    </div>
                  )}
                  {enable3D && (
                    <div
                      className="hero__3d-wrapper"
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        zIndex: 2,
                        opacity: is3DReady ? 1 : 0,
                        transform: is3DReady
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(0, 20px, 0) scale(0.9)",
                        transition:
                          "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.72s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    >
                      <Hero3DCanvas onReady={() => setIs3DReady(true)} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
