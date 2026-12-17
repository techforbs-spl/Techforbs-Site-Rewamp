import React, { Suspense } from "react";
import "@/styles/inner-pages.css";
import type { TechnologyPageConfig } from "@/data/technologiesData";
import {
  PORTFOLIO_DATA,
  SHOPIFY_PORTFOLIO_DATA,
  WOOCOMMERCE_PORTFOLIO_DATA,
  WORDPRESS_PORTFOLIO_DATA,
  type PortfolioItem,
} from "@/data/siteData";
import Navbar from "../navigation/Navbar";
import PortfolioCases from "../portfolio/PortfolioCases";
import TechEcosystem from "./TechEcosystem";
import TestimonialsSection from "../testimonials/TestimonialsSection";
import BrandLogos from "../brand-logos/BrandLogos";
import CtaBanner from "../cta/CtaBanner";
import FaqSection from "../faq/FaqSection";
import ContactSection from "../contact/ContactSection";
import Footer from "../footer/Footer";
import SmoothScroll from "../smooth-scroll/SmoothScroll";
import BreadcrumbSchema from "../seo/BreadcrumbSchema";

function BlueCheckBadgeIcon() {
  return (
    <div className="tech-service-item-icon tf-tech-check-icon" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="none">
        <circle cx="15" cy="15" r="13.5" fill="rgba(0, 119, 255, 0.14)" stroke="#00e5ff" strokeWidth="1.6" />
        <path
          d="M10.2 15.3L13.4 18.5L20 11.8"
          stroke="#00e5ff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function BlueBlockGridIcon({ variant = 0 }: { variant?: number }) {
  const accent = "#00e5ff";
  const secondary = "#0077ff";
  return (
    <div className="tech-service-item-icon tf-tech-block-icon" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect
          width="7.46667"
          height={variant % 2 === 0 ? "17.7333" : "7.46667"}
          rx="1.46296"
          fill={accent}
        />
        <rect
          x="10.2656"
          width="7.46667"
          height={variant % 2 === 1 ? "17.7333" : "7.46667"}
          rx="1.46296"
          fill={variant % 2 === 1 ? secondary : accent}
        />
        <rect
          x="10.2656"
          y="10.2656"
          width="7.46667"
          height="7.46667"
          rx="3.73333"
          fill="white"
          fillOpacity="0.3"
        />
        <rect
          y="20.5312"
          width="7.46667"
          height="7.46667"
          rx="3.73333"
          fill="white"
          fillOpacity="0.3"
        />
        <rect
          x="20.5352"
          y="10.2667"
          width="7.46667"
          height="17.7333"
          rx="1.46296"
          fill={secondary}
        />
        <rect
          x="20.5352"
          y="0"
          width="7.46667"
          height="7.46667"
          rx="3.73333"
          fill="white"
          fillOpacity="0.3"
        />
        <rect
          x="10.2656"
          y="20.5312"
          width="7.46667"
          height="7.46667"
          rx="1.46296"
          fill={accent}
        />
      </svg>
    </div>
  );
}

function renderAccentWords(text: string, colorWordsIndex?: string) {
  const words = text.split(" ");
  const indices = new Set(
    (colorWordsIndex || "3,5")
      .split(",")
      .map((s) => Number.parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n))
  );

  return words.map((word, idx) => (
    <React.Fragment key={`${word}-${idx}`}>
      {idx > 0 ? " " : null}
      {indices.has(idx) ? <span style={{ color: "#00e5ff" }}>{word}</span> : word}
    </React.Fragment>
  ));
}

