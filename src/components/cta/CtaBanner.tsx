import React from "react";
import { cx } from "@/components/types";

export interface CtaBannerProps {
  /** Leading text before the highlighted accent word/phrase. */
  titlePrefix?: string;
  /** Single highlighted word or short phrase rendered in TechForbs blue/cyan gradient. */
  titleAccent?: string;
  /** Trailing headline copy after `titleAccent` (or full plain title when no accent is passed). */
  title?: string;
  /** CTA button label shown below the left headline. */
  ctaLabel?: string;
  /** Anchor or route target for the CTA button. */
  ctaHref?: string;
  /** Optional className appended to `.cta-banner`. */
  className?: string;
}

/**
 * Shared CTA Banner styled with dark facet lighting, 6 continuously drifting
 * blue/cyan triangles, uniform rounded corners, page-tailored headline with
 * accent highlight + left CTA button, and Sunil Panchani portrait on the right.
 */
export default function CtaBanner({
  titlePrefix,
  titleAccent,
  title = "",
  ctaLabel = "Book a call",
  ctaHref = "#contact-section",
  className,
}: CtaBannerProps) {
  return (
    <div className={cx("cta-banner", className)}>
      {/* Minimal geometric dark facet & 6 gently floating TechForbs blue/cyan triangles */}
      <svg
        className="tf-cta-triangles-bg"
        viewBox="0 0 1200 360"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="tfCtaBlueGlow" cx="78%" cy="48%" r="52%">
            <stop offset="0%" stopColor="#0077ff" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#00a3ff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#0d0e15" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tfCtaFacet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#0077ff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1200" height="360" fill="url(#tfCtaBlueGlow)" />
        <polygon points="520,0 1200,0 1200,360 790,360" fill="url(#tfCtaFacet)" />
        <polygon points="0,360 320,190 590,360" fill="#0077ff" fillOpacity="0.028" />

        {/* 6 Clean Floating Triangles */}
        <polygon
          className="tf-cta-tri tf-cta-tri--1"
          points="72,248 84,234 90,251"
          fill="#00a3ff"
          fillOpacity="0.72"
        />
        <polygon
          className="tf-cta-tri tf-cta-tri--2"
          points="158,34 170,46 153,53"
          fill="#00d2ff"
          fillOpacity="0.82"
        />
        <polygon
          className="tf-cta-tri tf-cta-tri--3"
          points="426,56 440,46 435,64"
          fill="#00e5ff"
          fillOpacity="0.78"
        />
        <polygon
          className="tf-cta-tri tf-cta-tri--4"
          points="592,298 604,309 587,315"
          fill="#00d2ff"
          fillOpacity="0.62"
        />
        <polygon
          className="tf-cta-tri tf-cta-tri--5"
          points="842,42 855,34 850,49"
          fill="#0077ff"
          fillOpacity="0.85"
        />
        <polygon
          className="tf-cta-tri tf-cta-tri--6"
          points="1116,274 1128,262 1131,278"
          fill="#00e5ff"
          fillOpacity="0.75"
        />
      </svg>

      <div className="cta-banner-caption">
        <h3 className="cta-banner-title">
          {titlePrefix ? `${titlePrefix} ` : ""}
          {titleAccent ? (
            <>
              <span className="tf-portal-accent">{titleAccent}</span>
              {title ? ` ${title}` : ""}
            </>
          ) : (
            title
          )}
        </h3>
        <div className="cta-banner-action-wrap">
          <a href={ctaHref} className="tf-cta-banner-btn">
            {ctaLabel}
          </a>
        </div>
      </div>

      <div className="cta-banner-right">
        <div className="cta-bn__ceo">
          <div className="cta-bn__img">
            <img
              src="/images/technologies/sunil-panchani-director.webp"
              loading="lazy"
              decoding="async"
              width={120}
              height={120}
              alt="Sunil Panchani photo, Founder & Director of TechForbs"
              title="Sunil Panchani, Founder & Director of TechForbs"
              className="img_cover"
            />
          </div>
          <div className="cta-bn__content">
            <h4 className="cta-bn__name">Sunil Panchani</h4>
            <p className="cta-bn__position">Founder &amp; Director</p>
          </div>
        </div>
      </div>
    </div>
  );
}
