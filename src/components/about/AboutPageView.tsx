import React from "react";
import "@/styles/inner-pages.css";
import Link from "next/link";
import Navbar from "../navigation/Navbar";
import BrandLogos from "../brand-logos/BrandLogos";
import TestimonialsSection from "../testimonials/TestimonialsSection";
import CtaBanner from "../cta/CtaBanner";
import ContactSection from "../contact/ContactSection";
import Footer from "../footer/Footer";
import SmoothScroll from "../smooth-scroll/SmoothScroll";
import HireFaqAccordion from "../hire/HireFaqAccordion";
import AboutClientInteractions from "./AboutClientInteractions";
import PortalBgDecor from "../services/PortalBgDecor";
import BreadcrumbSchema from "../seo/BreadcrumbSchema";
import { StatMetricCard } from "../hire/StatMetricHelpers";
import {
  ABOUT_HERO,
  ABOUT_PHILOSOPHY,
  ABOUT_TOP_REASONS,
  ABOUT_STATS,
  ABOUT_SERVICES,
  ABOUT_CULTURE,
  ABOUT_FAQS,
} from "@/data/aboutData";

/**
 * About Us Page combining real TechForbs content (`techforbs.com/about-us/`)
 * with CHE IT-inspired editorial philosophy, pillars, stats, services split,
 * leadership culture, brand proof, testimonials, FAQs, and contact sections.
 */
