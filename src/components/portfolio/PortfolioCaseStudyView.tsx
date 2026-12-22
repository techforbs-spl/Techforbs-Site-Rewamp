"use client";

import React, { useEffect, useRef } from "react";
import "@/styles/inner-pages.css";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioShowcaseItem } from "@/data/siteData";
import type { PortfolioCaseStudy } from "@/data/portfolioCaseStudies";
import { handleImageFallback } from "@/lib/imageFallback";
import Navbar from "@/components/navigation/Navbar";
import PortfolioCard from "@/components/portfolio/PortfolioCard";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import CircuitMarqueeSvg from "@/components/ui/CircuitMarqueeSvg";

function SiteLinePattern({ side }: { side: "left" | "right" }) {
  return <CircuitMarqueeSvg variant={side === "right" ? "customers" : "testimonials"} />;
}

export interface PortfolioCaseStudyViewProps {
  study: PortfolioCaseStudy;
  moreCases: PortfolioShowcaseItem[];
}

/**
 * Full Case Study Page Template (`/portfolio/[slug]`) matching the Che IT reference
 * case study layout (Hero -> About Project -> Challenge -> Feedback Quote ->
 * Research & Insights -> Implementation -> Outcome KPIs -> Last Words -> More Cases
 * -> ContactSection -> Footer) styled in TechForbs Obsidian + Blue/Cyan tokens.
 */
