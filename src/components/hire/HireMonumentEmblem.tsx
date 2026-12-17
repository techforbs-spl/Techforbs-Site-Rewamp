import React from "react";
import type { HeroIconKind } from "@/data/servicePortalTypes";

interface OriginalLogoSpec {
  src: string;
  alt: string;
  accentRgb: string;
  tiltDeg?: number;
}

const DEFAULT_HIRE_LOGO: OriginalLogoSpec = {
  src: "/images/technologies/6613b9a8135ca957aa3d95c4_php.svg",
  alt: "PHP official logo",
  accentRgb: "119, 123, 179",
  tiltDeg: -8,
};

const ORIGINAL_HIRE_LOGOS: Partial<Record<HeroIconKind, OriginalLogoSpec>> = {
  shopify: {
    src: "/images/services/all_ref_assets/6630d6857a8936e1553d8ccd_shopify.svg",
    alt: "Shopify official logo",
    accentRgb: "149, 191, 70",
    tiltDeg: -10,
  },
  cart: {
    src: "/images/technologies/6613b99db664ec9b28788819_woocom.svg",
    alt: "WooCommerce official logo",
    accentRgb: "127, 84, 179",
    tiltDeg: -8,
  },
  layers: {
    src: "/images/ui/wordpress-original.svg",
    alt: "WordPress official logo",
    accentRgb: "33, 117, 155",
    tiltDeg: -8,
  },
  code: DEFAULT_HIRE_LOGO,
  design: {
    src: "/images/ui/figma-original.svg",
    alt: "Figma UI/UX official logo",
    accentRgb: "162, 89, 255",
    tiltDeg: -9,
  },
  react: {
    src: "/images/technologies/6613b9d1ecb1cc050a0e9b21_react.svg",
    alt: "React official logo",
    accentRgb: "97, 218, 251",
    tiltDeg: -8,
  },
  node: {
    src: "/images/technologies/6613ba19ecc9cd312295669d_nodevg.svg",
    alt: "Node.js official logo",
    accentRgb: "131, 205, 41",
    tiltDeg: -8,
  },
  laravel: {
    src: "/images/technologies/6630d61c4c4edfd2fc11e5c4_laravel.svg",
    alt: "Laravel official logo",
    accentRgb: "255, 45, 32",
    tiltDeg: -8,
  },
};

/**
 * Renders the authentic official technology logo tilted in the bottom-right
 * hero position with a soft brand-matched ambient aura.
 */
export default function HireMonumentEmblem({ kind }: { kind: HeroIconKind }) {
  const logo = ORIGINAL_HIRE_LOGOS[kind] ?? DEFAULT_HIRE_LOGO;

  return (
    <div
      className="tf-hire-hero-monument"
      tabIndex={0}
      aria-label={logo.alt}
      style={
        {
          "--tf-hire-brand-rgb": logo.accentRgb,
          "--tf-hire-tilt": `${logo.tiltDeg ?? -9}deg`,
        } as React.CSSProperties
      }
    >
      <div className="tf-hire-monument-glow" />
      <img
        src={logo.src}
        alt={logo.alt}
        title={logo.alt}
        width={340}
        height={340}
        loading="eager"
        decoding="sync"
        className="tf-hire-original-logo-img"
      />
    </div>
  );
}
