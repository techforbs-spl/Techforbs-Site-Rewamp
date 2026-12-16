"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cx } from "@/components/types";
import { navigateToSection } from "@/components/smooth-scroll/SmoothScroll";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import { handleImageFallback } from "@/lib/imageFallback";
import type { CmsNavItem, CmsNavSubLink, ServiceIconKey } from "@/data/siteCmsDefaults";

export interface NavbarProps {
  /** Extra class names appended to the <header> element. */
  className?: string;
}

const DROPDOWN_PANEL_STYLE: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(12, 15, 24, 0.68) 0%, rgba(5, 7, 12, 0.92) 100%)",
  backdropFilter: "blur(18px) saturate(150%)",
  WebkitBackdropFilter: "blur(18px) saturate(150%)",
  border: "1px solid rgba(255, 255, 255, 0.12)",
  boxShadow:
    "0 22px 48px rgba(0, 0, 0, 0.82), 0 6px 18px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.10)",
};

function ServiceMegaIcon({ iconKey }: { iconKey?: ServiceIconKey }) {
  switch (iconKey) {
    case "shopify":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    case "wordpress":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M6 9l3.2 8L12 10l2.8 7L18 9" />
        </svg>
      );
    case "ecommerce":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="20" r="1" />
          <circle cx="19" cy="20" r="1" />
          <path d="M2 3h3l2.4 11.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21 7H6" />
        </svg>
      );
    case "webdev":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "software":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "api":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22v-5" />
          <path d="M9 8V2" />
          <path d="M15 8V2" />
          <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
        </svg>
      );
    case "speed":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 14 4-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" />
        </svg>
      );
    case "marketing":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 11 18-5v12L3 14v-3z" />
          <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
        </svg>
      );
    case "email":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "ai":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case "mobile":
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="2" width="12" height="20" rx="2" />
          <path d="M12 18h.01" />
        </svg>
      );
    default:
      return (
        <svg className="tf-services-mega-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 19 7-7 3 3-7 7-3-3z" />
          <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <path d="m2 2 7.586 7.586" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      );
  }
}

function CaretIcon() {
  return (
    <div className="header__nav-icon w-embed">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">
        <path d="M5.83325 8.33325L9.99992 12.4999L14.1666 8.33325H5.83325Z" fill="currentColor" />
      </svg>
    </div>
  );
}

function DropdownArrow() {
  return (
    <div className="header__nav-sub-inner-arrow w-embed">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 27 12" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0.318359 11.999H26.0876C25.8877 11.5375 25.5909 11.1052 25.1973 10.7302L16.0991 2.06229C14.4996 0.538482 11.9063 0.53848 10.3069 2.06229L1.20865 10.7302C0.815007 11.1052 0.518245 11.5375 0.318359 11.999Z"
          fill="#3A3A3A"
        />
      </svg>
    </div>
  );
}

/**
 * Site navigation bar powered dynamically by Hostinger MySQL Site CMS.
 */