export default function PortfolioCaseStudyView({
  study,
  moreCases,
}: PortfolioCaseStudyViewProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Hero entrance is handled immediately on frame 0 via CSS; animate narrative sections on scroll.
      const sections = rootRef.current?.querySelectorAll(
        "main > section:not(.case-template-hero) .case-container"
      );
      sections?.forEach((sectionEl) => {
        const children = sectionEl.querySelectorAll(
          ":scope > .case-template-hero-label, :scope > .case-content"
        );
        if (!children.length) return;
        gsap.fromTo(
          children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // KPI numbers & More Cases staggered reveal
      const moreCards = rootRef.current?.querySelectorAll(".tf-more-cases-grid__cell");
      if (moreCards && moreCards.length) {
        gsap.fromTo(
          moreCards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".tf-more-cases-grid",
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, rootRef);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [study.id]);

  return (
    <SmoothScroll>
      <div ref={rootRef} className="tf-case-study-page">
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
            { name: study.brand, path: `/portfolio/${study.id}` },
          ]}
        />
        <Navbar />

        <main>
          {/* 01. HERO */}
          <section className="case-template-hero">
            <div className="case-template-inner is-hero">
              <div className="case-hero-inner-decor tf-case-hero-decor" aria-hidden="true">
                <SiteLinePattern side="right" />
              </div>

              <div className="case-template-hero-label">Case study</div>

              <div className="case-content case-content_narrow">
                <h1 className="case-template-hero-title">{study.headline}</h1>
              </div>

              <div className="case-template-hero-thumb-wrapper">
                <img
                  src={study.heroImage}
                  alt={`${study.brand} project hero showcase`}
                  title={`${study.brand} project hero showcase`}
                  width={1440}
                  height={860}
                  loading="eager"
                  onError={(e) =>
                    handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                  }
                  className="tf-case-hero-img"
                />
              </div>
            </div>
          </section>

          {/* 02. ABOUT PROJECT */}
          <section className="section--about-project">
            <div className="section__pattern project-pattern tf-case-pattern w-embed" aria-hidden="true">
              <SiteLinePattern side="left" />
            </div>
            <div className="case-container">
              <div className="case-template-hero-label">About project</div>
              <div className="case-content case-content_narrow">
                <h2 className="title_48 tf-case-about-title">{study.aboutHeading}</h2>
                <div className="tf-case-about-actions">
                  {study.websiteUrl ? (
                    <a
                      href={study.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button button_with-icon w-inline-block"
                    >
                      <span>Visit website</span>
                      <span className="button-icon w-embed" aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </a>
                  ) : (
                    <a href="#contact-section" className="button button_with-icon w-inline-block">
                      <span>Discuss similar project</span>
                      <span className="button-icon w-embed" aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </a>
                  )}
                  <Link href="/portfolio" className="tf-case-back-link">
                    ← All projects
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 03. CHALLENGE */}
          <section className="section--challenge">
            <div className="case-container">
              <div className="case-template-hero-label">Challenge</div>
              <div className="case-content case-content_narrow">
                <div className="case-content-text w-richtext">
                  <h2>{study.challengeHeading}</h2>
                  {study.challengeParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="case-template-tags-list is-horizontal">
                  <div className="case-template-tags-block">
                    <div className="case-template-tags-label">Country</div>
                    <div className="case-template-tags is-vertical">
                      <span className="tf-case-meta-val">{study.country}</span>
                    </div>
                  </div>
                  <div className="case-template-tags-block">
                    <div className="case-template-tags-label">Industry</div>
                    <div className="case-template-tags is-vertical">
                      <span className="tf-case-meta-val">{study.industry}</span>
                    </div>
                  </div>
                  <div className="case-template-tags-block">
                    <div className="case-template-tags-label">Services</div>
                    <div className="case-template-tags is-vertical">
                      {study.services.map((srv) => (
                        <span key={srv} className="tf-case-meta-val">
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="case-content case-content_normal">
                <div className="case-img">
                  <img
                    src={study.challengeImage}
                    alt={`${study.brand} architecture overview`}
                    title={`${study.brand} architecture overview`}
                    width={1440}
                    height={860}
                    loading="lazy"
                    onError={(e) =>
                      handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                    }
                    className="img_cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 04. FEEDBACK / QUOTE */}
          <section className="section--feedback">
            <div className="case-container">
              <div className="case-template-hero-label">Feedback</div>
              <div className="case-content case-content_narrow margin-bottom-0">
                <div className="case-insights">
                  <div className="case-insights-icon tf-case-quotes-icon" aria-hidden="true">
                    <svg viewBox="0 0 220 180" fill="none">
                      <path
                        d="M22 158V84C22 44 46 22 90 16V48C66 54 58 68 58 88H92V158H22ZM126 158V84C126 44 150 22 194 16V48C170 54 162 68 162 88H196V158H126Z"
                        stroke="#00e5ff"
                        strokeWidth="2.5"
                      />
                    </svg>
                  </div>
                  <div className="case-insights-content">
                    <div className="feedback_r-text w-richtext">
                      <h2>{study.quoteText}</h2>
                    </div>
                    <div className="case-insights-author">
                      <div className="case-insights-author-img">
                        <img
                          src={study.quoteAuthorAvatar}
                          alt={study.quoteAuthorName}
                          title={study.quoteAuthorName}
                          width={320}
                          height={320}
                          loading="lazy"
                          onError={(e) =>
                            handleImageFallback(
                              e,
                              "/images/technologies/sunil-panchani-director.webp"
                            )
                          }
                          className="img_cover tf-case-author-avatar"
                        />
                      </div>
                      <div className="case-insights-author-text">
                        <div className="case-insights-author-name">{study.quoteAuthorName}</div>
                        <div className="case-insights-author-role">{study.quoteAuthorRole}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 05. RESEARCH & INSIGHTS */}
          <section className="section--insights">
            <div className="case-container">
              <div className="case-template-hero-label">Research &amp; Insights</div>
              <div className="case-content case-content_narrow">
                <div className="case-content-text w-richtext">
                  <h2>{study.insightsHeading}</h2>
                  {study.insightsParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="case-template-tags-list">
                  <div className="case-template-tags-block">
                    <div className="case-template-tags-label">Solutions</div>
                    <div className="case-template-tags">
                      {study.solutions.map((sol) => (
                        <span key={sol} className="cms-tag">
                          {sol}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="case-template-tags-block">
                    <div className="case-template-tags-label">Tech Stack</div>
                    <div className="case-template-tags">
                      {study.techStack.map((tech) => (
                        <span key={tech} className="cms-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 06. IMPLEMENTATION */}
          <section className="section--implementation">
            <div className="section__pattern implementation-pattern tf-case-pattern w-embed" aria-hidden="true">
              <SiteLinePattern side="right" />
            </div>
            <div className="case-container">
              <div className="case-template-hero-label">Implementation</div>
              <div className="case-content case-content_narrow">
                <div className="case-content-text w-richtext">
                  <h2>{study.implementationHeading}</h2>
                  {study.implementationParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="case-content case-content_normal">
                <div className="case-img">
                  <img
                    src={study.implementationImage}
                    alt={`${study.brand} implementation showcase`}
                    title={`${study.brand} implementation showcase`}
                    width={1440}
                    height={860}
                    loading="lazy"
                    onError={(e) =>
                      handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                    }
                    className="img_cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 07. OUTCOME & METRICS */}
          <section className="section--insights">
            <div className="case-container">
              <div className="case-template-hero-label">Outcome</div>
              <div className="case-content case-content_narrow">
                <div className="case-content-text w-richtext">
                  <h2>{study.outcomeHeading}</h2>
                  {study.outcomeParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="case-template-keys-block">
                  <div className="case-template-keys-row last-row">
                    {study.metrics.map((metric) => (
                      <div key={metric.label} className="case-template-key">
                        <div className="case-template-key-number">{metric.value}</div>
                        <div className="case-template-key-label">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 08. LAST WORDS & SHOWCASE GALLERY */}
          <section className="section--works">
            <div className="section__pattern works-pattern tf-case-pattern w-embed" aria-hidden="true">
              <SiteLinePattern side="left" />
            </div>
            <div className="case-container">
              <div className="case-template-hero-label">Last words</div>
              <div className="case-content case-content_narrow">
                <div className="case-content-text">
                  <div className="r-text_grid-list w-richtext">
                    <h2>{study.lastWordsHeading}</h2>
                    <p>{study.lastWordsIntro}</p>
                    <ul role="list">
                      {study.lastWordsChecklist.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {study.lastWordsClosing.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="case-content case-content_normal">
                <div className="works-list">
                  {study.galleryImages.map((imgSrc, idx) => (
                    <div key={`${imgSrc}-${idx}`} className="works-item height-auto">
                      <div className="works-img tf-works-frame" style={{ backgroundColor: study.bgColor }}>
                        <img
                          src={imgSrc}
                          alt={`${study.brand} visual ${idx + 1}`}
                          title={`${study.brand} visual ${idx + 1}`}
                          width={1440}
                          height={860}
                          loading="lazy"
                          onError={(e) =>
                            handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                          }
                          className="img_cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 09. MORE CASES (Reusing PortfolioCard component) */}
          <section className="section--portfolio v3">
            <div className="case-container">
              <div className="case-template-hero-label">Portfolio</div>
              <div className="case-content case-content_narrow">
                <h2 className="title_48 tf-case-about-title tf-case-more-title">more cases</h2>
              </div>

              <div className="case-content case-content_normal">
                <div className="tf-more-cases-grid">
                  {moreCases.map((rel) => (
                    <div key={rel.id} className="tf-more-cases-grid__cell">
                      <PortfolioCard item={rel} href={`/portfolio/${rel.id}`} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 10. Existing Shared ContactSection Component */}
          <ContactSection />
        </main>

        {/* 11. Existing Shared Footer Component */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
