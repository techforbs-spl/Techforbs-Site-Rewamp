import React from "react";
import type { HeroIconKind } from "@/data/servicePortalTypes";

/**
 * Shared 3D sculptural SVG defs generator keyed cleanly per variant.
 */
function SculptDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      <radialGradient id={`${idPrefix}-glow`} cx="58%" cy="56%" r="54%">
        <stop offset="0%" stopColor="#00a3ff" stopOpacity="0.46" />
        <stop offset="55%" stopColor="#0055dd" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${idPrefix}-depth`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0044b8" />
        <stop offset="55%" stopColor="#002b80" />
        <stop offset="100%" stopColor="#00164a" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-face`} x1="12%" y1="6%" x2="88%" y2="94%">
        <stop offset="0%" stopColor="#3ad5ff" />
        <stop offset="32%" stopColor="#0095ff" />
        <stop offset="78%" stopColor="#0066e6" />
        <stop offset="100%" stopColor="#003ea8" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#b5f0ff" stopOpacity="0.92" />
        <stop offset="45%" stopColor="#00c3ff" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#002b7a" stopOpacity="0.85" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-glass`} x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
        <stop offset="45%" stopColor="#00d2ff" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#0044b8" stopOpacity="0.22" />
      </linearGradient>
      <filter id={`${idPrefix}-shadow`} x="-18%" y="-18%" width="145%" height="145%">
        <feDropShadow dx="-14" dy="22" stdDeviation="22" floodColor="#000614" floodOpacity="0.72" />
      </filter>
      <filter id={`${idPrefix}-relief`} x="-22%" y="-22%" width="148%" height="148%">
        <feDropShadow dx="-3" dy="8" stdDeviation="7" floodColor="#001747" floodOpacity="0.58" />
      </filter>
    </defs>
  );
}

/**
 * 1. Shopify: Sculpted 3D Glossy Retail Shopping Tote Bag + Braided Top Handle + Embossed S
 */
function ShopifyMonument() {
  const p = "tf-sh";
  return (
    <svg className="tf-hire-hero-monument" viewBox="0 0 560 520" fill="none" aria-hidden="true">
      <SculptDefs idPrefix={p} />
      <circle cx="315" cy="295" r="245" fill={`url(#${p}-glow)`} />

      <g transform="translate(305 290) rotate(-11) translate(-200 -210)" filter={`url(#${p}-shadow)`}>
        {/* Back Rim Handle Loop */}
        <path
          d="M150 96 V56 C150 22 178 -2 212 -2 C246 -2 274 22 274 56 V96"
          stroke={`url(#${p}-depth)`}
          strokeWidth="26"
          strokeLinecap="round"
          fill="none"
          transform="translate(14 8)"
        />
        <path
          d="M150 96 V56 C150 22 178 -2 212 -2 C246 -2 274 22 274 56 V96"
          stroke={`url(#${p}-face)`}
          strokeWidth="22"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M158 70 V56 C158 28 182 8 212 8 C234 8 254 20 262 38"
          stroke="rgba(255,255,255,0.52)"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* 3D Left Extruded Side Gusset */}
        <path
          d="M96 98 L46 374 C42 396 58 416 82 416 H118 L128 98 Z"
          fill={`url(#${p}-depth)`}
          stroke="rgba(0, 195, 255, 0.25)"
          strokeWidth="2"
        />

        {/* Main Tapered Tote Bag Front Panel */}
        <path
          d="M126 92 H346 C364 92 378 104 381 122 L414 374 C418 400 398 422 372 422 H108 C82 422 64 400 68 374 L98 122 C100 104 112 92 126 92 Z"
          fill={`url(#${p}-face)`}
          stroke={`url(#${p}-rim)`}
          strokeWidth="5"
        />

        {/* Top Folded Collar Band */}
        <path
          d="M124 92 H348 C362 92 374 102 376 116 L380 146 H94 L98 116 C100 102 110 92 124 92 Z"
          fill={`url(#${p}-glass)`}
          stroke="rgba(181, 240, 255, 0.45)"
          strokeWidth="2"
        />

        {/* Handle Rivet Rings */}
        <circle cx="164" cy="118" r="10" fill="#002b7a" stroke="#9beaff" strokeWidth="3.5" />
        <circle cx="288" cy="118" r="10" fill="#002b7a" stroke="#9beaff" strokeWidth="3.5" />

        {/* Specular Edge Highlight */}
        <path
          d="M116 168 L88 372 C86 384 94 396 106 398"
          stroke="rgba(255, 255, 255, 0.36)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Bold 3D Sculpted S Emblem on Bag Front */}
        <g filter={`url(#${p}-relief)`} transform="translate(242 274)">
          <path
            d="M44 -52 C24 -70 -36 -68 -36 -28 C-36 12 48 6 48 48 C48 88 -18 96 -52 72"
            stroke="#c9f6ff"
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </g>
    </svg>
  );
}

