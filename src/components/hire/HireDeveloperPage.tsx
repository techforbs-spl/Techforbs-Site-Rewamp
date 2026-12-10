import React from "react";
import Navbar from "../navigation/Navbar";
import BrandLogos from "../brand-logos/BrandLogos";
import TestimonialsSection from "../testimonials/TestimonialsSection";
import ContactSection from "../contact/ContactSection";
import CtaBanner from "../cta/CtaBanner";
import Footer from "../footer/Footer";
import SmoothScroll from "../smooth-scroll/SmoothScroll";
import HireFaqAccordion from "./HireFaqAccordion";
import HireMonumentEmblem from "./HireMonumentEmblem";
import HireClientInteractions from "./HireClientInteractions";
import PortalBgDecor from "../services/PortalBgDecor";
import { StatMetricCard } from "./StatMetricHelpers";
import type { HeroIconKind } from "@/data/servicePortalTypes";
import type { HireDeveloperConfig } from "@/data/hireDevelopers";

const ENGAGEMENT_TIER_META = [
  {
    cadence: "On-Demand / Hourly",
    highlights: [
      "Pay-as-you-go weekly billing",
      "Zero long-term commitment",
      "Full source & asset ownership",
    ],
  },
  {
    cadence: "Full-Time · Recommended",
    highlights: [
      "Dedicated single-project focus",
      "Direct workflow & time-zone sync",
      "Daily updates & sprint velocity",
    ],
  },
  {
    cadence: "Managed Multi-Role Pod",
    highlights: [
      "Builders, QA & design leads",
      "Elastic capacity as scope grows",
      "End-to-end delivery management",
    ],
  },
] as const;

function TierIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 12 12 17 22 12" />
      <polyline points="2 17 12 22 22 17" />
    </svg>
  );
}

