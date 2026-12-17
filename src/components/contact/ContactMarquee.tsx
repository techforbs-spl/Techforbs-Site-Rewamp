"use client";

import React from "react";
import { cx, type SectionBaseProps } from "@/components/types";

export interface ContactMarqueeProps extends SectionBaseProps {
  text?: string;
}

const DEFAULT_MARQUEE_TEXT =
  "Global Innovation · Scalable Web Platforms · Dedicated Specialists · TechForbs Delivery";

/**
 * Shared scrolling marquee ribbon placed right above the Footer (reused across
 * both ContactSection on the homepage and inner service pages).
 */
export default function ContactMarquee({
  className,
  text = DEFAULT_MARQUEE_TEXT,
}: ContactMarqueeProps = {}) {
  const normalizedText = text.replace(/[\s·\u00B7]+$/, "").trim();
  const displayRun = `${normalizedText}\u00A0\u00B7\u00A0`;

  return (
    <div
      className={cx("contact__marquee", className)}
      aria-label="Global Innovation Marquee"
    >
      <div className="contact__marquee-track">
        <div className="contact__marquee-text title_huge">{displayRun}</div>
        <div className="contact__marquee-text title_huge" aria-hidden="true">
          {displayRun}
        </div>
      </div>
    </div>
  );
}
