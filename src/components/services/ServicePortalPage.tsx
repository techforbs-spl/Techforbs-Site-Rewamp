import React from "react";
import "@/styles/inner-pages.css";
import PortalBgDecor from "./PortalBgDecor";
import BreadcrumbSchema from "../seo/BreadcrumbSchema";
import {
  Navbar,
  ContactSection,
  CtaBanner,
  Footer,
  SmoothScroll,
  WordPressPortalInteractions,
} from "@/components";
import type {
  HeroIconKind,
  PortalSectionData,
  PortalTitleSegments,
  ServicePortalConfig,
} from "@/data/servicePortalTypes";

function ServiceLogoBadgeIcon({ kind, size = 34 }: { kind: HeroIconKind; size?: number }) {
  const stroke = "#00e5ff";
  switch (kind) {
    case "code":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" opacity="0.7" />
        </svg>
      );
    case "cart":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="19" cy="20" r="1.5" />
          <path d="M2 3h3l2.4 11.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21 7H6" />
        </svg>
      );
    case "shopify":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    case "design":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 19 7-7 3 3-7 7-3-3z" />
          <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      );
    case "megaphone":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 11 18-5v12L3 14v-3z" />
          <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
        </svg>
      );
    case "speed":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 14 4-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" />
        </svg>
      );
    case "mail":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "mobile":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <path d="M12 18h.01" />
        </svg>
      );
    case "compass":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case "plug":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22v-5" />
          <path d="M9 8V2" />
          <path d="M15 8V2" />
          <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
        </svg>
      );
    case "layers":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
  }
}

function ModularGeoIcon({ variant }: { variant: number }) {
  const accent = "#00e5ff";
  return (
    <svg className="tf-portal-geo-icon" width="40" height="40" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect y="0" width="8.5" height={variant % 2 === 0 ? "20.2" : "8.5"} rx="1.5" fill={accent} />
      <rect x="11.7" y="0" width="8.5" height={variant === 1 ? "20.2" : "8.5"} rx="1.5" fill={accent} />
      <rect x="11.7" y="11.7" width="8.5" height="8.5" rx="4.25" fill="white" fillOpacity="0.28" />
      <rect y="23.5" width="8.5" height="8.5" rx="4.25" fill="white" fillOpacity="0.28" />
      <rect x="23.5" y="11.7" width="8.5" height="20.2" rx="1.5" fill="#585858" />
      <rect x="23.5" y="0" width="8.5" height="8.5" rx="4.25" fill="white" fillOpacity="0.28" />
      <rect x="11.4" y="23.5" width="8.5" height="8.5" rx="1.5" fill={accent} />
    </svg>
  );
}

function SolutionItemIcon({ index }: { index: number }) {
  switch (index % 4) {
    case 0:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" rx="3.5" fill="#00e5ff" />
          <path d="M13 11a5 5 0 0 1 7 7H13v-7z" fill="#ffffff" fillOpacity="0.35" />
          <circle cx="16.5" cy="14.5" r="4.5" fill="#00e5ff" fillOpacity="0.85" />
        </svg>
      );
    case 1:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="14" r="4" fill="#00e5ff" />
          <circle cx="15" cy="10" r="3" fill="#ffffff" fillOpacity="0.45" />
          <path d="M11 12l2-1.5" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="6.5" cy="6.5" r="2.2" fill="#ffffff" fillOpacity="0.4" />
          <circle cx="17.5" cy="6.5" r="2.2" fill="#00e5ff" />
          <circle cx="12" cy="12" r="2.5" fill="#00e5ff" />
          <circle cx="6.5" cy="17.5" r="2.2" fill="#00e5ff" />
          <circle cx="17.5" cy="17.5" r="2.2" fill="#ffffff" fillOpacity="0.4" />
          <path d="M8 8l8 8M16 8l-8 8" stroke="#00e5ff" strokeWidth="1.6" strokeOpacity="0.65" />
        </svg>
      );
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="4.5" height="9" rx="1.5" fill="#00e5ff" />
          <rect x="10" y="4" width="4.5" height="4.5" rx="1.5" fill="#00e5ff" />
          <rect x="15.5" y="10" width="4.5" height="10" rx="1.5" fill="#ffffff" fillOpacity="0.38" />
          <rect x="4" y="15" width="4.5" height="5" rx="2.25" fill="#ffffff" fillOpacity="0.32" />
          <rect x="10" y="10.5" width="4.5" height="9.5" rx="1.5" fill="#00e5ff" />
        </svg>
      );
  }
}