/**
 * 2. WooCommerce: Sculpted 3D Isometric Commerce Basket + Floating Product Parcel Cube + Wheels
 */
function WooCommerceMonument() {
  const p = "tf-wc";
  return (
    <svg className="tf-hire-hero-monument" viewBox="0 0 560 520" fill="none" aria-hidden="true">
      <SculptDefs idPrefix={p} />
      <circle cx="315" cy="295" r="245" fill={`url(#${p}-glow)`} />

      <g transform="translate(290 285) rotate(-10) translate(-225 -195)" filter={`url(#${p}-shadow)`}>
        {/* Floating 3D Product Parcel Cube inside Basket */}
        <g transform="translate(246 76)" filter={`url(#${p}-relief)`}>
          {/* Top Face */}
          <polygon points="0,34 62,0 124,34 62,68" fill="#67e3ff" stroke="#d4f7ff" strokeWidth="3" />
          {/* Left Face */}
          <polygon points="0,34 62,68 62,138 0,104" fill="#0077eb" stroke="#85e6ff" strokeWidth="2.5" />
          {/* Right Face */}
          <polygon points="62,68 124,34 124,104 62,138" fill="#0044b8" stroke="#5ccfff" strokeWidth="2.5" />
          {/* Package Ribbon Stripe */}
          <line x1="31" y1="17" x2="93" y2="51" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Cart Handle Arm */}
        <path
          d="M38 118 H88 C102 118 114 128 118 142 L152 292 C156 308 170 318 186 318 H378"
          stroke={`url(#${p}-depth)`}
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          transform="translate(8 10)"
        />
        <path
          d="M38 118 H88 C102 118 114 128 118 142 L152 292 C156 308 170 318 186 318 H378"
          stroke={`url(#${p}-face)`}
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Sculpted Glossy Basket Tray */}
        <path
          d="M126 160 H428 C444 160 456 174 452 190 L426 284 C422 298 408 308 394 308 H162 Z"
          fill={`url(#${p}-depth)`}
          transform="translate(12 12)"
        />
        <path
          d="M126 160 H428 C444 160 456 174 452 190 L426 284 C422 298 408 308 394 308 H162 Z"
          fill={`url(#${p}-face)`}
          stroke={`url(#${p}-rim)`}
          strokeWidth="5"
        />

        {/* Slotted 3D Ribs across Basket */}
        <line x1="205" y1="186" x2="218" y2="282" stroke="#003494" strokeWidth="14" strokeLinecap="round" />
        <line x1="275" y1="186" x2="280" y2="282" stroke="#003494" strokeWidth="14" strokeLinecap="round" />
        <line x1="345" y1="186" x2="342" y2="282" stroke="#003494" strokeWidth="14" strokeLinecap="round" />
        <line x1="205" y1="186" x2="218" y2="282" stroke="#9beaff" strokeOpacity="0.65" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="275" y1="186" x2="280" y2="282" stroke="#9beaff" strokeOpacity="0.65" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="345" y1="186" x2="342" y2="282" stroke="#9beaff" strokeOpacity="0.65" strokeWidth="3.5" strokeLinecap="round" />

        {/* Oversized 3D Wheels */}
        <g transform="translate(198 370)">
          <circle cx="6" cy="8" r="36" fill={`url(#${p}-depth)`} />
          <circle cx="0" cy="0" r="36" fill={`url(#${p}-face)`} stroke={`url(#${p}-rim)`} strokeWidth="5" />
          <circle cx="0" cy="0" r="14" fill="#c7f5ff" />
        </g>
        <g transform="translate(366 370)">
          <circle cx="6" cy="8" r="36" fill={`url(#${p}-depth)`} />
          <circle cx="0" cy="0" r="36" fill={`url(#${p}-face)`} stroke={`url(#${p}-rim)`} strokeWidth="5" />
          <circle cx="0" cy="0" r="14" fill="#c7f5ff" />
        </g>
      </g>
    </svg>
  );
}

/**
 * 3. WordPress: Extruded 3D Circular Seal Medallion Coin + Sculpted Architectural W Pillars
 */