function CyanCheckIcon() {
  return (
    <span className="tf-hire-check" aria-hidden="true">
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}

/**
 * Shared dark-theme renderer for all Hire Developer / Designer pages
 * (/hire-shopify-developers, /hire-woocommerce-developers, /hire-wordpress-developers,
 * /hire-php-developers, /hire-react-developers, /hire-node-js-developers,
 * /hire-laravel-developers, /hire-ui-ux-designers).
 */
export default function HireDeveloperPage({
  config,
}: {
  config: HireDeveloperConfig;
}) {
  const isFiveCols = config.numbers.stats.length >= 5;

  return (
    <SmoothScroll>
      <div className="tf-wp-portal-page tf-hire-page">
        <Navbar />
        <HireClientInteractions />

        <main>
          {/* =================================================================
              01. CHE IT-INSPIRED HIRE HERO WITH HOMEPAGE BLUE/CYAN BORDER FRAME
              ================================================================= */}
          <div className="tf-hire-hero-shell">
            <div className="tf-hire-hero-gradient" aria-hidden="true" />
            <section className="tf-hire-hero">
              {/* Scattered ambient triangles & glowing blue/cyan shards */}
              <svg
                className="tf-hire-hero-particles"
                viewBox="0 0 1440 680"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <polygon className="tf-cta-tri tf-cta-tri--1" points="145,258 158,242 163,262" fill="#00d2ff" fillOpacity="0.82" />
                <polygon className="tf-cta-tri tf-cta-tri--2" points="256,160 266,148 271,164" fill="#0077ff" fillOpacity="0.85" />
                <polygon className="tf-cta-tri tf-cta-tri--3" points="384,186 394,196 378,201" fill="#00e5ff" fillOpacity="0.72" />
                <polygon className="tf-cta-tri tf-cta-tri--4" points="916,138 928,128 925,145" fill="#00d2ff" fillOpacity="0.86" />
                <polygon className="tf-cta-tri tf-cta-tri--5" points="240,545 253,533 257,550" fill="#0077ff" fillOpacity="0.78" />
                <polygon className="tf-cta-tri tf-cta-tri--6" points="642,462 652,473 636,478" fill="#00d2ff" fillOpacity="0.7" />
                <line x1="380" y1="194" x2="394" y2="216" stroke="#00d2ff" strokeOpacity="0.48" strokeWidth="1.4" />
                <line x1="992" y1="210" x2="972" y2="232" stroke="#0077ff" strokeOpacity="0.52" strokeWidth="1.5" />
                <line x1="138" y1="452" x2="122" y2="470" stroke="#00d2ff" strokeOpacity="0.45" strokeWidth="1.4" />
                <line x1="1325" y1="540" x2="1340" y2="554" stroke="#00e5ff" strokeOpacity="0.5" strokeWidth="1.4" />
              </svg>

              <div className="container-1116">
                <div className="tf-hire-hero-content">
                  <h1 className="tf-hire-hero-title">
                    {config.hero.titlePrefix} {config.hero.circledWord} {config.hero.titleSuffix}
                  </h1>
                  <p className="tf-hire-hero-desc">{config.hero.description}</p>
                  <div className="tf-hire-hero-actions">
                    <a href="#contact-section" className="tf-hire-outline-btn">
                      {config.hero.ctaLabel}
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom-right tilted 3D glossy emblem */}
              <HireMonumentEmblem kind={config.hero.icon} />

              {/* Minimal bottom scroll indicator pill matching reference */}
              <a
                href="#hire-overview"
                className="tf-hire-scroll-pill"
                aria-label="Scroll to overview"
              />
            </section>
          </div>

          {/* =================================================================
              02. OUR CLIENTS LOGO GRID
              ================================================================= */}
          <section id="hire-overview" className="tf-hire-clients-band tf-portal-section-rel">
            <PortalBgDecor mirror />
            <div className="container-1116">
              <div className="tf-hire-clients-head">
                <div className="body-smaller text-uppercase section-label">TRUSTED WORLDWIDE</div>
                <h2 className="tech-section-title" style={{ marginTop: "0.75rem" }}>
                  {config.clientsHeading}
                </h2>
              </div>
            </div>
            <BrandLogos className="tf-hire-brand-grid" />
          </section>

          {/* =================================================================
              03. OVERVIEW & CAPABILITIES + STICKY FOUNDER CARD
              ================================================================= */}
          <section className="tf-hire-section tf-portal-section-rel tf-hire-sticky-safe">
            <PortalBgDecor />
            <div className="container-1116">
              <div className="tf-hire-overview-split">
                <div className="tf-hire-overview-main">
                  <div className="body-smaller text-uppercase section-label">
                    {config.overview.kicker}
                  </div>
                  <h2 className="tech-section-title" style={{ marginTop: "0.85rem" }}>
                    {config.overview.heading}{" "}
                    <span className="tf-portal-accent">{config.overview.subheading}</span>
                  </h2>

                  <div className="tf-hire-prose">
                    {config.overview.introParagraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {/* Platform Benefits Card */}
                  <div className="tf-hire-editorial-card">
                    <p className="tf-hire-lead">{config.overview.benefitsLead}</p>
                    <ul className="tf-hire-checklist" role="list">
                      {config.overview.benefitsList.map((item) => (
                        <li key={item}>
                          <CyanCheckIcon />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="tf-hire-prose">
                    {config.overview.expertiseParagraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {/* Core Service Capabilities Grid */}
                  <div className="tf-hire-capabilities-grid">
                    {config.overview.capabilitiesList.map((cap, idx) => (
                      <article key={cap} className="benefits_item tf-hire-cap-card">
                        <div className="tf-portal-card-icon">
                          <span className="tf-hire-cap-num">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="tf-portal-card-title" style={{ marginBottom: 0 }}>
                          {cap}
                        </h3>
                      </article>
                    ))}
                  </div>

                  <div className="tf-hire-prose">
                    {config.overview.closingParagraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                {/* Sticky Right Engineering Card (Dedicated Hire Showcase) */}
                <aside className="tech-aside mobile-fixed is-sticky">
                  <div className="cta-bn__ceo">
                    <div className="hide-mob-landscape">
                      <div className="cta-bn__img">
                        <img
                          src="/images/hire/hire-pages-aside.jpeg"
                          loading="lazy"
                          decoding="async"
                          width={192}
                          height={192}
                          alt={`${config.hero.roleTitle} workspace at TechForbs`}
                          title={config.hero.roleTitle}
                          className="img_cover"
                          style={{ objectPosition: "center center" }}
                        />
                      </div>
                      <div className="cta-bn__content">
                        <div className="cta-bn__name">{config.hero.roleTitle}</div>
                        <div className="cta-bn__position">{config.hero.focusLabel}</div>
                      </div>
                    </div>
                    <a
                      href="#contact-section"
                      className="button button_smaller button_red cta-btn-contact"
                    >
                      <strong>{config.hero.ctaLabel}</strong>
                    </a>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          {/* =================================================================
              04. TECHFORBS IN NUMBERS (ALTERNATING GRAY BAND)
              ================================================================= */}
          <section className="section-gray">
            <div className="wrapper-gray tf-portal-section-rel">
              <PortalBgDecor mirror />
              <div className="spacer-120" />
              <div className="container-1116">
                <div className="tf-hire-center-head">
                  <div className="body-smaller text-uppercase section-label">TRACK RECORD</div>
                  <h2 className="tech-section-title" style={{ marginTop: "0.75rem" }}>
                    {config.numbers.heading}
                  </h2>
                </div>

                <div
                  className={`tf-hire-stats-grid${
                    isFiveCols ? " is-five" : " is-four"
                  }`}
                >
                  {config.numbers.stats.map((stat) => (
                    <StatMetricCard key={stat.label} stat={stat} />
                  ))}
                </div>
              </div>
              <div className="spacer-120" />
            </div>
          </section>

          {/* =================================================================
              05. THE TECHFORBS ADVANTAGE / WHY CHOOSE TECHFORBS
              ================================================================= */}
          <section className="tf-hire-section tf-portal-section-rel">
            <PortalBgDecor />
            <div className="spacer-120" />
            <div className="container-1116">
              <div className="tf-hire-why-header">
                <div className="body-smaller text-uppercase section-label">
                  {config.whyChoose.advantageKicker}
                </div>
                <h2 className="tech-section-title" style={{ marginTop: "0.9rem" }}>
                  {config.whyChoose.heading}
                </h2>
              </div>

              <div className="tf-hire-why-split">
                <div className="tf-hire-why-copy">
                  {config.whyChoose.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  <div className="tf-hire-why-btn-wrap">
                    <a href="#contact-section" className="tf-hero-outline-btn">
                      {config.whyChoose.ctaLabel}
                    </a>
                  </div>
                </div>

                <div className="tf-hire-pillars-grid">
                  <article className="benefits_item">
                    <div className="tf-hire-cap-num">01</div>
                    <h3 className="tf-portal-card-title">Core Web Vitals &amp; Speed</h3>
                    <p className="tf-inner-body">
                      Sub-second asset delivery, LCP/CLS tuning, and clean code structure for stronger search rankings.
                    </p>
                  </article>
                  <article className="benefits_item">
                    <div className="tf-hire-cap-num">02</div>
                    <h3 className="tf-portal-card-title">Technical SEO &amp; Crawlability</h3>
                    <p className="tf-inner-body">
                      Semantic markup, structured metadata, and schema readiness engineered into every release.
                    </p>
                  </article>
                  <article className="benefits_item">
                    <div className="tf-hire-cap-num">03</div>
                    <h3 className="tf-portal-card-title">Mobile-First Conversion</h3>
                    <p className="tf-inner-body">
                      Responsive layouts and frictionless user flows across desktop, tablet, and mobile devices.
                    </p>
                  </article>
                  <article className="benefits_item">
                    <div className="tf-hire-cap-num">04</div>
                    <h3 className="tf-portal-card-title">Future-Proof Architecture</h3>
                    <p className="tf-inner-body">
                      Maintainable, growth-ready foundations built without brittle bloat or plugin conflicts.
                    </p>
                  </article>
                </div>
              </div>
            </div>
            <div className="spacer-120" />
          </section>

          {/* =================================================================
              06. HIRING MODELS (ALTERNATING GRAY BAND)
              ================================================================= */}
          <section id="hiring-models" className="section-gray">
            <div className="wrapper-gray tf-portal-section-rel">
              <PortalBgDecor mirror />
              <div className="spacer-120" />
              <div className="container-1116">
                <div className="tf-hire-center-head">
                  <div className="body-smaller text-uppercase section-label">ENGAGEMENT MODELS</div>
                  <h2 className="tech-section-title" style={{ marginTop: "0.75rem" }}>
                    {config.hiringModels.heading}
                  </h2>
                  <p className="tf-portal-sub" style={{ margin: "0.9rem auto 0", maxWidth: "46ch" }}>
                    {config.hiringModels.subtitle}
                  </p>
                </div>

                <div className="tf-hire-models-grid">
                  {config.hiringModels.models.map((model, idx) => {
                    const meta = ENGAGEMENT_TIER_META[idx % ENGAGEMENT_TIER_META.length];
                    return (
                      <article
                        key={model.name}
                        className={`tf-hire-model-card${model.featured ? " is-featured" : ""}`}
                      >
                        <div className="tf-hire-model-top">
                          <span className="tf-hire-model-cadence">{meta.cadence}</span>
                          <span className="tf-hire-model-icon">
                            <TierIcon index={idx} />
                          </span>
                        </div>
                        <h3 className="tf-hire-model-title">{model.name}</h3>
                        <p className="tf-hire-model-desc">{model.description}</p>
                        <ul className="tf-hire-model-specs">
                          {meta.highlights.map((item) => (
                            <li key={item} className="tf-hire-model-spec-item">
                              <span className="tf-hire-model-spec-dot" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="tf-hire-model-action">
                          <a
                            href="#contact-section"
                            className={`tf-hire-model-btn${model.featured ? " is-primary" : ""}`}
                          >
                            <span>{model.ctaLabel}</span>
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Inline Mid CTA strip from live Hire page */}
                <div className="tf-hire-mid-cta">
                  <div className="tf-hire-mid-cta-copy">
                    <h3>{config.midCta.heading}</h3>
                    <p>{config.midCta.description}</p>
                  </div>
                  <a href="#contact-section" className="button button_smaller w-inline-block">
                    {config.midCta.ctaLabel}
                  </a>
                </div>
              </div>
              <div className="spacer-120" />
            </div>
          </section>

          {/* =================================================================
              07. WHAT CLIENTS SAY ABOUT TECHFORBS (TESTIMONIALS)
              ================================================================= */}
          <TestimonialsSection
            label="TESTIMONIALS"
            title="What Client Says About TechForbs?"
            excludeKeywords={
              config.slug === "hire-wordpress-developers" ||
              config.slug === "hire-woocommerce-developers"
                ? ["shopify"]
                : undefined
            }
          />

          {/* =================================================================
              08. CTA BANNER (MATCHING SITE-WIDE TRIANGLE DESIGN)
              ================================================================= */}
          <section className="tf-portal-cta-wrap">
            <div className="tech-main-inner-wider v2">
              <div className="w100">
                <CtaBanner
                  titlePrefix={config.bottomCta.prefix}
                  titleAccent={config.bottomCta.accent}
                  title={config.bottomCta.suffix}
                />
              </div>
            </div>
          </section>

          {/* =================================================================
              09. FREQUENTLY ASKED QUESTIONS (FAQ)
              ================================================================= */}
          <section id="faq" className="tf-hire-faq-section tf-portal-section-rel">
            <PortalBgDecor />
            <div className="container-1116">
              <div className="tf-hire-faq-inner">
                <div className="tf-hire-center-head" style={{ marginBottom: "2.75rem" }}>
                  <div className="body-smaller text-uppercase section-label">GOT QUESTIONS?</div>
                  <h2 className="tech-section-title" style={{ marginTop: "0.75rem" }}>
                    Frequently Asked Questions
                  </h2>
                </div>
                <HireFaqAccordion faqs={config.faqs} />
              </div>
            </div>
          </section>

          {/* =================================================================
              10. CONNECT WITH CERTIFIED EXPERTS + FOOTER
              ================================================================= */}
          <ContactSection
            label={config.contact.badge}
            title={config.contact.heading}
            subtitle={config.contact.subtitle}
            fieldIdPrefix={config.slug}
          />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
