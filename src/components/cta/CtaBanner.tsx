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
  /** Optional custom right-column leader portrait or developer animation asset path. */
  visualSrc?: string;
  /** Optional alt description for `visualSrc`. */
  visualAlt?: string;
  /** Rendering mode inside the circular frame (`contain` for developer animations, `cover` for portraits). */
  visualFit?: "cover" | "contain";
  /** Optional leader or team heading shown below the visual. */
  leaderName?: string;
  /** Optional subtitle or role shown below `leaderName`. */
  leaderRole?: string;
  /** Optional className appended to `.cta-banner`. */
  className?: string;
}

/**
 * Shared CTA Banner styled with dark facet lighting, subtle TechForbs blue/cyan geometry,
 * uniform rounded corners, page-tailored headline + CTA button, and customizable right-column
 * portrait or developer animation.
 */
export default function CtaBanner({
  titlePrefix,
  titleAccent,
  title = "",
  ctaLabel = "Book a call",
  ctaHref = "#contact-section",
  visualSrc = "/images/team/karan-pawar-framed.jpg",
  visualAlt,
  visualFit = "cover",
  leaderName = "Karan Pawar",
  leaderRole = "Team Lead & Senior Developer",
  className,
}: CtaBannerProps) {
  const isAnim = visualFit === "contain";
  const resolvedAlt =
    visualAlt || `${leaderName} — ${leaderRole} at TechForbs`;

  return (
    <div className={cx("cta-banner", className)}>
      {/* Minimal geometric dark facet & TechForbs blue/cyan accent */}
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
          <div className={cx("cta-bn__img", isAnim && "is-anim")}>
            <img
              src={visualSrc}
              loading="lazy"
              decoding="async"
              width={148}
              height={148}
              alt={resolvedAlt}
              title={leaderName}
              className={isAnim ? undefined : "img_cover"}
              style={isAnim ? undefined : { objectPosition: "center 26%" }}
            />
          </div>
          <div className="cta-bn__content">
            <h4 className="cta-bn__name">{leaderName}</h4>
            <p className="cta-bn__position">{leaderRole}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