function WordPressMonument() {
  const p = "tf-wp";
  return (
    <svg className="tf-hire-hero-monument" viewBox="0 0 560 520" fill="none" aria-hidden="true">
      <SculptDefs idPrefix={p} />
      <circle cx="315" cy="295" r="245" fill={`url(#${p}-glow)`} />

      <g transform="translate(320 300) rotate(-14)" filter={`url(#${p}-shadow)`}>
        {/* Outer Floating Accent Orbit Ring */}
        <ellipse
          cx="0"
          cy="0"
          rx="236"
          ry="165"
          stroke="rgba(0, 210, 255, 0.34)"
          strokeWidth="2.5"
          strokeDasharray="12 10"
          transform="rotate(-18)"
        />

        {/* Thick 3D Coin Depth Extrusion */}
        <circle cx="-18" cy="24" r="196" fill={`url(#${p}-depth)`} />

        {/* Main Glossy Coin Disc */}
        <circle cx="0" cy="0" r="196" fill={`url(#${p}-face)`} stroke={`url(#${p}-rim)`} strokeWidth="6" />

        {/* Recessed Inner Dish */}
        <circle
          cx="0"
          cy="0"
          r="156"
          fill="#006fe6"
          stroke="rgba(165, 236, 255, 0.55)"
          strokeWidth="4"
        />

        {/* Top Specular Gloss Arc */}
        <path
          d="M-126 -110 A166 166 0 0 1 118 -118"
          stroke="rgba(255, 255, 255, 0.55)"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Sculpted Bold W Monogram */}
        <g filter={`url(#${p}-relief)`}>
          <path
            d="M-96 -52 L-50 76 L0 -26 L50 76 L96 -52"
            stroke="#ccf7ff"
            strokeWidth="26"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="-96" cy="-52" r="13" fill="#ffffff" fillOpacity="0.55" />
          <circle cx="96" cy="-52" r="13" fill="#ffffff" fillOpacity="0.55" />
        </g>
      </g>
    </svg>
  );
}

/**
 * 4. PHP: Layered 3D Isometric Hexagon Code Core + Sculpted </ > Monoliths
 */
function PhpMonument() {
  const p = "tf-php";
  return (
    <svg className="tf-hire-hero-monument" viewBox="0 0 560 520" fill="none" aria-hidden="true">
      <SculptDefs idPrefix={p} />
      <circle cx="315" cy="295" r="245" fill={`url(#${p}-glow)`} />

      <g transform="translate(320 295) rotate(-8)" filter={`url(#${p}-shadow)`}>
        {/* Back Floating Hex Base Layer */}
        <path
          d="M0 -198 L172 -99 V99 L0 198 L-172 99 V-99 Z"
          fill={`url(#${p}-depth)`}
          transform="translate(-22 26)"
        />

        {/* Front Sculpted Glossy Hexagon Core */}
        <path
          d="M0 -198 L172 -99 V99 L0 198 L-172 99 V-99 Z"
          fill={`url(#${p}-face)`}
          stroke={`url(#${p}-rim)`}
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Recessed Hex Frame */}
        <path
          d="M0 -158 L138 -79 V79 L0 158 L-138 79 V-79 Z"
          fill="#005cd1"
          fillOpacity="0.65"
          stroke="rgba(170, 238, 255, 0.48)"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Specular Upper Left Ridge Highlight */}
        <path
          d="M-150 -86 L0 -174 L148 -88"
          stroke="rgba(255,255,255,0.48)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Sculpted 3D </> Code Chevrons */}
        <g filter={`url(#${p}-relief)`}>
          <path
            d="M-46 -46 L-100 0 L-46 46"
            stroke="#cbf7ff"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M46 -46 L100 0 L46 46"
            stroke="#cbf7ff"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <line
            x1="22"
            y1="-64"
            x2="-22"
            y2="64"
            stroke="#ffffff"
            strokeWidth="20"
            strokeLinecap="round"
          />
        </g>

        {/* Satellite Orbit API Nodes */}
        <circle cx="-176" cy="-98" r="14" fill="#00d2ff" stroke="#d4f8ff" strokeWidth="3.5" />
        <circle cx="176" cy="98" r="14" fill="#00d2ff" stroke="#d4f8ff" strokeWidth="3.5" />
        <circle cx="0" cy="-200" r="12" fill="#ffffff" stroke="#00d2ff" strokeWidth="4" />
      </g>
    </svg>
  );
}

/**
 * 5. UI/UX Designers: Tilted 3D Translucent Glass Canvas Card + Sculpted 3D Pen Nib & Palette Orb
 */
