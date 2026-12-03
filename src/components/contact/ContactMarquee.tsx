"use client";

import React from "react";
import { cx, type SectionBaseProps } from "@/components/types";

export interface ContactMarqueeProps extends SectionBaseProps {
  text?: string;
}

const DEFAULT_MARQUEE_TEXT =
  "Global Innovation · Scalable Web Platforms · Certified Specialists · TechForbs Delivery";

/**
 * Shared scrolling marquee ribbon placed right above the Footer (reused across
 * both ContactSection on the homepage and inner service pages).
 */
export default function ContactMarquee({
  className,
  text = DEFAULT_MARQUEE_TEXT,
}: ContactMarqueeProps = {}) {
  return (
    <div
      className={cx("contact__marquee", className)}
      aria-label="Global Innovation Marquee"
    >
      <div className="contact__marquee-track">
        <div className="contact__marquee-text title_huge">{text}</div>
        <div className="contact__marquee-text title_huge" aria-hidden="true">
          {text}
        </div>
      </div>
    </div>
  );
}
