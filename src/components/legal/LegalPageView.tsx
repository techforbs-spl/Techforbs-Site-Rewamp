"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "@/styles/inner-pages.css";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export interface LegalSectionItem {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPageViewProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  path?: string;
  lastUpdated: string;
  otherLegalLink: {
    href: string;
    label: string;
  };
  sections: LegalSectionItem[];
}

const CONTACT_INQUIRIES_ID = "contact-legal-inquiries";
const CONTACT_INQUIRIES_TITLE = "Contact & Legal Inquiries";

/**
 * Shared dark editorial layout for TechForbs legal policy pages.
 */
export default function LegalPageView({
  eyebrow,
  title,
  subtitle,
  path,
  lastUpdated,
  otherLegalLink,
  sections,
}: LegalPageViewProps) {
  const canonicalPath = path || (title.toLowerCase().includes("term") ? "/terms" : "/privacy");
  const tocItems = useMemo(
    () => [
      ...sections.map((s) => ({ id: s.id, title: s.title })),
      { id: CONTACT_INQUIRIES_ID, title: CONTACT_INQUIRIES_TITLE },
    ],
    [sections]
  );

  const [activeId, setActiveId] = useState<string>(tocItems[0]?.id ?? "");
  const isClickLockedRef = useRef<boolean>(false);
  const clickLockTimerRef = useRef<number>(0);

  useEffect(() => {
    if (tocItems.length === 0) return;

    let rafId = 0;

    const syncActiveSection = () => {
      rafId = 0;
      if (isClickLockedRef.current) return;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const bottomRamp = Math.max(0, (scrollRatio - 0.55) / 0.45);
      const focusY =
        170 + bottomRamp * Math.max(0, window.innerHeight * 0.58 - 170);

      let current = tocItems[0].id;
      for (const sec of tocItems) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= focusY) {
          current = sec.id;
        } else {
          break;
        }
      }

      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8
      ) {
        current = tocItems[tocItems.length - 1].id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncActiveSection);
      }
    };

    rafId = window.requestAnimationFrame(() => {
      rafId = 0;
      const hashId = window.location.hash.replace(/^#/, "");
      if (hashId && tocItems.some((s) => s.id === hashId)) {
        setActiveId(hashId);
      } else {
        syncActiveSection();
      }
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    let boundLenis: {
      on?: (ev: string, fn: () => void) => void;
      off?: (ev: string, fn: () => void) => void;
    } | null = null;
    const attachLenis = () => {
      const lenis = (
        window as unknown as {
          lenis?: {
            on?: (ev: string, fn: () => void) => void;
            off?: (ev: string, fn: () => void) => void;
          };
        }
      ).lenis;
      if (lenis?.on) {
        boundLenis = lenis;
        lenis.on("scroll", onScroll);
      }
    };
    attachLenis();
    const lenisTimer = window.setTimeout(() => {
      if (!boundLenis) attachLenis();
    }, 120);

    return () => {
      window.clearTimeout(lenisTimer);
      window.clearTimeout(clickLockTimerRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      boundLenis?.off?.("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [tocItems]);

  const handleTocClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    window.clearTimeout(clickLockTimerRef.current);
    isClickLockedRef.current = true;
    clickLockTimerRef.current = window.setTimeout(() => {
      isClickLockedRef.current = false;
    }, 900);
    setActiveId(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      const lenis = (
        window as unknown as {
          lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void };
        }
      ).lenis;
      if (lenis) {
        lenis.scrollTo(target, { offset: -104 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    window.history.replaceState(null, "", `#${sectionId}`);
  };

  return (
    <SmoothScroll>
      <div className="tf-legal-page">
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: title, path: canonicalPath },
          ]}
        />
        <Navbar />

        <main>
          <section className="tf-legal-hero">
            <div className="tf-legal-hero__glow" aria-hidden="true" />
            <div className="container">
              <div className="tf-legal-hero__inner">
                <div className="tf-legal-eyebrow">{eyebrow}</div>
                <h1 className="tf-legal-title">{title}</h1>
                <p className="tf-legal-subtitle">{subtitle}</p>
                <div className="tf-legal-meta">
                  <span>Last updated: {lastUpdated}</span>
                  <span className="tf-legal-meta__sep" aria-hidden="true">
                    •
                  </span>
                  <Link href="/" className="tf-legal-meta__switch">
                    Back to Home
                  </Link>
                  <span className="tf-legal-meta__sep" aria-hidden="true">
                    •
                  </span>
                  <Link href={otherLegalLink.href} className="tf-legal-meta__switch">
                    {otherLegalLink.label}
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="tf-legal-body">
            <div className="container">
              <div className="tf-legal-layout">
                <nav className="tf-legal-toc" aria-label="On this page">
                  <p className="tf-legal-toc__label">Contents</p>
                  <ul className="tf-legal-toc__list">
                    {tocItems.map((item) => {
                      const isActive = activeId === item.id;
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => handleTocClick(e, item.id)}
                            aria-current={isActive ? "location" : undefined}
                            className={`tf-legal-toc__link${isActive ? " is-active" : ""}`}
                          >
                            {item.title}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="tf-legal-content">
                  {sections.map((section) => (
                    <article
                      key={section.id}
                      id={section.id}
                      className={`tf-legal-section${
                        activeId === section.id ? " is-active" : ""
                      }`}
                    >
                      <h2 className="tf-legal-section__title">{section.title}</h2>
                      {section.paragraphs.map((text, idx) => (
                        <p key={idx} className="tf-legal-section__p">
                          {text}
                        </p>
                      ))}
                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="tf-legal-section__list">
                          {section.bullets.map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}

                  <div
                    id={CONTACT_INQUIRIES_ID}
                    className={`tf-legal-contact-card${
                      activeId === CONTACT_INQUIRIES_ID ? " is-active" : ""
                    }`}
                  >
                    <h2 className="tf-legal-contact-card__title">
                      {CONTACT_INQUIRIES_TITLE}
                    </h2>
                    <p className="tf-legal-contact-card__text">
                      If you have questions about these terms, how we handle contact inquiry data,
                      or would like to update or request deletion of inquiry correspondence, please
                      contact the TechForbs team:
                    </p>
                    <div className="tf-legal-contact-grid">
                      <div>
                        <span className="tf-legal-contact-grid__label">Email</span>
                        <a href="mailto:info@techforbs.com">info@techforbs.com</a>
                      </div>
                      <div>
                        <span className="tf-legal-contact-grid__label">Phone</span>
                        <a href="tel:+919714019476">+91 971 401 9476</a>
                      </div>
                      <div>
                        <span className="tf-legal-contact-grid__label">Headquarters</span>
                        <span>E-1219, Ganesh Glory 11, S.G. Highway, Ahmedabad, Gujarat 382470</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
