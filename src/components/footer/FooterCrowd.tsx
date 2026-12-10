"use client";

import React from "react";

interface WalkerConfig {
  id: string;
  label: string;
  logoSrc: string;
  direction: "right" | "left";
  zIndex: number;
  bottomPx: number;
  opacity: number;
  scale: number;
  durationSec: number;
  delaySec: number;
  strideSec: number;
  topGarment: string;
  sleeveBack: string;
  pantsBack: string;
  pantsFront: string;
  shoeTone: string;
  skinTone: string;
  outfit: "oxford" | "hoodie" | "blazer" | "trench";
  accessory?: "backpack" | "tote" | "coffee";
}

const WALKERS: WalkerConfig[] = [
  // Back depth plane (smaller, lighter opacity, unhurried pace behind center figure)
  {
    id: "wp-back",
    label: "WordPress",
    logoSrc: "/images/footer-3d/wordpress-3d.png",
    direction: "right",
    zIndex: 2,
    bottomPx: 26,
    opacity: 0.72,
    scale: 0.76,
    durationSec: 34,
    delaySec: -5,
    strideSec: 1.06,
    topGarment: "#e2e8f0",
    sleeveBack: "#cbd5e1",
    pantsBack: "#334155",
    pantsFront: "#1e293b",
    shoeTone: "#ffffff",
    skinTone: "#f3d5c0",
    outfit: "oxford",
  },
  {
    id: "php-back",
    label: "PHP",
    logoSrc: "/images/footer-3d/php-3d.png",
    direction: "left",
    zIndex: 2,
    bottomPx: 28,
    opacity: 0.68,
    scale: 0.74,
    durationSec: 37,
    delaySec: -21,
    strideSec: 1.1,
    topGarment: "#334155",
    sleeveBack: "#1e293b",
    pantsBack: "#475569",
    pantsFront: "#64748b",
    shoeTone: "#f8fafc",
    skinTone: "#e8c3a9",
    outfit: "hoodie",
    accessory: "backpack",
  },
  {
    id: "laravel-back",
    label: "Laravel",
    logoSrc: "/images/footer-3d/laravel-3d.png",
    direction: "right",
    zIndex: 3,
    bottomPx: 22,
    opacity: 0.82,
    scale: 0.82,
    durationSec: 30,
    delaySec: -15,
    strideSec: 0.98,
    topGarment: "#f8fafc",
    sleeveBack: "#e2e8f0",
    pantsBack: "#1e293b",
    pantsFront: "#0f172a",
    shoeTone: "#ffffff",
    skinTone: "#f3d5c0",
    outfit: "trench",
    accessory: "tote",
  },
  // Mid depth plane (passing just behind the center figure)
  {
    id: "shopify-mid",
    label: "Shopify",
    logoSrc: "/images/footer-3d/shopify-3d.png",
    direction: "right",
    zIndex: 4,
    bottomPx: 14,
    opacity: 0.94,
    scale: 0.9,
    durationSec: 25,
    delaySec: -3,
    strideSec: 0.88,
    topGarment: "#18181b",
    sleeveBack: "#09090b",
    pantsBack: "#3f3f46",
    pantsFront: "#27272a",
    shoeTone: "#ffffff",
    skinTone: "#ecc8ae",
    outfit: "hoodie",
    accessory: "backpack",
  },
  {
    id: "js-mid",
    label: "JavaScript",
    logoSrc: "/images/footer-3d/js-3d.png",
    direction: "left",
    zIndex: 4,
    bottomPx: 16,
    opacity: 0.94,
    scale: 0.88,
    durationSec: 27,
    delaySec: -11,
    strideSec: 0.9,
    topGarment: "#f1f5f9",
    sleeveBack: "#cbd5e1",
    pantsBack: "#334155",
    pantsFront: "#1e293b",
    shoeTone: "#ffffff",
    skinTone: "#f3d5c0",
    outfit: "blazer",
    accessory: "coffee",
  },
  {
    id: "woo-mid",
    label: "WooCommerce",
    logoSrc: "/images/footer-3d/woocommerce-3d.png",
    direction: "left",
    zIndex: 3,
    bottomPx: 20,
    opacity: 0.86,
    scale: 0.84,
    durationSec: 32,
    delaySec: -25,
    strideSec: 0.96,
    topGarment: "#475569",
    sleeveBack: "#334155",
    pantsBack: "#1e293b",
    pantsFront: "#0f172a",
    shoeTone: "#f8fafc",
    skinTone: "#e4bc9e",
    outfit: "oxford",
  },
  // Foreground depth plane (passes cleanly in front of the center figure)
  {
    id: "react-fg",
    label: "React",
    logoSrc: "/images/footer-3d/react-3d.png",
    direction: "right",
    zIndex: 7,
    bottomPx: 5,
    opacity: 1,
    scale: 0.98,
    durationSec: 22,
    delaySec: -8,
    strideSec: 0.82,
    topGarment: "#ffffff",
    sleeveBack: "#e2e8f0",
    pantsBack: "#334155",
    pantsFront: "#18181b",
    shoeTone: "#ffffff",
    skinTone: "#f3d5c0",
    outfit: "oxford",
    accessory: "coffee",
  },
  {
    id: "node-fg",
    label: "Node.js",
    logoSrc: "/images/footer-3d/nodejs-3d.png",
    direction: "left",
    zIndex: 8,
    bottomPx: 4,
    opacity: 1,
    scale: 1.0,
    durationSec: 24,
    delaySec: -18,
    strideSec: 0.84,
    topGarment: "#1e293b",
    sleeveBack: "#0f172a",
    pantsBack: "#475569",
    pantsFront: "#334155",
    shoeTone: "#ffffff",
    skinTone: "#ecc8ae",
    outfit: "hoodie",
    accessory: "backpack",
  },
  {
    id: "next-fg",
    label: "Next.js",
    logoSrc: "/images/footer-3d/nextjs-3d.png",
    direction: "right",
    zIndex: 7,
    bottomPx: 7,
    opacity: 0.98,
    scale: 0.95,
    durationSec: 26,
    delaySec: -20,
    strideSec: 0.86,
    topGarment: "#cbd5e1",
    sleeveBack: "#94a3b8",
    pantsBack: "#1e293b",
    pantsFront: "#0f172a",
    shoeTone: "#ffffff",
    skinTone: "#f3d5c0",
    outfit: "trench",
  },
  {
    id: "ts-fg",
    label: "TypeScript",
    logoSrc: "/images/footer-3d/typescript-3d.png",
    direction: "left",
    zIndex: 6,
    bottomPx: 10,
    opacity: 0.95,
    scale: 0.92,
    durationSec: 29,
    delaySec: -2,
    strideSec: 0.92,
    topGarment: "#27272a",
    sleeveBack: "#18181b",
    pantsBack: "#52525b",
    pantsFront: "#3f3f46",
    shoeTone: "#ffffff",
    skinTone: "#e4bc9e",
    outfit: "blazer",
    accessory: "tote",
  },
];

