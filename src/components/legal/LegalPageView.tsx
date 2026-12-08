"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";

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
  lastUpdated: string;
  otherLegalLink: {
    href: string;
    label: string;
  };
  sections: LegalSectionItem[];
}

/**
 * Shared dark editorial layout for TechForbs legal policy pages.
 */
export default function LegalPageView({
  eyebrow,
  title,
  subtitle,
  lastUpdated,
  otherLegalLink,
  sections,
}: LegalPageViewProps) {
  return (
    <SmoothScroll>
      <div className="tf-legal-page">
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
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a href={`#${section.id}`} className="tf-legal-toc__link">
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="tf-legal-content">
                  {sections.map((section) => (
                    <article
                      key={section.id}
                      id={section.id}
                      className="tf-legal-section"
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

                  <div className="tf-legal-contact-card">
                    <h2 className="tf-legal-contact-card__title">
                      Contact & Legal Inquiries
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