export default function AboutPageView() {
  return (
    <SmoothScroll>
      <div className="tf-about-page">
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: "About TechForbs", path: "/about" },
          ]}
        />
        <Navbar />
        <AboutClientInteractions />

        <main>
          {/* =================================================================
              01. CLASSIC WEB-DEVELOPMENT HERO (with TechForbs Blue/Cyan Palette & Copy)
              ================================================================= */}
          <section className="services-hero tf-about-classic-hero">
            <div className="tech-hero-gradient" />
            <div className="service-hero-inner">
              <img
                src="/images/services/web-development/web-dev-hero-blue.png"
                loading="eager"
                width={2000}
                height={1107}
                alt="TechForbs technology stack"
                title="TechForbs Technology Stack"
                className="service-hero-bg"
              />
              <img
                src="/images/services/web-development/hero-decor.svg"
                loading="lazy"
                width={884}
                height={879}
                alt="TechForbs engineering geometric accent"
                title="TechForbs Hero Accent"
                className="service-hero-inner-decor"
              />
              <div className="service-hero__content width-42">
                <div className="tf-about-classic-copy">
                  <div className="services-hero-title-wrap">
                    <h1 className="service-hero-title tf-about-classic-title">
                      we deliver{" "}
                      <span className="tf-hero-circled-word">
                        IT Solutions
                        <svg
                          className="tf-hero-circle-svg tf-about-hero-oval"
                          viewBox="0 0 453 89"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M316.771 87C405.472 79.7966 451 58.571 451 43.7797C451 20.7054 350.488 2 226.5 2C102.512 2 2.00001 20.7054 2.00001 43.7797C2.00001 66.8539 102.512 85.5593 226.5 85.5593C268.367 85.5593 324.621 81.9576 362.299 71.8729"
                            stroke="#00e5ff"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>{" "}
                      <br />
                      that launch fast &amp;{" "}
                      <br />
                      scale safely
                    </h1>
                  </div>
                  <div className="service-hero__content-text tf-about-classic-desc">
                    Customer-Centric → Affordable Pricing → Quality-Driven. {ABOUT_HERO.description}
                  </div>
                  <div className="button-wrap on-service-page tf-about-classic-btn">
                    <a href={ABOUT_HERO.ctaHref} className="button">
                      {ABOUT_HERO.ctaLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="tf-wp-portal-page tf-hire-page">

          {/* =================================================================
              02. TECHFORBS' PHILOSOPHY (CHE IT "WHO WE ARE" EDITORIAL BAND)
              ================================================================= */}
          <section id="about-philosophy" className="tf-about-philosophy">
            <div className="container-1116">
              <div className="tf-about-philosophy-grid">
                <div className="tf-about-philosophy-left">
                  <div className="body-smaller text-uppercase section-label">
                    {ABOUT_PHILOSOPHY.label}
                  </div>
                  <h2 className="tf-about-philosophy-title">
                    {ABOUT_PHILOSOPHY.headingPrefix}{" "}
                    <span className="tf-hero-circled-word">
                      {ABOUT_PHILOSOPHY.headingCircled}
                      <svg
                        className="tf-hero-circle-svg"
                        viewBox="0 0 453 89"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M316.771 87C405.472 79.7966 451 58.571 451 43.7797C451 20.7054 350.488 2 226.5 2C102.512 2 2.00001 20.7054 2.00001 43.7797C2.00001 66.8539 102.512 85.5593 226.5 85.5593C268.367 85.5593 324.621 81.9576 362.299 71.8729"
                          stroke="#00d2ff"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>{" "}
                    {ABOUT_PHILOSOPHY.headingSuffix}
                  </h2>
                </div>

                <div className="tf-about-philosophy-right">
                  <p className="tf-about-philosophy-body">{ABOUT_PHILOSOPHY.body}</p>
                </div>
              </div>
            </div>
          </section>

          {/* =================================================================
              03. TOP REASONS — WHY CHOOSE TECHFORBS (3-COLUMN CARDS IN GRAY BAND)
              ================================================================= */}
          <section className="section-gray">
            <div className="wrapper-gray tf-portal-section-rel">
              <PortalBgDecor mirror />
              <div className="spacer-120" />
              <div className="container-1116">
                <div className="tf-hire-center-head">
                  <div className="body-smaller text-uppercase section-label">
                    {ABOUT_TOP_REASONS.label}
                  </div>
                  <h2 className="tech-section-title" style={{ marginTop: "0.75rem" }}>
                    {ABOUT_TOP_REASONS.heading}
                  </h2>
                </div>

                <div className="tf-about-reasons-grid">
                  {ABOUT_TOP_REASONS.items.map((reason) => (
                    <article key={reason.num} className="benefits_item tf-about-reason-card">
                      <div className="tf-about-reason-badge">
                        <span className="tf-about-reason-num">{reason.num}</span>
                      </div>
                      <h3 className="tf-portal-card-title">{reason.title}</h3>
                      <p className="tf-inner-body">{reason.description}</p>
                    </article>
                  ))}
                </div>

                {/* TechForbs Experience & Numbers Strip */}
                <div className="tf-hire-stats-grid is-four" style={{ marginTop: "2.25rem" }}>
                  {ABOUT_STATS.map((stat) => (
                    <StatMetricCard key={stat.label} stat={stat} />
                  ))}
                </div>
              </div>
              <div className="spacer-120" />
            </div>
          </section>

          {/* =================================================================
              04. OUR SERVICES — CHE IT SPLIT SECTION + INTERACTIVE LINKS
              ================================================================= */}
          <section className="tf-hire-section tf-portal-section-rel tf-hire-sticky-safe">
            <PortalBgDecor />
            <div className="container-1116">
              <div className="tf-about-services-split">
                <div className="tf-about-services-left">
                  <div className="body-smaller text-uppercase section-label">
                    {ABOUT_SERVICES.label}
                  </div>
                  <h2 className="tech-section-title" style={{ marginTop: "0.85rem" }}>
                    {ABOUT_SERVICES.heading}
                  </h2>
                  <p className="tf-about-services-copy">{ABOUT_SERVICES.description}</p>
                  <div style={{ marginTop: "1.75rem" }}>
                    <a href="#contact-section" className="tf-hire-outline-btn">
                      Start a conversation
                    </a>
                  </div>
                </div>

                <div className="tf-about-services-right">
                  {ABOUT_SERVICES.items.map((srv) => (
                    <Link key={srv.title} href={srv.href} className="tf-about-service-card">
                      <div className="tf-about-service-top">
                        <span className="tf-hire-cap-num">{srv.num}</span>
                        <span className="tf-about-service-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </div>
                      <h3 className="tf-portal-card-title">{srv.title}</h3>
                      <p className="tf-inner-body">{srv.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =================================================================
              05. LEADERSHIP & TEAM CULTURE (CHE IT TEAM/VALUES INSPIRED)
              ================================================================= */}
          <section className="section-gray">
            <div className="wrapper-gray tf-portal-section-rel">
              <PortalBgDecor mirror />
              <div className="spacer-120" />
              <div className="container-1116">
                <div className="tf-about-culture-split">
                  <div className="tf-about-culture-left">
                    <div className="body-smaller text-uppercase section-label">
                      {ABOUT_CULTURE.label}
                    </div>
                    <h2 className="tech-section-title" style={{ marginTop: "0.85rem" }}>
                      {ABOUT_CULTURE.heading}
                    </h2>
                    <p className="tf-about-services-copy">{ABOUT_CULTURE.narrative}</p>

                    <div className="tf-about-stack-pills">
                      {ABOUT_CULTURE.capabilities.map((cap) => (
                        <span key={cap} className="tf-about-stack-pill">
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="tf-about-culture-right">
                    <div className="tf-about-director-card">
                      <div className="tf-about-director-media">
                        <img
                          src="/images/technologies/sunil-panchani-director.webp"
                          loading="lazy"
                          width={120}
                          height={120}
                          alt="Sunil Panchani, Founder & Director of TechForbs"
                          title="Sunil Panchani, Founder & Director of TechForbs"
                        />
                      </div>
                      <div className="tf-about-director-info">
                        <div className="tf-about-director-role">Founder &amp; Director</div>
                        <h3 className="tf-about-director-name">Sunil Panchani</h3>
                        <p className="tf-inner-body">
                          Leading TechForbs with over 14 years of hands-on eCommerce, web engineering,
                          and client-first digital transformation experience.
                        </p>
                      </div>
                    </div>

                    <div className="tf-about-values-grid">
                      {ABOUT_CULTURE.values.map((val) => (
                        <div key={val} className="tf-about-value-pill">
                          <span className="tf-hire-check" aria-hidden="true">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          </span>
                          <span>{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="spacer-120" />
            </div>
          </section>

          {/* =================================================================
              06. TRUSTED BY HUNDREDS OF BUSINESSES
              ================================================================= */}
          <section className="tf-hire-clients-band">
            <div className="container-1116">
              <div className="tf-hire-clients-head">
                <div className="body-smaller text-uppercase section-label">TRUSTED BY OVER 100 COMPANIES</div>
                <h2 className="tech-section-title" style={{ marginTop: "0.75rem" }}>
                  Trusted by hundreds of Businesses
                </h2>
              </div>
            </div>
            <BrandLogos className="tf-hire-brand-grid" />
          </section>

          {/* =================================================================
              07. CLIENT TESTIMONIALS
              ================================================================= */}
          <TestimonialsSection
            label="TESTIMONIALS"
            title="What Client Says About TechForbs?"
          />

          {/* =================================================================
              08. CTA BANNER
              ================================================================= */}
          <section className="tf-portal-cta-wrap">
            <div className="tech-main-inner-wider v2">
              <div className="w100">
                <CtaBanner
                  titlePrefix="Empowering businesses with"
                  titleAccent="exceptional"
                  title="IT solutions?"
                />
              </div>
            </div>
          </section>

          {/* =================================================================
              09. ABOUT US FAQS (9 VERBATIM Q&AS FROM TECHFORBS.COM)
              ================================================================= */}
          <section id="faq" className="tf-hire-faq-section tf-portal-section-rel">
            <PortalBgDecor />
            <div className="container-1116">
              <div className="tf-hire-faq-inner">
                <div className="tf-hire-center-head" style={{ marginBottom: "2.75rem" }}>
                  <div className="body-smaller text-uppercase section-label">FAQS</div>
                  <h2 className="tech-section-title" style={{ marginTop: "0.75rem" }}>
                    Empowering Businesses with Exceptional IT Solutions
                  </h2>
                </div>
                <HireFaqAccordion faqs={ABOUT_FAQS} />
              </div>
            </div>
          </section>

          {/* =================================================================
              10. LET'S CONNECT (CONTACT SECTION + FOOTER)
              ================================================================= */}
          <ContactSection
            label="CONTACT US"
            title="Let's connect"
            subtitle="Receive a free consultation from our team of experts"
            fieldIdPrefix="about-contact"
          />
          </div>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