function renderCircledHeroTitle(lines: [string, string], circleIndex: number) {
  const allWords = `${lines[0]} ${lines[1]}`.split(" ");
  const firstLineCount = lines[0].split(" ").length;
  const targetIdx = Math.min(Math.max(0, circleIndex), allWords.length - 1);

  const renderWord = (word: string, globalIdx: number) => {
    if (globalIdx !== targetIdx) return word;
    return (
      <span className="tf-hero-circled-word tf-tech-circled-word">
        {word}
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
            stroke="#00e5ff"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  };

  return (
    <>
      {lines[0].split(" ").map((w, i) => (
        <React.Fragment key={`l1-${i}`}>
          {i > 0 ? " " : null}
          {renderWord(w, i)}
        </React.Fragment>
      ))}
      {" "}
      <br />
      {lines[1].split(" ").map((w, i) => (
        <React.Fragment key={`l2-${i}`}>
          {i > 0 ? " " : null}
          {renderWord(w, firstLineCount + i)}
        </React.Fragment>
      ))}
    </>
  );
}

export interface TechnologyPageViewProps {
  config: TechnologyPageConfig;
  portfolioItems?: PortfolioItem[];
}

/**
 * Unified, high-performance TechForbs Blue-themed template for all 8
 * `/technologies/*` pages featuring:
 *  - Instant-LCP Blue gradient Hero (`theme-color: #00beff` aligned)
 *  - Two-column sticky layout ending BEFORE Testimonials:
 *      1. Services list with Blue checkmark icons
 *      2. Winning With Us 2-Grid Portfolio Carousel (`PortfolioCases`)
 *      3. Modular 2x2 Benefits grid with Blue geometric block icons
 *      4. Ecosystem / Tech Stack 3-box roaming marquee (`TechEcosystem`)
 *      + Sticky Sunil Panchani Founder & Director card on right aside
 *  - Full-width interactive Testimonials conveyor (`TestimonialsSection`)
 *  - Full-width Brand Logos & CTA Banner
 *  - Centered FAQ section (`FaqSection`)
 *  - Global Contact Section & Footer
 */
export default function TechnologyPageView({
  config,
  portfolioItems,
}: TechnologyPageViewProps) {
  const isWordPressOrWoo =
    config.slug === "wordpress-development-agency" || config.slug === "woocommerce";
  const resolvedPortfolioItems =
    portfolioItems ??
    (config.slug === "woocommerce"
      ? WOOCOMMERCE_PORTFOLIO_DATA
      : config.slug === "wordpress-development-agency"
      ? WORDPRESS_PORTFOLIO_DATA
      : config.slug === "shopify"
      ? SHOPIFY_PORTFOLIO_DATA
      : PORTFOLIO_DATA);
  const pageBreadcrumbLabel =
    config.meta.title.split("|")[0]?.replace(/\s*-\s*TechForbs$/i, "").trim() ||
    config.ctaBanner.titleAccent;
  return (
    <SmoothScroll>
      <div className="tf-tech-page relative min-h-screen bg-[#101010] text-white selection:bg-[#00e5ff] selection:text-black">
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: pageBreadcrumbLabel, path: `/technologies/${config.slug}` },
          ]}
        />
        <Navbar />

        <main className="relative z-10 flex flex-col">
          {/* 01. HERO BANNER (BLUE THEME + INSTANT LCP) */}
          <section className="tech-hero is-technology-page tf-tech-hero">
            <div className="tech-hero-gradient" aria-hidden="true" />
            <div className="tech-hero-inner v2">
              <img
                width={1424}
                height={734}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                alt={`${config.ctaBanner.titleAccent} development services showcase`}
                title={`${config.ctaBanner.titleAccent} Development Services Showcase`}
                src={config.hero.bg}
                className="tech-hero-bg"
              />
              <div className="tech-hero-content">
                <div className="tech-hero-title__wrap">
                  <h1 className="tech-hero-title tech-hero-title_small-mobile">
                    {renderCircledHeroTitle(config.hero.lines, config.hero.circleIndex)}
                  </h1>
                </div>
                <div>
                  <div className="tech-hero-text">{config.hero.description}</div>
                  <div className="button-wrap is-left">
                    <a href="#contact-section" className="button button_smaller">
                      {config.hero.ctaLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 02. STICKY 2-COLUMN CONTENT + SUNIL PANCHANI ASIDE */}
          <div className="tech-main padding-top-112 pb-0">
            <div className="tech-main-inner z-index-3 is-sticky-wr tf-tech-sticky-split">
              <div className="tech-content tab-mw-100">
                {/* Services to deliver maximum impact */}
                <section id="services" className="tech-services">
                  <h2 className="tech-section-title mb-60">
                    <span style={{ color: "#00e5ff" }}>Services</span> to deliver maximum impact
                  </h2>
                  <ul role="list" className="tech-service-list">
                    {config.services.items.map((item) => (
                      <li key={item.title} className="tech-service-item">
                        <BlueCheckBadgeIcon />
                        <div className="tech-service-item-caption">
                          <h3 className="tech-service-item-title">{item.title}</h3>
                          <p className="text-body">{item.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <img
                    src="/images/technologies/65c10507e4c82427ebacb631_content-line-1.svg"
                    loading="lazy"
                    decoding="async"
                    width={976}
                    height={320}
                    alt={`${config.slug} service delivery workflow line`}
                    title={`${config.slug} Service Workflow Accent`}
                    className="tech-services-decor in-new-page"
                  />
                </section>

                {/* Winning with us: 2-Grid Portfolio Carousel from Home */}
                <Suspense>
                  <PortfolioCases
                    id="why-we"
                    items={resolvedPortfolioItems}
                    title="Winning with us: our clients' success"
                    portfolioHref="/portfolio"
                    viewAllLabel="View all"
                  />
                </Suspense>

                {/* We build for conversion / performance — Blue Theme 2x2 Grid */}
                <section id="conversion-grid" className="tech-benefits tf-tech-benefits-band">
                  <h2 className="tech-section-title mb-60">
                    {renderAccentWords(config.benefits.title, config.benefits.colorWordsIndex)}
                  </h2>
                  <ul role="list" className="tech-service-list is-2-grid">
                    {config.benefits.items.map((item, idx) => (
                      <li key={item.title} className="tech-service-item">
                        <BlueBlockGridIcon variant={idx} />
                        <div className="tech-service-item-caption">
                          <h3 className="tech-service-item-title">{item.title}</h3>
                          <p className="text-body">{item.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="tech-benefits-buttons">
                    <a href="#contact-section" className="button button_smaller">
                      {config.benefits.ctaLabel}
                    </a>
                  </div>
                </section>

                {/* Ecosystem Tech Stack — 3-box roaming marquee grid */}
                <TechEcosystem
                  id="ecosystem"
                  title={config.ecosystem.title}
                  colorWordsIndex="1"
                  items={config.ecosystem.items}
                />
              </div>

              {/* Sticky Right Aside: Sunil Panchani (stops cleanly above Testimonials) */}
              <aside className="tech-aside mobile-fixed is-sticky">
                <div className="cta-bn__ceo">
                  <div className="hide-mob-landscape">
                    <div className="cta-bn__img">
                      <img
                        src="/images/technologies/sunil-panchani-director.webp"
                        loading="lazy"
                        decoding="async"
                        width={120}
                        height={120}
                        alt="Sunil Panchani, Founder & Director of TechForbs"
                        title="Sunil Panchani, Founder & Director of TechForbs"
                        className="img_cover"
                      />
                    </div>
                    <div className="cta-bn__content">
                      <div className="cta-bn__name">Sunil Panchani</div>
                      <div className="cta-bn__position">Founder &amp; Director</div>
                    </div>
                  </div>
                  <a href="#contact-section" className="button button_smaller button_red cta-btn-contact">
                    <strong>Contact</strong>
                  </a>
                </div>
              </aside>
            </div>

            {/* 03. FULL-WIDTH TESTIMONIALS BAND (NO SIDEBAR) */}
            <Suspense>
              <div className="w-full relative z-10 overflow-hidden tf-tech-testimonials-wrap">
                <TestimonialsSection
                  className="is-services-page full-width-testimonials"
                  title="What our clients say… for real"
                  label="TESTIMONIALS"
                  excludeKeywords={isWordPressOrWoo ? ["shopify"] : undefined}
                />
              </div>
            </Suspense>

            {/* 04. BRAND LOGOS + CTA BANNER */}
            <Suspense>
              <BrandLogos />
            </Suspense>

            <div className="tech-main-inner-wider v2">
              <div className="w100">
                <CtaBanner
                  titlePrefix={config.ctaBanner.titlePrefix}
                  titleAccent={config.ctaBanner.titleAccent}
                  title={config.ctaBanner.title}
                  ctaLabel={config.ctaBanner.ctaLabel}
                />
              </div>
            </div>

            {/* 05. CENTERED FAQ SECTION */}
            <Suspense>
              <FaqSection
                id="faq"
                title="Frequently asked questions (FAQ)"
                items={config.faqs}
              />
            </Suspense>
          </div>

          {/* 06. CONTACT + FOOTER */}
          <Suspense>
            <ContactSection />
          </Suspense>
        </main>

        <Suspense>
          <Footer />
        </Suspense>
      </div>
    </SmoothScroll>
  );
}