function TechHeadBadge({ walker }: { walker: WalkerConfig }) {
  return (
    <div className="tf-crowd__head-3d-wrap" title={walker.label}>
      <img
        src={walker.logoSrc}
        alt={walker.label}
        title={walker.label}
        width={52}
        height={52}
        decoding="async"
        className="tf-crowd__head-3d-img"
      />
    </div>
  );
}

function EditorialWalker({ walker }: { walker: WalkerConfig }) {
  const isLeft = walker.direction === "left";

  return (
    <div
      className={`tf-crowd__walker-track ${
        isLeft ? "tf-crowd__walk-left" : "tf-crowd__walk-right"
      }`}
      style={{
        zIndex: walker.zIndex,
        bottom: `${walker.bottomPx}px`,
        opacity: walker.opacity,
        animationDuration: `${walker.durationSec}s`,
        animationDelay: `${walker.delaySec}s`,
      }}
    >
      <div
        className="tf-crowd__walker-figure"
        style={
          {
            transform: `scale(${walker.scale})`,
            transformOrigin: "bottom center",
            "--stride-duration": `${walker.strideSec}s`,
          } as React.CSSProperties
        }
      >
        <div className="tf-crowd__floor-shadow" aria-hidden="true" />

        <div className="tf-crowd__stride-bob">
          <TechHeadBadge walker={walker} />

          <div
            className="tf-crowd__body-flip"
            style={{ transform: isLeft ? "scaleX(-1)" : undefined }}
          >
            <svg viewBox="0 0 130 235" className="tf-crowd__walker-svg" fill="none" aria-hidden="true">
              {walker.accessory === "backpack" && (
                <path
                  d="M44 79 C35 81 34 114 40 125 C43 128 52 128 53 125 L53 79 Z"
                  fill="#1f2937"
                  stroke="#18181b"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              )}

              <g className="tf-crowd__arm-back" style={{ transformOrigin: "61px 78px" }}>
                <path
                  d="M58 78 C54 94 50 110 53 132 L60 132 C58 112 62 96 65 80 Z"
                  fill={walker.sleeveBack}
                  stroke="#18181b"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M53 132 C52 138 55 142 58 142 C61 142 62 138 60 132 Z"
                  fill={walker.skinTone}
                  stroke="#18181b"
                  strokeWidth="1.5"
                />
              </g>

              <g className="tf-crowd__leg-back" style={{ transformOrigin: "62px 132px" }}>
                <path
                  d="M56 131 L69 131 C68 152 65 170 61 182 C59 194 56 207 54 216 L46 216 C48 202 50 190 52 178 C52 162 54 146 56 131 Z"
                  fill={walker.pantsBack}
                  stroke="#18181b"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M45 215 L55 215 C59 216 63 220 62 223 L44 223 C43 221 44 217 45 215 Z"
                  fill={walker.shoeTone}
                  stroke="#18181b"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M44 221 L62 221" stroke="#cbd5e1" strokeWidth="1.6" />
              </g>

              <g className="tf-crowd__leg-front" style={{ transformOrigin: "65px 132px" }}>
                <path
                  d="M61 131 L75 131 C77 150 76 168 74 182 C73 195 72 207 71 216 L62 216 C63 203 64 191 64 179 C63 163 62 147 61 131 Z"
                  fill={walker.pantsFront}
                  stroke="#18181b"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path d="M62 212 L71 212" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
                <path
                  d="M62 215 L73 215 C78 216 83 220 81 224 L61 224 C60 221 61 217 62 215 Z"
                  fill={walker.shoeTone}
                  stroke="#18181b"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path d="M61 222 L81 222" stroke="#94a3b8" strokeWidth="1.6" />
              </g>

              <path d="M60 57 L60 71 C63 75 68 75 71 71 L71 57 Z" fill={walker.skinTone} />
              <path
                d="M60 58 L60 71 C63 75 68 75 71 71 L71 58"
                stroke="#18181b"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />

              {walker.outfit === "trench" ? (
                <>
                  <path
                    d="M49 74 C51 67 77 67 80 74 L85 162 C76 165 53 165 44 162 Z"
                    fill={walker.topGarment}
                    stroke="#18181b"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path d="M60 70 L68 90 L75 72" stroke="#18181b" strokeWidth="1.5" fill="none" />
                  <path d="M47 118 Q65 121 82 118" stroke="#18181b" strokeWidth="1.6" fill="none" />
                </>
              ) : walker.outfit === "blazer" ? (
                <>
                  <path
                    d="M49 74 C51 67 78 67 80 74 L81 138 C72 140 56 140 48 138 Z"
                    fill={walker.topGarment}
                    stroke="#18181b"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path d="M61 70 L68 88 L74 71" fill="#ffffff" stroke="#18181b" strokeWidth="1.4" />
                  <path d="M68 88 L68 136" stroke="#18181b" strokeWidth="1.2" opacity="0.55" />
                </>
              ) : walker.outfit === "hoodie" ? (
                <>
                  <path
                    d="M48 75 C50 67 78 67 80 75 L81 134 C72 136 56 136 47 134 Z"
                    fill={walker.topGarment}
                    stroke="#18181b"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path d="M56 71 Q65 79 74 71" stroke="#18181b" strokeWidth="1.8" fill="none" />
                  <path d="M62 76 L61 92 M69 76 L70 92" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path
                    d="M49 74 C51 68 78 68 80 74 L79 133 C70 135 57 135 49 133 Z"
                    fill={walker.topGarment}
                    stroke="#18181b"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path d="M59 70 L65 79 L72 70" stroke="#18181b" strokeWidth="1.5" fill="none" />
                  <path d="M55 98 Q62 104 58 122" stroke="rgba(0,0,0,0.16)" strokeWidth="1.2" strokeLinecap="round" />
                </>
              )}

              <g className="tf-crowd__arm-front" style={{ transformOrigin: "66px 78px" }}>
                <path
                  d="M62 78 C67 78 72 80 74 88 L76 112 L71 132 L63 131 L67 111 L61 88 Z"
                  fill={walker.topGarment}
                  stroke="#18181b"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path d="M63 128 L71 128" stroke="rgba(0,0,0,0.22)" strokeWidth="1.2" />
                <path
                  d="M63 132 C62 138 65 142 68 142 C71 141 72 137 70 132 Z"
                  fill={walker.skinTone}
                  stroke="#18181b"
                  strokeWidth="1.6"
                />
                {walker.accessory === "coffee" && (
                  <g transform="translate(65, 134)">
                    <path d="M1 3 L9 3 L8 15 L2 15 Z" fill="#ffffff" stroke="#18181b" strokeWidth="1.4" />
                    <path d="M0 1 L10 1 L10 3.5 L0 3.5 Z" fill="#18181b" />
                    <path d="M1.6 7 L8.4 7 L8 11 L2 11 Z" fill="#cbd5e1" />
                  </g>
                )}
                {walker.accessory === "tote" && (
                  <g transform="translate(56, 136)">
                    <path d="M5 0 Q8 8 11 0" stroke="#18181b" strokeWidth="1.5" fill="none" />
                    <rect x="0" y="6" width="17" height="22" rx="2" fill="#f8fafc" stroke="#18181b" strokeWidth="1.6" />
                  </g>
                )}
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Light-theme editorial walking crowd band rendered strictly below the existing footer.
 * Official dark TechForbs 3D logo anchored at the center while depth-layered
 * commuters with real 3D technology logos as heads walk past on a bright gallery stage.
 */
export default function FooterCrowd() {
  return (
    <section
      className="tf-crowd tf-crowd--light"
      aria-label="TechForbs technology ecosystem walking stage"
    >
      <div className="tf-crowd__top-shadow" aria-hidden="true" />

      <div className="tf-crowd__watermark" aria-hidden="true">
        TECHFORBS
      </div>

      <div className="tf-crowd__ground-line" aria-hidden="true" />

      <div className="tf-crowd__stage">
        {WALKERS.map((walker) => (
          <EditorialWalker key={walker.id} walker={walker} />
        ))}

        {/* Center Standing Person with TechForbs 3D Logo Head */}
        <div className="tf-crowd__center-person-wrap">
          <div className="tf-crowd__center-floor-shadow" aria-hidden="true" />
          <div className="tf-crowd__center-person-inner">
            <div className="tf-crowd__center-head-3d" title="TechForbs">
              <img
                src="/images/footer-3d/techforbs-3d.png"
                alt="TechForbs 3D Logo"
                title="TechForbs 3D Logo"
                width={66}
                height={66}
                className="tf-crowd__center-head-3d-img"
              />
            </div>

            <svg
              viewBox="0 0 140 245"
              className="tf-crowd__center-person-svg"
              fill="none"
              aria-hidden="true"
            >
              <path d="M65 66 L65 73 C67 75 73 75 75 73 L75 66 Z" fill="#f3d5c0" />
              <path
                d="M65 67 L65 73 C67 75 73 75 75 73 L75 67"
                stroke="#18181b"
                strokeWidth="1.9"
                strokeLinecap="round"
                fill="none"
              />

              <path
                d="M55 71 Q70 81 85 71 L82 90 L58 90 Z"
                fill="#ffffff"
                stroke="#18181b"
                strokeWidth="1.7"
              />

              <path
                d="M46 76 C37 86 36 116 39 144 L47 144 C46 121 47 98 51 82 Z"
                fill="#1e293b"
                stroke="#18181b"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <path
                d="M39 144 C38 151 41 155 44 155 C47 155 48 150 47 144 Z"
                fill="#f3d5c0"
                stroke="#18181b"
                strokeWidth="1.7"
              />

              <path
                d="M94 76 C103 86 104 116 101 144 L93 144 C94 121 93 98 89 82 Z"
                fill="#1e293b"
                stroke="#18181b"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <path
                d="M101 144 C102 151 99 155 96 155 C93 155 92 150 93 144 Z"
                fill="#f3d5c0"
                stroke="#18181b"
                strokeWidth="1.7"
              />

              <path
                d="M49 142 L91 142 L92 184 L89 224 L74 224 L71 174 L69 174 L66 224 L51 224 L48 184 Z"
                fill="#111827"
                stroke="#18181b"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M51 220 L66 220 M74 220 L89 220" stroke="rgba(255,255,255,0.22)" strokeWidth="1.3" />
              <path d="M58 154 L59 172 M82 154 L81 172" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" strokeLinecap="round" />

              <path
                d="M49 223 L66 223 C68 228 67 234 61 235 L46 235 C44 231 46 226 49 223 Z"
                fill="#ffffff"
                stroke="#18181b"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <path d="M46 232 L67 232" stroke="#94a3b8" strokeWidth="1.6" />

              <path
                d="M74 223 L91 223 C94 226 96 231 94 235 L79 235 C73 234 72 228 74 223 Z"
                fill="#ffffff"
                stroke="#18181b"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <path d="M73 232 L94 232" stroke="#94a3b8" strokeWidth="1.6" />

              <path
                d="M45 75 C47 68 58 69 62 72 L64 144 L47 144 Z"
                fill="#1e293b"
                stroke="#18181b"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M95 75 C93 68 82 69 78 72 L76 144 L93 144 Z"
                fill="#1e293b"
                stroke="#18181b"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M62 84 L78 84 L76 143 L64 143 Z"
                fill="#ffffff"
                stroke="#18181b"
                strokeWidth="1.7"
              />
              <path d="M54 96 Q58 104 55 124 M86 96 Q82 104 85 124" stroke="rgba(255,255,255,0.14)" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      <div className="tf-crowd__caption-bar">
        <span>Standing steady while every technology stack moves forward.</span>
        <span className="tf-crowd__caption-stacks">
          WordPress · Shopify · JS · React · Node.js · PHP · WooCommerce · TypeScript
        </span>
      </div>
    </section>
  );
}