function GlowCardGeoIcon({ index }: { index: number }) {
  switch (index % 3) {
    case 0:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="2.6" fill="#00e5ff" />
          <circle cx="17" cy="17" r="2.6" fill="#00e5ff" />
          <circle cx="17" cy="7" r="2" fill="#ffffff" fillOpacity="0.35" />
          <circle cx="7" cy="17" r="2" fill="#ffffff" fillOpacity="0.35" />
          <path d="M9 9l6 6" stroke="rgba(255,255,255,0.45)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 1:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3l2.6 5.2L12 10.6 9.4 8.2 12 3z" fill="#00e5ff" />
          <path d="M12 21l2.6-5.2L12 13.4 9.4 15.8 12 21z" fill="#00e5ff" />
          <path d="M3 12l5.2-2.6L10.6 12 8.2 14.6 3 12z" fill="#ffffff" fillOpacity="0.4" />
          <path d="M21 12l-5.2-2.6L13.4 12l2.4 2.6L21 12z" fill="#ffffff" fillOpacity="0.4" />
        </svg>
      );
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="8.5" y="8.5" width="7" height="7" rx="1.6" fill="#00e5ff" />
          <path d="M5 10V6.5A1.5 1.5 0 0 1 6.5 5H10" stroke="#ffffff" strokeOpacity="0.42" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M14 5h3.5A1.5 1.5 0 0 1 19 6.5V10" stroke="#ffffff" strokeOpacity="0.42" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M19 14v3.5a1.5 1.5 0 0 1-1.5 1.5H14" stroke="#ffffff" strokeOpacity="0.42" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 19H6.5A1.5 1.5 0 0 1 5 17.5V14" stroke="#ffffff" strokeOpacity="0.42" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

function FormattedTitle({ title }: { title: PortalTitleSegments }) {
  return (
    <h2 className="tech-section-title">
      {title.prefix ? `${title.prefix} ` : ""}
      <span className="tf-portal-accent">{title.accent}</span>
      {title.suffix ? ` ${title.suffix}` : ""}
    </h2>
  );
}

function SectionHeading({ section }: { section: PortalSectionData }) {
  return (
    <div className="heading_combined">
      <div className="heading_label">
        <div className="body-smaller text-uppercase section-label">{section.kicker}</div>
      </div>
      <div className="tf-portal-head-copy">
        <FormattedTitle title={section.title} />
        <p className="tf-portal-sub">{section.subtitle}</p>
      </div>
    </div>
  );
}

function renderSectionBody(section: PortalSectionData) {
  switch (section.formation) {
    case "benefits-2x2":
      return (
        <>
          <SectionHeading section={section} />
          <div className="tf-portal-indented-body">
            <div className="grid-2col gap-24">
              {section.cards.map((card) => (
                <article key={card.num} className="benefits_item">
                  <div className="tf-portal-card-icon">
                    <span
                      style={{
                        color: "#00e5ff",
                        fontWeight: 700,
                        fontSize: "0.875rem",
                        fontFamily: "var(--font-sora), Sora, sans-serif",
                      }}
                    >
                      {card.num}
                    </span>
                  </div>
                  <h3 className="tf-portal-card-title">{card.title}</h3>
                  <p className="tf-inner-body">{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </>
      );

    case "step-table":
      return (
        <>
          <SectionHeading section={section} />
          <div className="tf-portal-indented-body">
            <div className="step-portal">
              {section.rows.map((row, idx) => (
                <div
                  key={row.step}
                  className={`step-portal_item ${idx % 2 === 0 ? "is-alt" : "is-dark"}`}
                >
                  <div className="step-portal_item-order">{row.step}</div>
                  <div className="table-sub-col">
                    <div className="tf-portal-row-title">{row.title}</div>
                    <div className="tf-portal-row-text">{row.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      );

    case "modular-geo":
      return (
        <>
          <SectionHeading section={section} />
          <div className="tf-portal-indented-body">
            <div className="grid-2col gap-40">
              {section.items.map((item, idx) => (
                <div key={item.title} className="functionality_item">
                  <ModularGeoIcon variant={idx} />
                  <div className="flex-vert gap-12">
                    <h3 className="functionality_item_heading">{item.title}</h3>
                    <p className="tf-inner-body">{item.text}</p>
                    <div className="graient-text-block">
                      <strong>Business value:</strong> {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      );

    case "split-mini-grid":
      return (
        <div className="tf-portal-split-4">
          <div className="tf-portal-split-head">
            <div className="heading_label">
              <div className="body-smaller text-uppercase section-label">{section.kicker}</div>
            </div>
            <div className="tf-portal-head-copy">
              <FormattedTitle title={section.title} />
              <p className="tf-portal-sub">{section.subtitle}</p>
            </div>
          </div>
          <div className="tf-portal-mini-grid">
            {section.cards.map((card) => (
              <article key={card.title} className="tf-portal-mini-card">
                <div className="tf-portal-mini-dash" aria-hidden="true" />
                <h3 className="tf-inner-h3">{card.title}</h3>
                <p className="tf-inner-body" style={{ fontSize: "0.9rem" }}>
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      );

    case "comparison-table":
      return (
        <>
          <SectionHeading section={section} />
          <div className="tf-portal-indented-body">
            <div className="tf-portal-table-wrap">
              <table className="tf-portal-table">
                <thead>
                  <tr>
                    <th aria-label={section.kicker} />
                    <th>{section.baselineHeader}</th>
                    <th>{section.targetHeader}</th>
                  </tr>
                </thead>
                <tbody>
                  {section.rows.map((row) => (
                    <tr key={row.dim}>
                      <td className="tf-portal-table-dim">{row.dim}</td>
                      <td className="tf-portal-table-bad">{row.baseline}</td>
                      <td className="tf-portal-table-good-cell">
                        <div className="tf-portal-table-good">
                          <span className="tf-portal-check-badge" aria-hidden="true">
                            <svg
                              width="12"
                              height="12"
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
                          <span>{row.target}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      );

    case "sticky-solutions":
      return (
        <div className="solutions">
          <div className="solutions__left">
            <div className="tf-portal-split-head">
              <div className="heading_label">
                <div className="body-smaller text-uppercase section-label">{section.kicker}</div>
              </div>
              <div className="tf-portal-head-copy">
                <FormattedTitle title={section.title} />
                <p className="tf-portal-sub">{section.subtitle}</p>
                <p className="tf-portal-sub">{section.secondaryParagraph}</p>
              </div>
            </div>
          </div>
          <div className="solutions__right">
            {section.items.map((item, idx) => (
              <div key={item.title} className="service-item">
                <div className="service-item_icom">
                  <SolutionItemIcon index={idx} />
                </div>
                <div className="tf-portal-service-copy">
                  <h3 className="heading-style-h3-24">{item.title}</h3>
                  <p className="tf-inner-body">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "editorial-tracks":
      return (
        <>
          <SectionHeading section={section} />
          <div className="tf-portal-indented-body">
            <div className="tf-portal-tracks-grid">
              {section.tracks.map((track, idx) => (
                <article key={track.title} className="tf-portal-track-card">
                  <div className="tf-portal-track-ico-box" aria-hidden="true">
                    <GlowCardGeoIcon index={idx} />
                  </div>
                  <div className="tf-portal-track-body">
                    <h3 className="tf-portal-card-title" style={{ marginBottom: 0 }}>
                      {track.title}
                    </h3>
                    <p>{track.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </>
      );

    case "check-split":
      return (
        <div className="tf-portal-checksplit">
          <div className="tf-portal-checksplit-left">
            <div className="tf-portal-split-head">
              <div className="heading_label">
                <div className="body-smaller text-uppercase section-label">{section.kicker}</div>
              </div>
              <div className="tf-portal-head-copy">
                <FormattedTitle title={section.title} />
                <p className="tf-portal-sub">{section.subtitle}</p>
              </div>
            </div>
          </div>
          <div className="tf-portal-checksplit-list">
            {section.items.map((item) => (
              <div key={item.title} className="tf-portal-checksplit-item">
                <span className="tf-portal-checksplit-badge" aria-hidden="true">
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
                <div className="tf-portal-checksplit-copy">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "ledger-rows":
      return (
        <>
          <SectionHeading section={section} />
          <div className="tf-portal-indented-body">
            <div className="tf-portal-ledger">
              {section.rows.map((row) => (
                <div key={row.idx} className="tf-portal-ledger-row">
                  <div className="tf-portal-ledger-idx">{row.idx}</div>
                  <div className="tf-portal-row-title">{row.title}</div>
                  <div className="tf-portal-row-text">{row.text}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      );
  }
}

const SERVICE_BREADCRUMB_LABELS: Record<string, string> = {
  "web-development": "Web Development",
  "it-consultation": "IT Consultation",
  "api-integrations": "API Integrations",
  "custom-software": "Custom Software",
  "ecommerce-development": "E-commerce Development",
  "shopify-services": "Shopify Services",
  "ui-ux-design": "UI/UX Design",
  "digital-marketing": "Digital Marketing",
  "website-optimization": "Website Optimization",
  "email-marketing": "Email Marketing",
  "mobile-development": "Mobile Development",
  "ai-automation": "AI & Automation",
};

/**
 * Modular Portal-Style Inner Service Page renderer matching `/services/wordpress-services`.
 */
export default function ServicePortalPage({ config }: { config: ServicePortalConfig }) {
  const serviceLabel =
    SERVICE_BREADCRUMB_LABELS[config.slug] ||
    `${config.hero.kickerTop} ${config.hero.kickerBottom}`.trim();

  return (
    <SmoothScroll>
      <div className="tf-wp-portal-page">
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: serviceLabel, path: `/services/${config.slug}` },
          ]}
        />
        <Navbar />
        <WordPressPortalInteractions />

        <main>
          {/* HERO SECTION */}
          <section className="services-hero">
            <div className="tech-hero-gradient" />

            <div className="service-hero-inner">
              <div className="tf-portal-hero-grid">
                <div className="tf-portal-hero-copy">
                  <div className="service_logo">
                    <ServiceLogoBadgeIcon kind={config.hero.icon} />
                    <span className="tf-portal-hero-kicker">
                      {config.hero.kickerTop} {config.hero.kickerBottom}
                    </span>
                  </div>

                  <h1 className="service-hero-title">
                      {config.hero.titlePrefix ? `${config.hero.titlePrefix} ` : ""}
                      <span className="tf-hero-circled-word">
                        {config.hero.circledWord}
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
                      {config.hero.titleSuffix}
                    </h1>

                    <p className="service-hero__content-text">{config.hero.description}</p>

                  <div className="tf-hero-btn-wrap">
                    <a href="#contact-section" className="tf-hero-outline-btn">
                      {config.hero.ctaLabel ?? "Discuss project"}
                    </a>
                  </div>
                </div>

                {/* Connected Architecture Stage */}
                <div className="tf-hero-stage" aria-hidden="true">
                  <svg
                    className="tf-hero-stage-traces"
                    viewBox="0 0 680 480"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M244 58V108Q244 118 254 118H295M404 54V112M625 60V108Q625 118 615 118H560M118 104H162Q172 104 172 114V162M78 242H172M114 374H158Q168 374 168 364V330M266 364V414M538 364V414"
                      stroke="rgba(255, 255, 255, 0.16)"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                    <circle cx="244" cy="96" r="2.5" fill="#00d2ff" />
                    <circle cx="404" cy="94" r="2.5" fill="#00d2ff" />
                    <circle cx="595" cy="118" r="2.5" fill="#0077ff" />
                    <circle cx="148" cy="104" r="2.5" fill="#00d2ff" />
                    <circle cx="132" cy="242" r="2.5" fill="#0077ff" />
                    <circle cx="168" cy="350" r="2.5" fill="#00d2ff" />
                    <circle cx="266" cy="388" r="2.5" fill="#00d2ff" />
                    <circle cx="538" cy="388" r="2.5" fill="#0077ff" />
                  </svg>

                  <div className="tf-hero-stage-node is-sq n-top-1">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.62)" strokeWidth="1.7">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="tf-hero-stage-node is-sq n-top-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.62)" strokeWidth="1.7">
                      <circle cx="9" cy="8" r="3" />
                      <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" />
                      <circle cx="16.5" cy="9.5" r="2.3" />
                      <path d="M16.5 14c2.4 0 4.5 1.5 4.5 4" />
                    </svg>
                  </div>
                  <div className="tf-hero-stage-node is-sq n-top-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.68)" strokeWidth="1.7">
                      <circle cx="12" cy="7.5" r="3.2" />
                      <path d="M5.5 19.5c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5" />
                    </svg>
                  </div>

                  <div className="tf-hero-stage-node is-mini-ui n-left-1">
                    <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <span style={{ width: "0.9rem", height: "0.9rem", borderRadius: "999px", background: "rgba(0,210,255,0.3)" }} />
                      <span className="tf-hero-win-line" style={{ width: "55%" }} />
                    </div>
                    <div className="tf-hero-win-line" style={{ width: "92%" }} />
                    <div className="tf-hero-win-line is-dim" style={{ width: "74%" }} />
                    <div className="tf-hero-win-line is-dim" style={{ width: "60%" }} />
                  </div>

                  <div className="tf-hero-stage-node is-mini-ui n-left-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00d2ff" strokeWidth="1.8">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                    <div className="tf-hero-win-line" style={{ width: "90%" }} />
                    <div className="tf-hero-win-line is-dim" style={{ width: "70%" }} />
                    <div className="tf-hero-win-line is-dim" style={{ width: "80%" }} />
                  </div>

                  <div className="tf-hero-stage-node is-phone n-left-3">
                    <span style={{ width: "1rem", height: "0.18rem", borderRadius: "999px", background: "rgba(255,255,255,0.22)" }} />
                    <div style={{ width: "100%", height: "1.95rem", borderRadius: "0.3rem", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.7">
                        <rect x="4" y="6" width="16" height="12" rx="2" />
                        <path d="M9 6V4h6v2" />
                      </svg>
                    </div>
                    <span style={{ width: "0.5rem", height: "0.18rem", borderRadius: "999px", background: "#00d2ff" }} />
                  </div>

                  <div className="tf-hero-stage-node is-sq n-bot-1">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.72)" strokeWidth="1.65">
                      <path d="M12 21s7-3.5 7-9V5.5L12 3 5 5.5V12c0 5.5 7 9 7 9z" />
                      <rect x="9.5" y="10.5" width="5" height="4.5" rx="1" stroke="#00d2ff" />
                      <path d="M10.5 10.5V9a1.5 1.5 0 0 1 3 0v1.5" stroke="#00d2ff" />
                    </svg>
                  </div>
                  <div className="tf-hero-stage-node is-sq n-bot-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.68)" strokeWidth="1.65">
                      <circle cx="12" cy="12" r="2.4" stroke="#00d2ff" />
                      <circle cx="5.5" cy="7.5" r="2" />
                      <circle cx="18.5" cy="7.5" r="2" />
                      <circle cx="5.5" cy="16.5" r="2" />
                      <circle cx="18.5" cy="16.5" r="2" />
                      <path d="M7.3 8.8l3 2M16.7 8.8l-3 2M7.3 15.2l3-2M16.7 15.2l-3-2" />
                    </svg>
                  </div>

                  <div className="tf-hero-window">
                    <div className="tf-hero-win-bar">
                      <div className="tf-hero-win-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="tf-hero-win-search">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2">
                          <circle cx="11" cy="11" r="7" />
                          <path d="M21 21l-4-4" />
                        </svg>
                        <span className="tf-hero-win-search-bar" />
                      </div>
                    </div>

                    <div className="tf-hero-win-main-grid">
                      <div className="tf-hero-win-side">
                        <div className="tf-hero-win-avatar">
                          <ServiceLogoBadgeIcon kind={config.hero.icon} size={13} />
                        </div>
                        <span style={{ width: "0.95rem", height: "0.95rem", borderRadius: "0.25rem", background: "rgba(255,255,255,0.08)" }} />
                        <span style={{ width: "0.95rem", height: "0.95rem", borderRadius: "0.25rem", background: "rgba(255,255,255,0.05)" }} />
                        <span style={{ width: "0.95rem", height: "0.95rem", borderRadius: "0.25rem", background: "rgba(0,163,255,0.22)" }} />
                        <span style={{ width: "0.95rem", height: "0.95rem", borderRadius: "0.25rem", background: "rgba(255,255,255,0.05)" }} />
                      </div>

                      <div className="tf-hero-win-center">
                        <div className="tf-hero-win-cards">
                          {[0, 1, 2, 3, 4, 5].map((tile) => (
                            <div key={tile} className="tf-hero-win-tile">
                              <div className="tf-hero-win-tile-ico">
                                <span
                                  style={{
                                    width: "0.55rem",
                                    height: "0.55rem",
                                    borderRadius: tile % 2 === 0 ? "0.15rem" : "999px",
                                    background: tile % 3 === 0 ? "#00d2ff" : "rgba(255,255,255,0.45)",
                                  }}
                                />
                              </div>
                              <div className="tf-hero-win-tile-lines">
                                <span className="tf-hero-win-line" style={{ width: "86%" }} />
                                <span className="tf-hero-win-line is-dim" style={{ width: "58%" }} />
                                <div className="tf-hero-win-stars">
                                  <span />
                                  <span />
                                  <span />
                                  <span />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="tf-hero-win-flow">
                          <span className="tf-hero-flow-node is-active">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#00d2ff" strokeWidth="2.2">
                              <rect x="4" y="4" width="16" height="16" rx="2" />
                            </svg>
                          </span>
                          <span className="tf-hero-flow-arrow">→</span>
                          <span className="tf-hero-flow-node">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.2">
                              <circle cx="11" cy="11" r="6" />
                              <path d="M20 20l-3.5-3.5" />
                            </svg>
                          </span>
                          <span className="tf-hero-flow-arrow">→</span>
                          <span className="tf-hero-flow-node">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.2">
                              <polyline points="16 18 22 12 16 6" />
                              <polyline points="8 6 2 12 8 18" />
                            </svg>
                          </span>
                          <span className="tf-hero-flow-arrow">→</span>
                          <span className="tf-hero-flow-node is-active">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#00d2ff" strokeWidth="2.5">
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          </span>
                        </div>
                      </div>

                      <div className="tf-hero-win-metrics">
                        <div className="tf-hero-metric-card">
                          <svg width="100%" height="26" viewBox="0 0 80 26" fill="none">
                            <path
                              d="M2 22 C16 20, 24 10, 36 14 C48 18, 58 6, 78 4"
                              stroke="#00d2ff"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                        <div className="tf-hero-metric-card">
                          <svg width="34" height="34" viewBox="0 0 36 36">
                            <circle cx="18" cy="18" r="13" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4.5" />
                            <circle
                              cx="18"
                              cy="18"
                              r="13"
                              fill="none"
                              stroke="#00d2ff"
                              strokeWidth="4.5"
                              strokeDasharray="58 24"
                              strokeLinecap="round"
                              transform="rotate(-90 18 18)"
                            />
                          </svg>
                        </div>
                        <div className="tf-hero-metric-card">
                          <div className="tf-hero-win-bars">
                            <span style={{ height: "42%" }} />
                            <span className="is-accent" style={{ height: "72%" }} />
                            <span style={{ height: "54%" }} />
                            <span className="is-accent" style={{ height: "90%" }} />
                            <span style={{ height: "64%" }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* DYNAMIC CONTENT SECTIONS (STRICTLY ALTERNATING DARK / GRAY BANDS) */}
          {config.sections.map((section, idx) => {
            const isGrayBand = idx % 2 === 1;
            const hasCircuitDecor = section.formation === "benefits-2x2";
            const inner = (
              <>
                <div className="spacer-120" />
                <div className="container-1116">{renderSectionBody(section)}</div>
                <div className="spacer-120" />
              </>
            );

            if (isGrayBand) {
              return (
                <section key={section.id} id={section.id} className="section-gray">
                  <div className="wrapper-gray">{inner}</div>
                </section>
              );
            }

            return (
              <section
                key={section.id}
                id={section.id}
                className={hasCircuitDecor ? "tf-portal-section-rel" : undefined}
              >
                {hasCircuitDecor && <PortalBgDecor mirror={section.decorMirror} />}
                {inner}
              </section>
            );
          })}

          {/* SHARED CTA BANNER + CONTACT + MARQUEE + FOOTER */}
          <section className="tf-portal-cta-wrap">
            <div className="tech-main-inner-wider v2">
              <div className="w100">
                <CtaBanner
                  titlePrefix={config.bottomCta.prefix}
                  titleAccent={config.bottomCta.accent}
                  title={config.bottomCta.suffix ?? ""}
                />
              </div>
            </div>
          </section>

          <ContactSection />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