export default function Navbar({ className }: NavbarProps = {}) {
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { cms } = useSiteCms();
  const navCfg = cms.navbar;
  const resolveSectionHref = (href: string) =>
    href.startsWith("#") && (pathname === "/privacy" || pathname === "/terms")
      ? `/${href}`
      : href;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [panelsMounted, setPanelsMounted] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [scrollReady, setScrollReady] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const logoLinkRef = useRef<HTMLAnchorElement>(null);
  const lastScrollY = useRef(0);

  // Sync home hero logo docking state cleanly without altering header structure
  useEffect(() => {
    const logoEl = logoLinkRef.current;
    if (!logoEl) return;
    if (!isHome) {
      logoEl.setAttribute("data-hero-docked", "true");
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || window.scrollY > 380) {
      logoEl.setAttribute("data-hero-docked", "true");
      return;
    }
    if (logoEl.getAttribute("data-hero-docked") !== "false") {
      logoEl.setAttribute("data-hero-docked", "false");
    }
    const safetyTimer = window.setTimeout(() => {
      if (logoEl.getAttribute("data-hero-docked") !== "true") {
        logoEl.setAttribute("data-hero-docked", "true");
      }
    }, 2700);
    return () => window.clearTimeout(safetyTimer);
  }, [isHome]);

  const handleMouseEnter = (name: string) => {
    setPanelsMounted(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  const cancelLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  useEffect(() => {
    lastScrollY.current = window.scrollY || 0;
    const readyTimer = window.setTimeout(() => setScrollReady(true), 2400);

    function handleScroll() {
      const currentY = window.scrollY || 0;
      if (currentY > 80 && !scrollReady) {
        setScrollReady(true);
      }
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

  if (!navCfg.visible) {
    return null;
  }

  const toggleDropdown = (name: string) => {
    setPanelsMounted(true);
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const closeAll = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(null);
    setMobileOpen(false);
  };

  const handleDynamicNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const resolved = resolveSectionHref(href);
    if (resolved.startsWith("#") || resolved.startsWith("/#")) {
      navigateToSection(e, resolved, router.push, closeAll);
      return;
    }
    closeAll();
  };

  const renderNavLink = (
    sub: CmsNavSubLink,
    classNameValue: string,
    children: React.ReactNode
  ) => {
    const subHref = resolveSectionHref(sub.href);
    if (/^https?:\/\//i.test(subHref)) {
      return (
        <a
          key={sub.id}
          href={subHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeAll}
          className={classNameValue}
        >
          {children}
        </a>
      );
    }
    if (subHref.startsWith("#") || subHref.startsWith("/#")) {
      return (
        <a
          key={sub.id}
          href={subHref}
          onClick={(e) => handleDynamicNavClick(e, subHref)}
          className={classNameValue}
        >
          {children}
        </a>
      );
    }
    return (
      <Link key={sub.id} href={subHref} onClick={closeAll} className={classNameValue}>
        {children}
      </Link>
    );
  };

  const renderTopItem = (item: CmsNavItem) => {
    if (item.type === "link") {
      const targetHref = resolveSectionHref(item.href || "/");
      const isExternal = /^https?:\/\//i.test(targetHref);
      return (
        <li key={item.id} className="header__nav-item">
          {isExternal ? (
            <a
              href={targetHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeAll}
              className="header__nav-link header__nav-link--inner"
            >
              {item.label}
            </a>
          ) : targetHref.startsWith("#") || targetHref.startsWith("/#") ? (
            <a
              href={targetHref}
              onClick={(e) => handleDynamicNavClick(e, targetHref)}
              className="header__nav-link header__nav-link--inner"
            >
              {item.label}
            </a>
          ) : (
            <Link
              href={targetHref}
              onClick={closeAll}
              className="header__nav-link header__nav-link--inner"
            >
              {item.label}
            </Link>
          )}
        </li>
      );
    }

    if (item.type === "services-mega") {
      const groups = item.groups ?? [];
      const featured = item.featured ?? {
        heading: "Built to launch fast & scale safely.",
        sub: "Full-Cycle Digital Delivery",
        ctaLabel: "Book a call",
        ctaHref: "#contact-section",
      };
      return (
        <li
          key={item.id}
          className="header__nav-item"
          onMouseEnter={() => handleMouseEnter(item.id)}
          onMouseLeave={handleMouseLeave}
        >
          <div className={`header__nav-item-drop is-static ${activeDropdown === item.id ? "is-open" : ""}`}>
            <div
              className="header__nav-item-toggle"
              onClick={() => toggleDropdown(item.id)}
              role="button"
              tabIndex={0}
            >
              <div className="header__nav-link-with-sub header__nav-link--inner">{item.label}</div>
              <CaretIcon />
            </div>
            {panelsMounted && (
              <div
                className="header__nav-sub is-large"
                onMouseEnter={cancelLeave}
                onMouseLeave={handleMouseLeave}
              >
                <div className="header__nav-sub-body">
                  <div className="tf-services-mega">
                    <div className="tf-services-mega-right">
                      {groups.map((grp, gIdx) => {
                        const visibleSubs = grp.items.filter((s) => s.visible !== false);
                        if (visibleSubs.length === 0) return null;
                        return (
                          <div
                            key={grp.id}
                            className={`tf-services-mega-group ${gIdx < 2 ? "tf-services-mega-group--top" : ""}`}
                          >
                            <div className="tf-services-mega-cat">{grp.title}</div>
                            <div className="tf-services-mega-links">
                              {visibleSubs.map((sub) =>
                                renderNavLink(
                                  sub,
                                  "tf-services-mega-link",
                                  <>
                                    <ServiceMegaIcon iconKey={sub.iconKey} />
                                    <span>{sub.label}</span>
                                  </>
                                )
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="tf-services-mega-left">
                      <div>
                        <div className="tf-services-mega-heading">{featured.heading}</div>
                        <div className="tf-services-mega-hr" />
                        <div className="tf-services-mega-sub">{featured.sub}</div>
                      </div>
                      <a
                        href={resolveSectionHref(featured.ctaHref)}
                        onClick={(e) => handleDynamicNavClick(e, featured.ctaHref)}
                        className="tf-services-mega-cta"
                      >
                        <span>{featured.ctaLabel}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </li>
      );
    }

    const visibleLinks = (item.links ?? []).filter((s) => s.visible !== false);
    const isTechGrid = item.type === "tech-grid";

    return (
      <li
        key={item.id}
        className="header__nav-item"
        onMouseEnter={() => handleMouseEnter(item.id)}
        onMouseLeave={handleMouseLeave}
      >
        <div className={`header__nav-item-drop ${activeDropdown === item.id ? "is-open" : ""}`}>
          <div
            className="header__nav-item-toggle"
            onClick={() => toggleDropdown(item.id)}
            role="button"
            tabIndex={0}
          >
            <div className="header__nav-link-with-sub header__nav-link--inner">{item.label}</div>
            <CaretIcon />
          </div>
          {panelsMounted && (
            <div
              className={`header__nav-sub ${item.align === "right" ? "right-side" : ""}`}
              onMouseEnter={cancelLeave}
              onMouseLeave={handleMouseLeave}
            >
              <div className="header__nav-sub-inner" style={DROPDOWN_PANEL_STYLE}>
                {(isTechGrid || item.align === "right") && <DropdownArrow />}
                <div className="header__nav-sub-group-wrap">
                  {item.groupTitle && (
                    <div className="header__nav-sub-group-title">{item.groupTitle}</div>
                  )}
                  <div className={`header__nav-sub-group ${isTechGrid ? "" : "one-column"}`}>
                    {visibleLinks.map((sub) =>
                      isTechGrid && sub.icon
                        ? renderNavLink(
                            sub,
                            "header__nav-sub-link with_icon w-inline-block",
                            <>
                              <img
                                src={sub.icon}
                                loading="lazy"
                                width={36}
                                height={36}
                                alt={sub.label}
                                title={sub.label}
                                className="header__nav-sub-icon"
                                style={{ width: "36px", height: "36px", objectFit: "contain" }}
                              />
                              <div>{sub.label}</div>
                            </>
                          )
                        : renderNavLink(sub, "header__nav-sub-link", sub.label)
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </li>
    );
  };

  const visibleItems = navCfg.items.filter((item) => item.visible !== false);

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
          {/* Logo (on Home, docked smoothly into header by Hero intro flight) */}
          <Link
            ref={logoLinkRef}
            title="Home page"
            href="/"
            prefetch={false}
            onClick={closeAll}
            data-home-hero={isHome ? "true" : "false"}
            data-hero-docked={isHome ? "false" : "true"}
            className="header__logo w-inline-block w--current"
            style={{ display: "flex", alignItems: "center" }}
          >
            <img
              src={navCfg.logoDesktop || "/images/brand/techforbs-logo-white.webp"}
              loading="eager"
              fetchPriority="high"
              width={200}
              height={27}
              onError={(e) => handleImageFallback(e, "/images/techforbs-logo-white.png")}
              className="header__logo-image header__logo-image--desktop"
              alt={navCfg.logoAlt || "TechForbs"}
              title={navCfg.logoAlt || "TechForbs"}
            />
            <img
              src={
                !navCfg.logoMobile || navCfg.logoMobile === "/images/brand/techforbs-emblem.webp"
                  ? "/images/brand/techforbs-horizontal-mobile-white.png"
                  : navCfg.logoMobile
              }
              loading="eager"
              fetchPriority="high"
              width={210}
              height={28}
              onError={(e) => handleImageFallback(e, "/images/brand/techforbs-horizontal-mobile-white.png")}
              className="header__logo-image header__logo-image--mobile"
              alt={navCfg.logoAlt || "TechForbs"}
              title={navCfg.logoAlt || "TechForbs"}
            />
          </Link>

          {mobileOpen && (
            <div
              className="header__mobile-backdrop"
              onClick={closeAll}
              aria-hidden="true"
            />
          )}

          {/* Navigation Wrapper */}
          <div
            data-lenis-prevent=""
            className={`header__mobile-wrapper ${mobileOpen ? "is-open" : ""}`}
          >
            <nav className="header__nav">
              <ul role="list" className="header__nav-list">
                {visibleItems.map(renderTopItem)}
              </ul>
            </nav>

            {navCfg.cta.visible && (() => {
              const navCtaHref = resolveSectionHref(navCfg.cta.href || "#contact-section");
              return (
                <div className="header__cta">
                  <div className="button-wrapper">
                    {navCtaHref.startsWith("#") || navCtaHref.startsWith("/#") ? (
                      <a
                        href={navCtaHref}
                        onClick={(e) => handleDynamicNavClick(e, navCtaHref)}
                        className="button button_smaller w-inline-block"
                      >
                        <div>{navCfg.cta.label}</div>
                      </a>
                    ) : (
                      <Link
                        href={navCtaHref}
                        onClick={closeAll}
                        className="button button_smaller w-inline-block"
                      >
                        <div>{navCfg.cta.label}</div>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="header__mobile-trigger-wrap">
            <div
              className={`header__mobile-trigger ${mobileOpen ? "is-active" : ""}`}
              onClick={() => {
                setPanelsMounted(true);
                setMobileOpen(!mobileOpen);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setPanelsMounted(true);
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
