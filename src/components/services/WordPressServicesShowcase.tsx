"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cx } from "@/components/types";

export interface WordPressShowcaseItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  stack: string[];
  idealFor: string;
}

const WORDPRESS_SHOWCASE_ITEMS: WordPressShowcaseItem[] = [
  {
    id: "wordpress-theme-development-and-customization",
    title: "WordPress theme development and customization",
    tagline: "Pixel-accurate custom themes & safe child-theme refactors",
    description:
      "We build lightweight custom WordPress themes directly from Figma using Gutenberg blocks and ACF — eliminating bloated multipurpose page builders. Already have a theme? We customize layouts, templates, and design tokens safely through child themes.",
    deliverables: [
      "Custom Gutenberg / Full Site Editing (FSE) & ACF Pro blocks",
      "Figma-to-WordPress responsive build with 90+ speed baseline",
      "Safe child-theme customization without breaking future updates",
      "Reusable section library so marketing teams publish independently",
    ],
    stack: ["Gutenberg", "ACF Pro", "Custom PHP", "SCSS / CSS"],
    idealFor: "Brands needing a custom visual identity or clean theme upgrade.",
  },
  {
    id: "wordpress-plugin-development",
    title: "WordPress plugin development",
    tagline: "Bespoke functionality built cleanly to WP coding standards",
    description:
      "When off-the-shelf plugins slow down your site or force awkward workarounds, we engineer lightweight object-oriented plugins tailored to your exact business logic, custom post types, roles, and third-party APIs.",
    deliverables: [
      "Modular OOP plugin architecture with clean hooks & shortcodes",
      "Custom post types, taxonomies, meta boxes & admin dashboards",
      "REST API endpoints & bi-directional webhook integrations",
      "Sanitized, nonce-verified, and PHP 8.x compatible code",
    ],
    stack: ["WordPress Plugin API", "PHP 8+", "WP REST API", "MySQL"],
    idealFor: "Portals, booking engines, calculators & custom business rules.",
  },
  {
    id: "plugin-installation-and-integration",
    title: "Plugin installation and integration",
    tagline: "Vetted setup, conflict resolution & CRM/payment wiring",
    description:
      "Installing dozens of unvetted plugins creates security holes and layout breaks. We audit, install, configure, and integrate proven ecosystem plugins cleanly — connecting forms, multilingual content, e-commerce, and your CRM.",
    deliverables: [
      "Plugin audit to replace overlapping or vulnerable extensions",
      "Clean setup of WooCommerce, WPML/Polylang, ACF & WPForms",
      "CRM, HubSpot, Mailchimp, Stripe & ERP webhook integration",
      "Regression testing across desktop, mobile & checkout flows",
    ],
    stack: ["WooCommerce", "WPML", "WPForms", "CRM / Stripe APIs"],
    idealFor: "Teams connecting marketing, commerce, and ops tools to WordPress.",
  },
  {
    id: "custom-wordpress-development",
    title: "Custom WordPress development",
    tagline: "Enterprise portals, multisite networks & headless builds",
    description:
      "We turn WordPress into a resilient digital platform — building multi-region multisite networks, gated membership or client portals, and headless WordPress + React/Next.js applications engineered for high traffic.",
    deliverables: [
      "WordPress Multisite & multi-region localization architecture",
      "Headless WordPress (WPGraphQL / REST) paired with Next.js or React",
      "Role-based membership, editorial approval & gated content portals",
      "Safe migrations from legacy CMS platforms with 301 SEO preservation",
    ],
    stack: ["Multisite", "Headless Next.js", "WPGraphQL", "Custom Roles"],
    idealFor: "High-traffic publishers, franchises, and enterprise marketing sites.",
  },
  {
    id: "wordpress-website-optimization",
    title: "WordPress website optimization",
    tagline: "Sub-second loads & 90+ Core Web Vitals performance",
    description:
      "Slow WordPress websites bleed conversions and search rankings. We profile slow database queries, strip unused CSS/JS payloads, optimize images to WebP, and configure multi-layer object/page caching and CDN delivery.",
    deliverables: [
      "Database query profiling, indexing & wp_options autoload cleanup",
      "Critical CSS extraction, script deferral & unused asset removal",
      "Redis object caching, full-page caching & Cloudflare CDN tuning",
      "Before/after Core Web Vitals (LCP, INP, CLS) benchmark report",
    ],
    stack: ["Core Web Vitals", "Redis Cache", "Cloudflare CDN", "WebP"],
    idealFor: "Existing WordPress sites failing mobile speed or SEO vitals.",
  },
  {
    id: "wordpress-maintenance",
    title: "WordPress maintenance",
    tagline: "Staging-first updates, backups & 24/7 security care",
    description:
      "Keep your WordPress site fast, patched, and online without babysitting updates. Every core, theme, and plugin update is tested on staging first, backed by automated off-site snapshots, malware firewall rules, and uptime alerts.",
    deliverables: [
      "Weekly core, theme & plugin updates verified on staging first",
      "Automated daily off-site backups with rapid 1-click restore",
      "Malware scanning, WAF firewall rules & brute-force hardening",
      "24/7 uptime monitoring, broken-link audits & priority bug fixes",
    ],
    stack: ["Staging QA", "Daily Backups", "WAF Security", "24/7 Uptime"],
    idealFor: "Businesses wanting worry-free production reliability and SLAs.",
  },
];

export default function WordPressServicesShowcase({
  contactHref = "/#contact-section",
}: {
  contactHref?: string;
} = {}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = WORDPRESS_SHOWCASE_ITEMS[activeIndex];

  return (
    <div className="tf-wp-explorer">
      {/* Left Interactive Selector List */}
      <div className="tf-wp-selector-list" role="tablist" aria-label="WordPress Services">
        {WORDPRESS_SHOWCASE_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`wp-panel-${item.id}`}
              onClick={() => setActiveIndex(idx)}
              className={cx("tf-wp-selector-btn", isActive && "is-active")}
            >
              <div className="tf-wp-selector-left">
                <span className="tf-wp-selector-num">0{idx + 1}</span>
                <span className="tf-wp-selector-title">{item.title}</span>
              </div>
              <span aria-hidden="true" className="tf-wp-selector-arrow">
                →
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Detail Panel */}
      <div id={`wp-panel-${active.id}`} role="tabpanel" className="tf-wp-detail-panel">
        <div>
          <div className="tf-wp-detail-head">
            <span className="tf-inner-eyebrow">
              SERVICE 0{activeIndex + 1} OF 0{WORDPRESS_SHOWCASE_ITEMS.length}
            </span>
            <span className="tf-wp-detail-tagline">{active.tagline}</span>
          </div>

          <h3 className="tf-inner-h3 tf-inner-h3--lg">{active.title}</h3>
          <p className="tf-inner-body">{active.description}</p>

          <div className="tf-wp-deliverables-box">
            <div className="tf-wp-deliverables-label">What&apos;s included</div>
            <ul className="tf-inner-checklist">
              {active.deliverables.map((d) => (
                <li key={d}>
                  <svg
                    width="16"
                    height="16"
                    className="tf-inner-check-icon"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M5 10.5l3.2 3.2L15 7"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="tf-wp-detail-footer">
          <div className="tf-inner-chips">
            {active.stack.map((tech) => (
              <span key={tech} className="tf-inner-chip tf-inner-chip--accent">
                {tech}
              </span>
            ))}
          </div>
          <Link href={contactHref} className="tf-inner-btn-primary">
            <span>Request this service</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