function UiUxMonument() {
  const p = "tf-ux";
  return (
    <svg className="tf-hire-hero-monument" viewBox="0 0 560 520" fill="none" aria-hidden="true">
      <SculptDefs idPrefix={p} />
      <circle cx="315" cy="295" r="245" fill={`url(#${p}-glow)`} />

      <g transform="translate(310 295)" filter={`url(#${p}-shadow)`}>
        {/* Back Tilted Wireframe Artboard Slate */}
        <g transform="rotate(11) translate(-160 -150)">
          <rect
            x="0"
            y="0"
            width="290"
            height="220"
            rx="28"
            fill="rgba(16, 40, 88, 0.72)"
            stroke="rgba(0, 210, 255, 0.45)"
            strokeWidth="3"
          />
          <rect x="26" y="28" width="96" height="20" rx="10" fill="rgba(0, 210, 255, 0.48)" />
          <rect x="26" y="64" width="236" height="14" rx="7" fill="rgba(255, 255, 255, 0.16)" />
          <rect x="26" y="90" width="182" height="14" rx="7" fill="rgba(255, 255, 255, 0.12)" />
          <rect x="26" y="130" width="110" height="62" rx="14" fill="rgba(0, 149, 255, 0.3)" stroke="rgba(140, 232, 255, 0.4)" strokeWidth="2" />
          <rect x="152" y="130" width="110" height="62" rx="14" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" />
        </g>

        {/* Floating Glossy 3D Palette / Gradient Sphere (top-left) */}
        <g transform="translate(-140 -105)">
          <circle cx="6" cy="8" r="46" fill={`url(#${p}-depth)`} />
          <circle cx="0" cy="0" r="46" fill={`url(#${p}-face)`} stroke="#bff4ff" strokeWidth="3.5" />
          <ellipse cx="-14" cy="-16" rx="14" ry="8" transform="rotate(-32 -14 -16)" fill="#ffffff" fillOpacity="0.55" />
        </g>

        {/* Main Front 3D Sculpted Vector Fountain Pen Nib */}
        <g transform="translate(22 36) rotate(-32)" filter={`url(#${p}-relief)`}>
          {/* Nib Collar / Grip Base */}
          <rect
            x="-58"
            y="84"
            width="116"
            height="72"
            rx="16"
            fill={`url(#${p}-depth)`}
            stroke={`url(#${p}-rim)`}
            strokeWidth="4"
          />

          {/* Left Bevel Wing */}
          <path
            d="M-64 88 L-108 -14 L0 -158 V88 Z"
            fill={`url(#${p}-face)`}
            stroke={`url(#${p}-rim)`}
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Right Darker Shadowed Wing for True 3D Fold */}
          <path
            d="M64 88 L108 -14 L0 -158 V88 Z"
            fill={`url(#${p}-depth)`}
            stroke="rgba(140, 232, 255, 0.52)"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Center Nib Slit & Breather Hole */}
          <line x1="0" y1="-156" x2="0" y2="-16" stroke="#dff9ff" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="0" cy="-6" r="18" fill="#001b52" stroke="#cbf7ff" strokeWidth="5" />

          {/* Glowing Bezier Curve Handles Across Tip */}
          <line x1="-130" y1="-158" x2="130" y2="-158" stroke="#00e5ff" strokeWidth="4" strokeLinecap="round" />
          <circle cx="-134" cy="-158" r="12" fill="#00d2ff" stroke="#ffffff" strokeWidth="3.5" />
          <circle cx="134" cy="-158" r="12" fill="#00d2ff" stroke="#ffffff" strokeWidth="3.5" />
          <rect x="-11" y="-170" width="22" height="22" rx="5" fill="#ffffff" stroke="#0095ff" strokeWidth="4" />
        </g>
      </g>
    </svg>
  );
}

/**
 * 6. React: Sculpted 3D Glassy Disc Core + Tri-Axial Orbital Velocity Rings & Electron Nodes
 */
