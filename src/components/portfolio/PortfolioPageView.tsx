"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "@/styles/inner-pages.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PORTFOLIO_SHOWCASE_DATA,
  type PortfolioShowcaseItem,
} from "@/data/siteData";
import { cx } from "@/components/types";
import { handleImageFallback } from "@/lib/imageFallback";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import Navbar from "@/components/navigation/Navbar";
import PortfolioCard from "@/components/portfolio/PortfolioCard";
import BrandLogos from "@/components/brand-logos/BrandLogos";
import CtaBanner from "@/components/cta/CtaBanner";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export interface PortfolioPageViewProps {
  items?: PortfolioShowcaseItem[];
}

/**
 * Portfolio showcase index matching the Che IT Group portfolio reference layout
 * adapted to TechForbs Obsidian + Blue/Cyan tokens, wired to `/portfolio/[slug]`
 * case study pages and reusing BrandLogos, PortfolioCard, CtaBanner & ContactSection.
 */
export default function PortfolioPageView({
  items: initialItems = PORTFOLIO_SHOWCASE_DATA,
}: PortfolioPageViewProps = {}) {
  const { publishedPortfolioItems } = useSiteCms();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const circlePathRef = useRef<SVGPathElement | null>(null);
  const starsParallaxRef = useRef<SVGSVGElement | null>(null);
  const leftWindowRef = useRef<HTMLDivElement | null>(null);
  const centerWindowRef = useRef<HTMLDivElement | null>(null);
  const rightWindowRef = useRef<HTMLDivElement | null>(null);

  const [remoteItemsOverride, setRemoteItemsOverride] = useState<PortfolioShowcaseItem[] | null>(
    null
  );
  const items = useMemo(() => {
    if (remoteItemsOverride) {
      return remoteItemsOverride.filter((item) => item.visible !== false);
    }
    if (publishedPortfolioItems && publishedPortfolioItems.length > 0) {
      return publishedPortfolioItems;
    }
    return initialItems.filter((item) => item.visible !== false);
  }, [initialItems, publishedPortfolioItems, remoteItemsOverride]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const casesSectionRef = useRef<HTMLElement | null>(null);

  const ITEMS_PER_PAGE = 6; // 6 cards on page 1 (3 per row x 2 rows), remainder on next page(s)

  const industries = useMemo(
    () => Array.from(new Set(items.map((i) => i.industry))).sort(),
    [items]
  );

  const capabilities = useMemo(
    () =>
      Array.from(new Set(items.flatMap((i) => i.tags))).slice(0, 18),
    [items]
  );

  const selectedCount = selectedIndustries.length + selectedTags.length;

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const industryOk =
        selectedIndustries.length === 0 ||
        selectedIndustries.includes(item.industry);
      const tagsOk =
        selectedTags.length === 0 ||
        selectedTags.some((tag) => item.tags.includes(tag));
      return industryOk && tagsOk;
    });
  }, [items, selectedIndustries, selectedTags]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredItems, safePage]);

  const heroWindows = useMemo(() => {
    const left = "/images/portfolio/details/01-allmax/shot-1-hero.jpg";
    const center = "/images/portfolio/techforbs-home-hero.jpg";
    const right = "/images/portfolio/details/03-kilongwan/ui-lookbook.jpg";
    return { left, center, right };
  }, []);

  const hasMountedRef = useRef(false);

  useEffect(() => {
    const remotePortfolioUrl = (process.env.NEXT_PUBLIC_PORTFOLIO_API_URL ?? "").trim();
    if (!remotePortfolioUrl) return;

    let cancelled = false;
    fetch(remotePortfolioUrl, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; items?: PortfolioShowcaseItem[] } | null) => {
        if (!cancelled && data?.ok && Array.isArray(data.items) && data.items.length > 0) {
          setRemoteItemsOverride(data.items);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const path = circlePathRef.current;
      if (path) {
        const length = path.getTotalLength ? path.getTotalLength() : 800;
        if (prefersReducedMotion) {
          gsap.set(path, { strokeDashoffset: 0 });
        } else {
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.15,
            delay: 0.2,
            ease: "power2.out",
          });
        }
      }

      if (!prefersReducedMotion) {
        // Hero entrance is handled immediately on frame 0 via CSS; keep scroll-triggered reveals below fold.
        // Scroll-triggered reveals for filter bar, cards & lower bands
        const revealBlocks = [
          ".portfolio-filter-wrap",
          ".tf-pf-partners-band .tf-pf-partners-head",
          ".tf-pf-cta-band .cta-banner",
        ];
        revealBlocks.forEach((selector) => {
          const el = rootRef.current?.querySelector(selector);
          if (!el) return;
          gsap.fromTo(
            el,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
              },
            }
          );
        });

        const initialCards = rootRef.current?.querySelectorAll(".tf-cases-grid__cell");
        if (initialCards && initialCards.length) {
          gsap.fromTo(
            initialCards,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ".cases-grid.on-portfolio",
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      }

      if (!prefersReducedMotion && heroSectionRef.current) {
        const mm = gsap.matchMedia();
        mm.add("(min-width: 992px)", () => {
          const scrollCfg = {
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          };

          if (leftWindowRef.current) {
            gsap.fromTo(
              leftWindowRef.current,
              { y: "0rem" },
              { y: "1.5rem", ease: "none", scrollTrigger: { ...scrollCfg } }
            );
          }
          if (centerWindowRef.current) {
            gsap.fromTo(
              centerWindowRef.current,
              { y: "0rem" },
              { y: "-2.5rem", ease: "none", scrollTrigger: { ...scrollCfg } }
            );
          }
          if (rightWindowRef.current) {
            gsap.fromTo(
              rightWindowRef.current,
              { y: "0rem" },
              { y: "1.5rem", ease: "none", scrollTrigger: { ...scrollCfg } }
            );
          }
        });
      }
    }, rootRef);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);

    const heroEl = heroSectionRef.current;
    const handleHeroMove = (e: MouseEvent) => {
      if (prefersReducedMotion || !starsParallaxRef.current || !heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(starsParallaxRef.current, {
        x: -nx * 24,
        y: -ny * 18,
        duration: 0.7,
        ease: "power2.out",
      });
    };
    heroEl?.addEventListener("mousemove", handleHeroMove, { passive: true });

    return () => {
      window.clearTimeout(refreshTimer);
      heroEl?.removeEventListener("mousemove", handleHeroMove);
      ctx.revert();
    };
  }, []);

  // Re-animate newly revealed cards when switching pages or toggling filters
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = rootRef.current?.querySelectorAll(".tf-cases-grid__cell");
    if (!cards || !cards.length) return;
    const tween = gsap.fromTo(
      cards,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
    return () => {
      tween.kill();
    };
  }, [safePage, filteredItems]);

  const toggleIndustry = (value: string) => {
    setSelectedIndustries((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
    setCurrentPage(1);
  };

  const toggleTag = (value: string) => {
    setSelectedTags((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSelectedIndustries([]);
    setSelectedTags([]);
    setCurrentPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.min(totalPages, Math.max(1, nextPage));
    if (clamped === safePage) return;
    setCurrentPage(clamped);
    const target = casesSectionRef.current;
    if (target) {
      const lenis = (
        window as unknown as {
          lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void };
        }
      ).lenis;
      if (lenis) {
        lenis.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <SmoothScroll>
      <div ref={rootRef} className="tf-portfolio-page">
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
          ]}
        />
        <Navbar />

        <main>
          {/* 01. Cases Hero matching cheitgroup.com/portfolio */}
          <section ref={heroSectionRef} className="cases-hero">
            <div className="cases-hero-gradient" aria-hidden="true" />
            <div className="cases-hero-inner">
              {/* Atmospheric Orbital Rings & Floating Particles matching Reference */}
              <svg
                className="cases-hero-bg"
                viewBox="0 0 1440 820"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <circle cx="720" cy="760" r="340" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
                <circle cx="720" cy="760" r="520" stroke="rgba(0,163,255,0.075)" strokeWidth="1" />
                <circle cx="720" cy="760" r="700" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
              </svg>

              <svg
                ref={starsParallaxRef}
                className="cases-hero-stars-parallax"
                viewBox="0 0 1440 820"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <polygon points="240,210 247,198 253,212" fill="#00a3ff" fillOpacity="0.85" />
                <polygon points="878,136 886,124 891,138" fill="#00e5ff" fillOpacity="0.9" />
                <polygon points="1186,294 1193,282 1198,296" fill="#0077ff" fillOpacity="0.85" />
                <polygon points="145,595 152,583 158,597" fill="#00e5ff" fillOpacity="0.82" />
                <line x1="364" y1="168" x2="372" y2="180" stroke="#00a3ff" strokeWidth="1.8" strokeOpacity="0.7" />
                <line x1="946" y1="252" x2="964" y2="270" stroke="#0077ff" strokeWidth="1.6" strokeOpacity="0.65" />
                <line x1="1272" y1="458" x2="1288" y2="464" stroke="#00e5ff" strokeWidth="1.6" strokeOpacity="0.7" />
                <circle cx="515" cy="128" r="2.2" fill="#00e5ff" fillOpacity="0.65" />
                <circle cx="1090" cy="186" r="2.5" fill="#0077ff" fillOpacity="0.75" />
                <circle cx="290" cy="435" r="2" fill="#ffffff" fillOpacity="0.35" />
                <circle cx="1325" cy="210" r="2" fill="#00e5ff" fillOpacity="0.55" />
              </svg>

              <div className="cases-hero-inner-row">
                <div className="cases-hero-title-wrap">
                  <h1 className="cases-hero-title">
                    <span
                      className="tf-pf-hero__circled"
                      style={{
                        position: "relative",
                        display: "inline-block",
                        zIndex: 2,
                      }}
                    >
                      successful
                      <span
                        className="title-circle service-hero_circle tf-pf-hero__oval"
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "54%",
                          transform: "translate(-50%, -50%)",
                          width: "calc(100% + 1.85rem)",
                          height: "calc(100% + 1.15rem)",
                          zIndex: 3,
                          opacity: 1,
                          display: "block",
                          pointerEvents: "none",
                        }}
                      >
                        <svg
                          width="100%"
                          height="100%"
                          viewBox="0 0 453 89"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          preserveAspectRatio="none"
                          style={{ width: "100%", height: "100%", display: "block" }}
                        >
                          <path
                            ref={circlePathRef}
                            d="M316.771 87C405.472 79.7966 451 58.571 451 43.7797C451 20.7054 350.488 2 226.5 2C102.512 2 2.00001 20.7054 2.00001 43.7797C2.00001 66.8539 102.512 85.5593 226.5 85.5593C268.367 85.5593 324.621 81.9576 362.299 71.8729"
                            stroke="#00e5ff"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </span>{" "}
                    projects for great companies we work with
                  </h1>
                </div>

                <p className="cases-hero-text">
                  Every month we release unique and remarkable digital products, each scaling fast
                  and contributing to its industry. Explore prominent examples of client success from
                  our engineering teams around the world.
                </p>
              </div>

              {/* Layered Overlapping Browser Showcase Windows */}
              <div className="cases-hero-windows" aria-hidden="true">
                <div className="cases-hero-window is-left">
                  <div ref={leftWindowRef} className="tf-browser-mockup">
                    <div className="tf-browser-mockup__tab">
                      <span />
                    </div>
                    <div className="tf-browser-mockup__bar">
                      <span />
                      <span />
                      <span />
                      <div className="tf-browser-mockup__url-pill" />
                    </div>
                    <img
                      src={heroWindows.left}
                      loading="eager"
                      width={1080}
                      height={1080}
                      onError={(e) => handleImageFallback(e, "/images/portfolio/01-allmax.webp")}
                      alt="ALLMAX Nutrition Shopify storefront showcase"
                      title="ALLMAX Nutrition Shopify Storefront Showcase"
                      className="cases-hero-window-img is-left"
                    />
                  </div>
                </div>

                <div className="cases-hero-window is-center">
                  <div ref={centerWindowRef} className="tf-browser-mockup">
                    <div className="tf-browser-mockup__tab">
                      <span />
                    </div>
                    <div className="tf-browser-mockup__bar">
                      <span />
                      <span />
                      <span />
                      <div className="tf-browser-mockup__url-pill" />
                    </div>
                    <img
                      src={heroWindows.center}
                      loading="eager"
                      width={1272}
                      height={954}
                      onError={(e) => handleImageFallback(e, "/images/portfolio/04-gima.webp")}
                      alt="TechForbs featured web and mobile engineering showcase"
                      title="TechForbs Featured Engineering Showcase"
                      className="cases-hero-window-img is-center"
                    />
                  </div>
                </div>

                <div className="cases-hero-window is-right">
                  <div ref={rightWindowRef} className="tf-browser-mockup">
                    <div className="tf-browser-mockup__tab">
                      <span />
                    </div>
                    <div className="tf-browser-mockup__bar">
                      <span />
                      <span />
                      <span />
                      <div className="tf-browser-mockup__url-pill" />
                    </div>
                    <img
                      src={heroWindows.right}
                      loading="eager"
                      width={900}
                      height={900}
                      onError={(e) => handleImageFallback(e, "/images/portfolio/03-kilongwan.webp")}
                      alt="Kilon'Gwan apparel e-commerce storefront preview"
                      title="Kilon'Gwan E-Commerce Storefront Showcase"
                      className="cases-hero-window-img is-right"
                    />
                  </div>
                </div>
              </div>
            </div>

            <svg
              className="tf-cases-hero-decor tf-circuit-svg"
              viewBox="0 0 360 120"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="358"
                height="118"
                rx="38"
                stroke="rgba(0, 163, 255, 0.22)"
                strokeWidth="1.2"
              />
            </svg>
          </section>

          {/* 02. Filterable 3x3 Case Study Grid + Pagination matching cheitgroup.com/portfolio */}
          <section ref={casesSectionRef} className="section-cases">
            <div className="container">
              <div className="portfolio_filter">
                <div className="portfolio-filter-wrap">
                  <div className="portfolio-filter-wrapper">
                    <button
                      type="button"
                      onClick={() => setFilterOpen((prev) => !prev)}
                      aria-expanded={filterOpen}
                      className="filters_filters-button"
                    >
                      <span className="filters_filter-button-icon" aria-hidden="true">
                        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                          <path d="M3 5h14M6 10h8M8 15h4" strokeLinecap="round" />
                        </svg>
                      </span>
                      <span>Filter by ({selectedCount})</span>
                      <span
                        className={cx(
                          "filters_filter-button-arrow",
                          filterOpen && "is-rotated"
                        )}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                  </div>

                  {selectedCount > 0 && (
                    <button type="button" onClick={clearFilters} className="filters_clear">
                      <span>Clear ({selectedCount})</span>
                    </button>
                  )}
                </div>

                <div className="divider-horizontal" />

                {filterOpen && (
                  <div className="filters_filters-wrapper tf-filters-open">
                    <div className="filters_options">
                      <button type="button" onClick={clearFilters} className="filters_clear">
                        <span>Clear</span>
                      </button>
                      <div className="filter-selected-count">
                        {selectedCount} Selected • Showing {filteredItems.length} of {items.length}
                      </div>
                    </div>

                    <div className="filters_filter-group-list">
                      <div className="filters_filter-group">
                        <div className="filters_list">
                          <div className="filters_item">
                            <div className="filters_item-text-wrapper">
                              <div className="filter_subtitle">Industry</div>
                            </div>
                            <div className="filter_radio-flex">
                              {industries.map((ind) => {
                                const active = selectedIndustries.includes(ind);
                                return (
                                  <button
                                    key={ind}
                                    type="button"
                                    onClick={() => toggleIndustry(ind)}
                                    className={cx(
                                      "filter_radio-item",
                                      active && "is-list-active"
                                    )}
                                  >
                                    <span className="filter_radio-item-text">{ind}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="filters_item">
                            <div className="filters_item-text-wrapper">
                              <div className="filter_subtitle">Capabilities &amp; Stack</div>
                            </div>
                            <div className="filter_radio-flex">
                              {capabilities.map((tag) => {
                                const active = selectedTags.includes(tag);
                                return (
                                  <button
                                    key={tag}
                                    type="button"
                                    onClick={() => toggleTag(tag)}
                                    className={cx(
                                      "filter_radio-item",
                                      active && "is-list-active"
                                    )}
                                  >
                                    <span className="filter_radio-item-text">{tag}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {paginatedItems.length > 0 ? (
                  <>
                    <div className="cases-grid on-portfolio w-dyn-items">
                      {paginatedItems.map((item) => (
                        <div key={item.id} className="tf-cases-grid__cell">
                          <PortfolioCard item={item} href={`/portfolio/${item.id}`} />
                        </div>
                      ))}
                    </div>

                    {totalPages > 1 && (
                      <nav
                        role="navigation"
                        aria-label="Portfolio pagination"
                        className="w-pagination-wrapper blog-pagination is-portfolio"
                      >
                        <button
                          type="button"
                          onClick={() => handlePageChange(safePage - 1)}
                          disabled={safePage <= 1}
                          className={cx(
                            "w-pagination-previous button button_pagination is_prev",
                            safePage <= 1 && "is-list-pagination-disabled"
                          )}
                        >
                          <span className="button-icon w-embed" aria-hidden="true">
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                              <path d="M10 4L6 8l4 4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                          <span>Previous</span>
                        </button>

                        <div className="blog-pagination-pages">
                          {Array.from({ length: totalPages }, (_, idx) => {
                            const pageNum = idx + 1;
                            const isCurrent = pageNum === safePage;
                            return (
                              <button
                                key={pageNum}
                                type="button"
                                onClick={() => handlePageChange(pageNum)}
                                aria-current={isCurrent ? "page" : undefined}
                                className={cx(
                                  "blog-pagination-page",
                                  isCurrent && "w--current"
                                )}
                              >
                                {pageNum}
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => handlePageChange(safePage + 1)}
                          disabled={safePage >= totalPages}
                          className={cx(
                            "w-pagination-next button button_pagination is_next",
                            safePage >= totalPages && "is-list-pagination-disabled"
                          )}
                        >
                          <span>Next</span>
                          <span className="button-icon w-embed" aria-hidden="true">
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                              <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                        </button>
                      </nav>
                    )}
                  </>
                ) : (
                  <div className="tf-cases-empty">
                    <p>No case studies match the selected filters.</p>
                    <button type="button" onClick={clearFilters} className="filters_clear">
                      Reset filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* 03. Partner / Trusted Brand Grid (Reusing existing BrandLogos component) */}
          <div className="tf-pf-partners-band">
            <div className="container">
              <div className="tf-pf-partners-head">
                <div className="body-smaller text-uppercase section-label">TRUSTED PARTNERS</div>
              </div>
            </div>
            <BrandLogos className="is-portfolio" />
          </div>

          {/* 04. Existing CtaBanner Component */}
          <div className="tech-main tf-pf-cta-band">
            <div className="tech-main-inner-wider">
              <CtaBanner
                titlePrefix="Let's talk about your"
                titleAccent="goals"
                title="and the best way to achieve them"
                ctaLabel="Contact"
                ctaHref="#contact-section"
              />
            </div>
          </div>

          {/* 05. Existing ContactSection Component */}
          <ContactSection />
        </main>

        {/* 06. Existing Footer Component */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
