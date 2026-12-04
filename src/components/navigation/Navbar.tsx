"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TECHNOLOGIES_DATA } from "@/data/siteData";
import { cx } from "@/components/types";
import { navigateToSection } from "@/components/smooth-scroll/SmoothScroll";

export interface NavbarProps {
  /** Extra class names appended to the <header> element. */
  className?: string;
}

/**
 * Site navigation bar.
 *
 * Renders the fixed `.header` element every page expects. Escape closes
 * any open dropdown and the mobile menu. Includes hover bridge & grace timeout
 * so dropdowns do not disappear when moving the cursor across elements.
 */
export default function Navbar({ className }: NavbarProps = {}) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [scrollReady, setScrollReady] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollY = useRef(0);

  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  useEffect(() => {
    lastScrollY.current = window.scrollY || 0;
    const readyTimer = window.setTimeout(() => setScrollReady(true), 2400);

    function handleScroll() {
      const currentY = window.scrollY || 0;
      if (currentY > 80 && !scrollReady) {
        setScrollReady(true);
      }
      // Keep navbar visible while menu/dropdown is open or near top of page
      if (activeDropdown || mobileOpen || currentY <= 80) {
        setHiddenOnScroll(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (delta > 6) {
        setHiddenOnScroll(true);
      } else if (delta < -4) {
        setHiddenOnScroll(false);
      }
      lastScrollY.current = currentY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.clearTimeout(readyTimer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [activeDropdown, mobileOpen, scrollReady]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const closeAll = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(null);
    setMobileOpen(false);
  };

  return (
    <header
      data-w-id="0034b592-6b66-56b4-a574-da42086397f0"
      className={cx(
        "header",
        scrollReady && "is-scroll-ready",
        hiddenOnScroll && "is-nav-hidden",
        className
      )}
    >
      <div className="container header__container">
        <div data-w-id="0034b592-6b66-56b4-a574-da42086397f2" className="header__inner">
          {/* Logo */}
          <Link
            title="Home page"
            href="/"
            onClick={closeAll}
            className="header__logo w-inline-block w--current"
            style={{ display: "flex", alignItems: "center" }}
          >
            <img
              src="/images/brand/techforbs-logo-white.png"
              loading="eager"
              width={200}
              height={30}
              className="header__logo-image header__logo-image--desktop"
              alt="TechForbs"
            />
            <img
              src="/images/brand/techforbs-emblem.png"
              loading="eager"
              width={36}
              height={28}
              className="header__logo-image header__logo-image--mobile"
              alt="TechForbs"
            />
          </Link>

          {/* Navigation Wrapper (Change 03: Home removed completely) */}
          <div
            data-lenis-prevent=""
            className={`header__mobile-wrapper ${mobileOpen ? "is-open" : ""}`}
          >
            <nav className="header__nav">
              <ul
                role="list"
                className="header__nav-list"
                style={{
                  backdropFilter: "blur(7px) saturate(180%) brightness(1.08)",
                }}
              >
                {/* 1. HIRE DEVELOPERS */}
                <li
                  className="header__nav-item"
                  onMouseEnter={() => handleMouseEnter("hire")}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    className={`header__nav-item-drop ${activeDropdown === "hire" ? "is-open" : ""
                      }`}
                  >
                    <div
                      className="header__nav-item-toggle"
                      onClick={() => toggleDropdown("hire")}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="header__nav-link-with-sub header__nav-link--inner">
                        Hire Developers
                      </div>
                      <div className="header__nav-icon w-embed">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M5.83325 8.33325L9.99992 12.4999L14.1666 8.33325H5.83325Z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                    </div>
                    <div
                      className="header__nav-sub"
                      onMouseEnter={() => {
                        if (timeoutRef.current) {
                          clearTimeout(timeoutRef.current);
                          timeoutRef.current = null;
                        }
                      }}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div
                        className="header__nav-sub-inner"
                        style={{
                          background: "linear-gradient(180deg, rgba(12, 15, 24, 0.68) 0%, rgba(5, 7, 12, 0.92) 100%)",
                          backdropFilter: "blur(18px) saturate(150%)",
                          WebkitBackdropFilter: "blur(18px) saturate(150%)",
                          border: "1px solid rgba(255, 255, 255, 0.12)",
                          boxShadow: "0 22px 48px rgba(0, 0, 0, 0.82), 0 6px 18px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.10)",
                        }}
                      >
                        <div className="header__nav-sub-group-wrap">
                          <div className="header__nav-sub-group one-column">
                            <Link
                              href="/hire-shopify-developers"
                              onClick={closeAll}
                              className="header__nav-sub-link"
                            >
                              Hire Shopify Developers
                            </Link>
                            <Link
                              href="/hire-woocommerce-developers"
                              onClick={closeAll}
                              className="header__nav-sub-link"
                            >
                              Hire WooCommerce Developers
                            </Link>
                            <Link
                              href="/hire-wordpress-developers"
                              onClick={closeAll}
                              className="header__nav-sub-link"
                            >
                              Hire WordPress Developers
                            </Link>
                            <Link
                              href="/hire-php-developers"
                              onClick={closeAll}
                              className="header__nav-sub-link"
                            >
                              Hire PHP Developers
                            </Link>
                            <Link
                              href="/hire-ui-ux-designers"
                              onClick={closeAll}
                              className="header__nav-sub-link"
                            >
                              Hire UI/UX Designers
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>

                {/* 2. TECHNOLOGIES (Change 05: Exact 8 in 2x4 grid) */}
                <li
                  className="header__nav-item"
                  onMouseEnter={() => handleMouseEnter("technologies")}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    className={`header__nav-item-drop ${activeDropdown === "technologies" ? "is-open" : ""
                      }`}
                  >
                    <div
                      className="header__nav-item-toggle"
                      onClick={() => toggleDropdown("technologies")}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="header__nav-link-with-sub header__nav-link--inner">
                        Technologies
                      </div>
                      <div className="header__nav-icon w-embed">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M5.83325 8.33325L9.99992 12.4999L14.1666 8.33325H5.83325Z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                    </div>
                    <div
                      className="header__nav-sub"
                      onMouseEnter={() => {
                        if (timeoutRef.current) {
                          clearTimeout(timeoutRef.current);
                          timeoutRef.current = null;
                        }
                      }}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div
                        className="header__nav-sub-inner"
                        style={{
                          background: "linear-gradient(180deg, rgba(12, 15, 24, 0.68) 0%, rgba(5, 7, 12, 0.92) 100%)",
                          backdropFilter: "blur(18px) saturate(150%)",
                          WebkitBackdropFilter: "blur(18px) saturate(150%)",
                          border: "1px solid rgba(255, 255, 255, 0.12)",
                          boxShadow: "0 22px 48px rgba(0, 0, 0, 0.82), 0 6px 18px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.10)",
                        }}
                      >
                        <div className="header__nav-sub-inner-arrow w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 27 12"
                            fill="none"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M0.318359 11.999H26.0876C25.8877 11.5375 25.5909 11.1052 25.1973 10.7302L16.0991 2.06229C14.4996 0.538482 11.9063 0.53848 10.3069 2.06229L1.20865 10.7302C0.815007 11.1052 0.518245 11.5375 0.318359 11.999Z"
                              fill="#3A3A3A"
                            />
                          </svg>
                        </div>
                        <div className="header__nav-sub-group-wrap">
                          <div className="header__nav-sub-group-title">
                            Our technology stack
                          </div>
                          <div className="header__nav-sub-group">
                            {TECHNOLOGIES_DATA.map((tech) => (
                              <Link
                                key={tech.name}
                                href={tech.href}
                                onClick={closeAll}
                                className="header__nav-sub-link with_icon w-inline-block"
                              >
                                <img
                                  src={tech.icon}
                                  loading="lazy"
                                  width={36}
                                  height={36}
                                  alt={tech.name}
                                  className="header__nav-sub-icon"
                                  style={{
                                    width: "36px",
                                    height: "36px",
                                    objectFit: "contain",
                                  }}
                                />
                                <div>{tech.name}</div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>

                {/* 2. SERVICES (Change 04: Book a call hover reversal) */}
                <li
                  className="header__nav-item"
                  onMouseEnter={() => handleMouseEnter("services")}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    className={`header__nav-item-drop is-static ${activeDropdown === "services" ? "is-open" : ""
                      }`}
                  >
                    <div
                      className="header__nav-item-toggle"
                      onClick={() => toggleDropdown("services")}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="header__nav-link-with-sub header__nav-link--inner">
                        Services
                      </div>
                      <div className="header__nav-icon w-embed">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M5.83325 8.33325L9.99992 12.4999L14.1666 8.33325H5.83325Z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                    </div>
                    <div
                      className="header__nav-sub is-large"
                      onMouseEnter={() => {
                        if (timeoutRef.current) {
                          clearTimeout(timeoutRef.current);
                          timeoutRef.current = null;
                        }
                      }}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="header__nav-sub-body">
                        <div className="tf-services-mega">
                          {/* First Part (Left): 2x2 Categorized Service Grid */}
                          <div className="tf-services-mega-right">
                            {/* Group 1 (Top-Left): E-COMMERCE & CMS */}
                            <div className="tf-services-mega-group tf-services-mega-group--top">
                              <div className="tf-services-mega-cat">
                                E-COMMERCE &amp; CMS
                              </div>
                              <div className="tf-services-mega-links">
                                <Link
                                  href="/services/shopify-services"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                                    <path d="M3 6h18" />
                                    <path d="M16 10a4 4 0 0 1-8 0" />
                                  </svg>
                                  <span>Shopify Services</span>
                                </Link>
                                <Link
                                  href="/services/wordpress-services"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M6 9l3.2 8L12 10l2.8 7L18 9" />
                                  </svg>
                                  <span>WordPress Services</span>
                                </Link>
                                <Link
                                  href="/services/ecommerce-development"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="9" cy="20" r="1" />
                                    <circle cx="19" cy="20" r="1" />
                                    <path d="M2 3h3l2.4 11.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21 7H6" />
                                  </svg>
                                  <span>E-commerce Development</span>
                                </Link>
                              </div>
                            </div>

                            {/* Group 2 (Top-Right): DEVELOPMENT & APIS */}
                            <div className="tf-services-mega-group tf-services-mega-group--top">
                              <div className="tf-services-mega-cat">
                                DEVELOPMENT &amp; APIS
                              </div>
                              <div className="tf-services-mega-links">
                                <Link
                                  href="/services/web-development"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="16 18 22 12 16 6" />
                                    <polyline points="8 6 2 12 8 18" />
                                  </svg>
                                  <span>Website Development</span>
                                </Link>
                                <Link
                                  href="/services/custom-software"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                                    <polyline points="2 17 12 22 22 17" />
                                    <polyline points="2 12 12 17 22 12" />
                                  </svg>
                                  <span>Custom Software &amp; Web Apps</span>
                                </Link>
                                <Link
                                  href="/services/api-integrations"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 22v-5" />
                                    <path d="M9 8V2" />
                                    <path d="M15 8V2" />
                                    <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
                                  </svg>
                                  <span>API Integrations</span>
                                </Link>
                              </div>
                            </div>

                            {/* Group 3 (Bottom-Left): GROWTH & OPTIMIZATION */}
                            <div className="tf-services-mega-group">
                              <div className="tf-services-mega-cat">
                                GROWTH &amp; OPTIMIZATION
                              </div>
                              <div className="tf-services-mega-links">
                                <Link
                                  href="/services/website-optimization"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m12 14 4-4" />
                                    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
                                  </svg>
                                  <span>Website Optimization</span>
                                </Link>
                                <Link
                                  href="/services/digital-marketing"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m3 11 18-5v12L3 14v-3z" />
                                    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
                                  </svg>
                                  <span>Digital Marketing</span>
                                </Link>
                                <Link
                                  href="/services/email-marketing"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                  </svg>
                                  <span>Email Marketing</span>
                                </Link>
                              </div>
                            </div>

                            {/* Group 4 (Bottom-Right): OTHER SERVICES */}
                            <div className="tf-services-mega-group">
                              <div className="tf-services-mega-cat">
                                OTHER SERVICES
                              </div>
                              <div className="tf-services-mega-links">
                                <Link
                                  href="/services/ai-automation"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                  </svg>
                                  <span>AI Automation</span>
                                </Link>
                                <Link
                                  href="/services/mobile-development"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="6" y="2" width="12" height="20" rx="2" />
                                    <path d="M12 18h.01" />
                                  </svg>
                                  <span>Mobile App Development</span>
                                </Link>
                                <Link
                                  href="/services/ui-ux-design"
                                  onClick={closeAll}
                                  className="tf-services-mega-link"
                                >
                                  <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m12 19 7-7 3 3-7 7-3-3z" />
                                    <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                                    <path d="m2 2 7.586 7.586" />
                                    <circle cx="11" cy="11" r="2" />
                                  </svg>
                                  <span>UI/UX Design</span>
                                </Link>
                              </div>
                            </div>
                          </div>

                          {/* Last Part (Right): Featured Spotlight Column */}
                          <div className="tf-services-mega-left">
                            <div>
                              <div className="tf-services-mega-heading">
                                Built to launch fast &amp; scale safely.
                              </div>
                              <div className="tf-services-mega-hr" />
                              <div className="tf-services-mega-sub">
                                Full-Cycle Digital Delivery
                              </div>
                            </div>
                            <a
                              href="#contact-section"
                              onClick={(e) => navigateToSection(e, "#contact-section", router.push, closeAll)}
                              className="tf-services-mega-cta"
                            >
                              <span>Book a call</span>
                              <span aria-hidden="true">→</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>

                {/* PORTFOLIO - Opens Company Profile PDF in a new tab */}
                <li className="header__nav-item">
                  <a
                    href="/Portfolio-Doc/TECHFORBS%20Company%20Profile.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeAll}
                    className="header__nav-link header__nav-link--inner"
                  >
                    Portfolio
                  </a>
                </li>

                {/* COMPANY (Podcast & Career hidden for future release) */}
                <li
                  className="header__nav-item"
                  onMouseEnter={() => handleMouseEnter("company")}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    className={`header__nav-item-drop ${activeDropdown === "company" ? "is-open" : ""
                      }`}
                  >
                    <div
                      className="header__nav-item-toggle"
                      onClick={() => toggleDropdown("company")}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="header__nav-link-with-sub header__nav-link--inner">
                        Company
                      </div>
                      <div className="header__nav-icon w-embed">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M5.83325 8.33325L9.99992 12.4999L14.1666 8.33325H5.83325Z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                    </div>
                    <div
                      className="header__nav-sub right-side"
                      onMouseEnter={() => {
                        if (timeoutRef.current) {
                          clearTimeout(timeoutRef.current);
                          timeoutRef.current = null;
                        }
                      }}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div
                        className="header__nav-sub-inner"
                        style={{
                          background: "linear-gradient(180deg, rgba(12, 15, 24, 0.68) 0%, rgba(5, 7, 12, 0.92) 100%)",
                          backdropFilter: "blur(18px) saturate(150%)",
                          WebkitBackdropFilter: "blur(18px) saturate(150%)",
                          border: "1px solid rgba(255, 255, 255, 0.12)",
                          boxShadow: "0 22px 48px rgba(0, 0, 0, 0.82), 0 6px 18px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.10)",
                        }}
                      >
                        <div className="header__nav-sub-inner-arrow w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 27 12"
                            fill="none"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M0.318359 11.999H26.0876C25.8877 11.5375 25.5909 11.1052 25.1973 10.7302L16.0991 2.06229C14.4996 0.538482 11.9063 0.53848 10.3069 2.06229L1.20865 10.7302C0.815007 11.1052 0.518245 11.5375 0.318359 11.999Z"
                              fill="#3A3A3A"
                            />
                          </svg>
                        </div>
                        <div className="header__nav-sub-group-wrap">
                          <div className="header__nav-sub-group one-column">
                            <Link
                              href="/about"
                              onClick={closeAll}
                              className="header__nav-sub-link"
                            >
                              About
                            </Link>
                            <Link
                              href="/blog"
                              onClick={closeAll}
                              className="header__nav-sub-link"
                            >
                              Blog
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </nav>

            {/* Navbar CTA Button - Change 06: Renamed to "Let's Talk" */}
            <div className="header__cta">
              <div className="button-wrapper">
                <a
                  href="#contact-section"
                  onClick={(e) => navigateToSection(e, "#contact-section", router.push, closeAll)}
                  className="button button_smaller w-inline-block"
                >
                  <div>Let&apos;s Talk</div>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="header__mobile-trigger-wrap">
            <div
              className={`header__mobile-trigger ${mobileOpen ? "is-active" : ""}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setMobileOpen((prev) => !prev);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Toggle navigation menu"}
            >
              <div className="header__mobile-trigger-inner">
                <div className="header__mobile-trigger-line" />
                <div className="header__mobile-trigger-line" />
              </div>
            </div>
          </div>

          <div className="header__mobile-border" />
        </div>
      </div>
    </header>
  );
}