function ReactMonument() {
  const p = "tf-re";
  return (
    <svg className="tf-hire-hero-monument" viewBox="0 0 560 520" fill="none" aria-hidden="true">
      <SculptDefs idPrefix={p} />
      <circle cx="315" cy="295" r="245" fill={`url(#${p}-glow)`} />

      <g transform="translate(310 295) rotate(-8)" filter={`url(#${p}-shadow)`}>
        {/* Deep Translucent Glass Backing Halo */}
        <circle
          cx="0"
          cy="0"
          r="192"
          fill="rgba(0, 68, 184, 0.28)"
          stroke="rgba(0, 210, 255, 0.25)"
          strokeWidth="2.5"
        />

        {/* Orbit 1 (Horizontal Extruded Ring) */}
        <g>
          <ellipse
            cx="0"
            cy="10"
            rx="198"
            ry="74"
            stroke={`url(#${p}-depth)`}
            strokeWidth="20"
            fill="none"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="198"
            ry="74"
            stroke={`url(#${p}-face)`}
            strokeWidth="16"
            fill="none"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="198"
            ry="74"
            stroke="#bff4ff"
            strokeOpacity="0.65"
            strokeWidth="2.5"
            fill="none"
          />
        </g>

        {/* Orbit 2 (+60deg Orbital Loop) */}
        <g transform="rotate(60)">
          <ellipse
            cx="0"
            cy="8"
            rx="198"
            ry="74"
            stroke={`url(#${p}-depth)`}
            strokeWidth="20"
            fill="none"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="198"
            ry="74"
            stroke={`url(#${p}-face)`}
            strokeWidth="16"
            fill="none"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="198"
            ry="74"
            stroke="#c9f7ff"
            strokeOpacity="0.7"
            strokeWidth="2.5"
            fill="none"
          />
        </g>

        {/* Orbit 3 (-60deg Orbital Loop) */}
        <g transform="rotate(-60)">
          <ellipse
            cx="0"
            cy="8"
            rx="198"
            ry="74"
            stroke={`url(#${p}-depth)`}
            strokeWidth="20"
            fill="none"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="198"
            ry="74"
            stroke={`url(#${p}-face)`}
            strokeWidth="16"
            fill="none"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="198"
            ry="74"
            stroke="#c9f7ff"
            strokeOpacity="0.7"
            strokeWidth="2.5"
            fill="none"
          />
        </g>

        {/* Center 3D Glossy Nucleus Sphere */}
        <g filter={`url(#${p}-relief)`}>
          <circle cx="8" cy="10" r="46" fill={`url(#${p}-depth)`} />
          <circle cx="0" cy="0" r="46" fill={`url(#${p}-face)`} stroke="#cff8ff" strokeWidth="4.5" />
          <ellipse cx="-14" cy="-16" rx="16" ry="9" transform="rotate(-30 -14 -16)" fill="#ffffff" fillOpacity="0.65" />
        </g>

        {/* Orbiting Electron Satellites */}
        <circle cx="-192" cy="16" r="14" fill="#00e5ff" stroke="#ffffff" strokeWidth="3.5" />
        <circle cx="102" cy="-166" r="13" fill="#3ad5ff" stroke="#ffffff" strokeWidth="3.5" />
        <circle cx="96" cy="168" r="12" fill="#ffffff" stroke="#00a3ff" strokeWidth="4" />
      </g>
    </svg>
  );
}

/**
 * 7. Node.js: Sculpted 3D Isometric Hexagon Runtime Core + Beveled JS Crest & Async Nodes
 */
function NodeMonument() {
  const p = "tf-nd";
  return (
    <svg className="tf-hire-hero-monument" viewBox="0 0 560 520" fill="none" aria-hidden="true">
      <SculptDefs idPrefix={p} />
      <circle cx="315" cy="295" r="245" fill={`url(#${p}-glow)`} />

      <g transform="translate(318 295) rotate(-9)" filter={`url(#${p}-shadow)`}>
        {/* Deep 3D Side Shadow Layer */}
        <path
          d="M0 -202 L176 -101 V101 L0 202 L-176 101 V-101 Z"
          fill={`url(#${p}-depth)`}
          transform="translate(-24 26)"
        />

        {/* Main Front Sculpted Node Hexagon Shield */}
        <path
          d="M0 -202 L176 -101 V101 L0 202 L-176 101 V-101 Z"
          fill={`url(#${p}-face)`}
          stroke={`url(#${p}-rim)`}
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Inner Beveled Hex Cavern */}
        <path
          d="M0 -156 L136 -78 V78 L0 156 L-136 78 V-78 Z"
          fill="#002b7a"
          fillOpacity="0.6"
          stroke="rgba(165, 240, 255, 0.55)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Specular Upper-Left Rim Glow */}
        <path
          d="M-156 -88 L0 -178 L154 -90"
          stroke="rgba(255,255,255,0.52)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Sculpted Architectural "JS" Isometric Ribbon */}
        <g filter={`url(#${p}-relief)`}>
          {/* J stroke */}
          <path
            d="M-26 -58 V32 C-26 58 -54 72 -78 58"
            stroke="#cff8ff"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* S curve */}
          <path
            d="M84 -42 C72 -62 24 -64 24 -32 C24 2 90 2 90 36 C90 66 36 72 16 50"
            stroke="#ffffff"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>

        {/* Event-Loop Vertex Nodes */}
        <circle cx="0" cy="-202" r="14" fill="#00e5ff" stroke="#ffffff" strokeWidth="3.5" />
        <circle cx="176" cy="101" r="13" fill="#3ad5ff" stroke="#ffffff" strokeWidth="3.5" />
        <circle cx="-176" cy="101" r="13" fill="#3ad5ff" stroke="#ffffff" strokeWidth="3.5" />
      </g>
    </svg>
  );
}

