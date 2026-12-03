"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface CustomWordPressPillar {
  id: string;
  num: string;
  tabTitle: string;
  tabMeta: string;
  badge: string;
  heading: string;
  summary: string;
  deliverables: string[];
  stack: string[];
  ctaLabel: string;
}

const CUSTOM_WP_PILLARS: CustomWordPressPillar[] = [
  {
    id: "headless-wp",
    num: "01",
    tabTitle: "Headless WordPress + Next.js",
    tabMeta: "WPGraphQL · REST API · Edge SSR",
    badge: "DECOUPLED ARCHITECTURE",
    heading: "Editorial WordPress CMS paired with a sub-second Next.js storefront or app",
    summary:
      "Keep WordPress for the editorial team while delivering statically generated and server-rendered React/Next.js frontends over WPGraphQL or authenticated REST endpoints.",
    deliverables: [
      "Typed WPGraphQL schema with incremental static revalidation (ISR)",
      "Secure preview mode so editors review drafts live before publishing",
      "Unified SEO metadata, sitemaps, and structured JSON-LD parity",
    ],
    stack: ["WPGraphQL", "Next.js", "REST API", "ISR"],
    ctaLabel: "Inquire about Headless WP",
  },
  {
    id: "multisite-networks",
    num: "02",
    tabTitle: "WordPress Multisite & Localization",
    tabMeta: "Multi-region · Role governance · Shared design tokens",
    badge: "ENTERPRISE NETWORKS",
    heading: "Launch regional, franchise, or brand microsites from one governed codebase",
    summary:
      "Manage dozens of regional domains, currencies, and languages under one hardened WordPress Multisite network with granular super-admin governance.",
    deliverables: [
      "Shared block & component library with per-site brand token overrides",
      "WPML / Polylang hreflang routing and localized media libraries",
      "Per-site user capabilities, approval workflows & audit logs",
    ],
    stack: ["WP Multisite", "WPML", "Domain Mapping", "SSO"],
    ctaLabel: "Inquire about Multisite",
  },
  {
    id: "bespoke-portals",
    num: "03",
    tabTitle: "Bespoke Portals & Custom Taxonomies",
    tabMeta: "CPT architecture · Membership · Billing workflows",
    badge: "TAILORED PLATFORMS",
    heading: "Engineered post types, dashboards, and gated client experiences",
    summary:
      "Extend WordPress beyond marketing blogs into structured product catalogs, partner directories, LMS portals, and recurring subscription hubs.",
    deliverables: [
      "Normalized custom database tables alongside ACF Pro relational models",
      "Private client dashboards with Stripe billing & role-gated resources",
      "Custom editorial validation rules & multi-stage publishing queues",
    ],
    stack: ["Custom Post Types", "ACF Pro", "Custom DB Tables", "Stripe"],
    ctaLabel: "Inquire about Portals",
  },
  {
    id: "zero-loss-migration",
    num: "04",
    tabTitle: "Platform Rebuilds & 301 SEO Migrations",
    tabMeta: "Webflow · Wix · Legacy WP -> Clean WP",
    badge: "ZERO-DOWNTIME CUTOVER",
    heading: "Migrate legacy or page-builder sites cleanly without losing search equity",
    summary:
      "Extract messy shortcodes and bloated DOM markup from legacy builders into clean modular WordPress blocks while preserving every URL, meta tag, and traffic signal.",
    deliverables: [
      "Automated URL inventory with verified server-level 301 redirect map",
      "Lossless content, media & schema extraction from Webflow, Elementor, or Divi",
      "Side-by-side staging DNS cutover & Google Search Console verification",
    ],
    stack: ["301 Redirect Map", "Schema Parity", "Staging Cutover", "Clean DOM"],
    ctaLabel: "Inquire about Migration",
  },
];

export default function WordPressCustomTabs({
  contactHref = "/#contact-section",
}: {
  contactHref?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CUSTOM_WP_PILLARS[activeIndex];

  return (
    <div className="tf-wp-tabs-shell">
      <div className="tf-wp-tabs-list" role="tablist" aria-label="Custom WordPress capabilities">
        {CUSTOM_WP_PILLARS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`tf-wp-tab-btn${isActive ? " is-active" : ""}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="tf-wp-tab-num">{item.num}</span>
              <span className="tf-wp-tab-copy">
                <span className="tf-wp-tab-title">{item.tabTitle}</span>
                <span className="tf-wp-tab-meta">{item.tabMeta}</span>
              </span>
              <span className="tf-wp-tab-arrow" aria-hidden="true">
                →
              </span>
            </button>
          );
        })}
      </div>

      <article className="tf-wp-tabs-stage tf-sig-card" role="tabpanel" aria-live="polite">
        <div>
          <div className="tf-wp-tabs-stage-top">
            <span className="tf-inner-chip tf-inner-chip--accent">{current.badge}</span>
            <span className="tf-wp-stage-index">OPTION {current.num} / 04</span>
          </div>

          <h3 className="tf-inner-h3 tf-inner-h3--lg">{current.heading}</h3>
          <p className="tf-inner-body">{current.summary}</p>

          <div className="tf-wp-stage-box">
            <div className="tf-wp-deliverables-label">Architecture Deliverables</div>
            <ul className="tf-inner-checklist">
              {current.deliverables.map((point) => (
                <li key={point}>
                  <svg
                    className="tf-inner-check-icon"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="tf-wp-stage-footer">
          <div className="tf-inner-chips">
            {current.stack.map((tech) => (
              <span key={tech} className="tf-inner-chip">
                {tech}
              </span>
            ))}
          </div>
          <Link href={contactHref} className="tf-inner-btn-primary">
            <span>{current.ctaLabel}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </div>
  );
}