/**
 * 8. Laravel: Sculpted 3D Isometric Stacked Prism Architecture Inspired by Laravel Cube Frame
 */
function LaravelMonument() {
  const p = "tf-lv";
  return (
    <svg className="tf-hire-hero-monument" viewBox="0 0 560 520" fill="none" aria-hidden="true">
      <SculptDefs idPrefix={p} />
      <circle cx="315" cy="295" r="245" fill={`url(#${p}-glow)`} />

      <g transform="translate(308 292) rotate(-7)" filter={`url(#${p}-shadow)`}>
        {/* Back Isometric Container Card */}
        <path
          d="M-190 -72 L-22 -166 L190 -46 L190 108 L18 202 L-190 86 Z"
          fill={`url(#${p}-depth)`}
          fillOpacity="0.65"
          stroke="rgba(0, 210, 255, 0.36)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Elevated Left Tall Isometric Pillar */}
        <g filter={`url(#${p}-relief)`}>
          {/* Top diamond */}
          <polygon
            points="-136,-116 -64,-158 8,-116 -64,-74"
            fill="#67e3ff"
            stroke="#dffaff"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Left face */}
          <polygon
            points="-136,-116 -64,-74 -64,126 -136,84"
            fill={`url(#${p}-face)`}
            stroke={`url(#${p}-rim)`}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Right face */}
          <polygon
            points="-64,-74 8,-116 8,84 -64,126"
            fill={`url(#${p}-depth)`}
            stroke="rgba(165, 240, 255, 0.55)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Bottom Connecting Bridge Cube */}
        <g filter={`url(#${p}-relief)`}>
          <polygon
            points="-64,42 18,-4 102,42 18,88"
            fill="#47dcff"
            stroke="#d4f9ff"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <polygon
            points="-64,42 18,88 18,162 -64,116"
            fill={`url(#${p}-face)`}
            stroke={`url(#${p}-rim)`}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <polygon
            points="18,88 102,42 102,116 18,162"
            fill={`url(#${p}-depth)`}
            stroke="rgba(165, 240, 255, 0.5)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Right Floating Module Cube */}
        <g filter={`url(#${p}-relief)`}>
          <polygon
            points="58,-54 128,-94 198,-54 128,-14"
            fill="#85ecff"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <polygon
            points="58,-54 128,-14 128,88 58,48"
            fill={`url(#${p}-face)`}
            stroke={`url(#${p}-rim)`}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <polygon
            points="128,-14 198,-54 198,48 128,88"
            fill={`url(#${p}-depth)`}
            stroke="rgba(165, 240, 255, 0.55)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Glowing Framework Connection Trace */}
        <circle cx="-64" cy="-158" r="10" fill="#ffffff" stroke="#00c3ff" strokeWidth="3.5" />
        <circle cx="128" cy="-94" r="10" fill="#ffffff" stroke="#00c3ff" strokeWidth="3.5" />
        <circle cx="18" cy="162" r="10" fill="#00e5ff" stroke="#ffffff" strokeWidth="3" />
      </g>
    </svg>
  );
}

/**
 * Renders a completely distinct, role-specific 3D glossy emblem per Hire route.
 */
export default function HireMonumentEmblem({ kind }: { kind: HeroIconKind }) {
  switch (kind) {
    case "shopify":
      return <ShopifyMonument />;
    case "cart":
      return <WooCommerceMonument />;
    case "layers":
      return <WordPressMonument />;
    case "design":
      return <UiUxMonument />;
    case "react":
      return <ReactMonument />;
    case "node":
      return <NodeMonument />;
    case "laravel":
      return <LaravelMonument />;
    default:
      return <PhpMonument />;
  }
}
