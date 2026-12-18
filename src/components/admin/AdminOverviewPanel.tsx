"use client";

import React from "react";
import Link from "next/link";
import type { SiteCmsConfig, SiteCmsSectionKey } from "@/data/siteCmsDefaults";
import type { PortfolioShowcaseItem } from "@/data/siteData";
import {
  getRoleDisplayLabel,
  hasAdminPermission,
  type AdminPermissionKey,
  type AdminSessionSummary,
} from "@/lib/adminPermissions";

export interface OverviewSectionItem {
  key: SiteCmsSectionKey;
  code: string;
  label: string;
  summary: string;
  visible: boolean;
}

interface AdminOverviewPanelProps {
  session: AdminSessionSummary | null;
  cms: SiteCmsConfig;
  portfolioItems: PortfolioShowcaseItem[];
  blogStats: {
    total: number;
    published: number;
    drafts: number;
  };
  usersCount: number;
  dataSource: "mysql" | "file" | "default";
  databaseConfigured?: boolean;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  onOpenSection: (key: SiteCmsSectionKey) => void;
  onOpenPortfolioGrid: () => void;
  onOpenPortfolioCard: (cardId: string | "new") => void;
  onOpenBlog: (mode: "directory" | "auto-generate" | "editor") => void;
  onOpenPdfVault: () => void;
  onOpenAccounts: () => void;
}

function summarizeSection(cms: SiteCmsConfig, key: SiteCmsSectionKey): {
  summary: string;
  visible: boolean;
} {
  if (key === "navbar") {
    return {
      summary: `${cms.navbar.items.length} nav items · "${cms.navbar.cta.label}" CTA`,
      visible: cms.navbar.visible,
    };
  }
  if (key === "footer") {
    return {
      summary: `${cms.footer.column1Links.length + cms.footer.column2Links.length + cms.footer.legalLinks.length} links · ${cms.footer.addressLine.slice(0, 36)}`,
      visible: cms.footer.visible,
    };
  }
  switch (key) {
    case "home.hero":
      return {
        summary: `${cms.home.hero.word1} ${cms.home.hero.word2} ${cms.home.hero.word3} (${cms.home.hero.rotatingWords.length} cycling words)`,
        visible: cms.home.hero.visible,
      };
    case "home.buildFor":
      return {
        summary: `${cms.home.buildFor.cards.length} audience cards · "${cms.home.buildFor.label}"`,
        visible: cms.home.buildFor.visible,
      };
    case "home.brandLogos":
      return {
        summary: `${cms.home.brandLogos.logos.length} partner brand logos`,
        visible: cms.home.brandLogos.visible,
      };
    case "home.customers":
      return {
        summary: `${cms.home.customers.cards.length} customer highlight cards`,
        visible: cms.home.customers.visible,
      };
    case "home.solutions":
      return {
        summary: `${cms.home.solutions.categories.length} capabilities & services`,
        visible: cms.home.solutions.visible,
      };
    case "home.portfolio":
      return {
        summary: `"${cms.home.portfolio.headingPrefix} ${cms.home.portfolio.headingHighlight}"`,
        visible: cms.home.portfolio.visible,
      };
    case "home.testimonials":
      return {
        summary: `${cms.home.testimonials.items.length} client testimonials`,
        visible: cms.home.testimonials.visible,
      };
    case "home.team":
      return {
        summary: `${cms.home.team.images.length} team slides & portraits`,
        visible: cms.home.team.visible,
      };
    case "home.faq":
      return {
        summary: `${cms.home.faq.items.length} questions & answers`,
        visible: cms.home.faq.visible,
      };
    case "home.contact":
      return {
        summary: `${cms.home.contact.phone} · ${cms.home.contact.email}`,
        visible: cms.home.contact.visible,
      };
  }
}

const ALL_SITE_SECTION_DEFS: ReadonlyArray<{
  key: SiteCmsSectionKey;
  code: string;
  label: string;
}> = [
  { key: "navbar", code: "NAV", label: "Navbar Header" },
  { key: "home.hero", code: "01", label: "Hero Stage" },
  { key: "home.buildFor", code: "02", label: "Who We Build For" },
  { key: "home.brandLogos", code: "03", label: "Brand Logos" },
  { key: "home.customers", code: "04", label: "Our Customers" },
  { key: "home.solutions", code: "05", label: "What We Do" },
  { key: "home.portfolio", code: "06", label: "Portfolio Intro" },
  { key: "home.testimonials", code: "07", label: "Testimonials" },
  { key: "home.team", code: "08", label: "Our Team" },
  { key: "home.faq", code: "09", label: "FAQ Accordion" },
  { key: "home.contact", code: "10", label: "Contact Us" },
  { key: "footer", code: "FTR", label: "Footer" },
];

export default function AdminOverviewPanel({
  session,
  cms,
  portfolioItems,
  blogStats,
  usersCount,
  dataSource,
  databaseConfigured = false,
  searchQuery,
  onSearchQueryChange,
  onOpenSection,
  onOpenPortfolioGrid,
  onOpenPortfolioCard,
  onOpenBlog,
  onOpenPdfVault,
  onOpenAccounts,
}: AdminOverviewPanelProps) {
  const can = (perm: AdminPermissionKey) => hasAdminPermission(session, perm);

  const permittedSections: OverviewSectionItem[] = ALL_SITE_SECTION_DEFS.filter((def) =>
    can(def.key)
  ).map((def) => {
    const meta = summarizeSection(cms, def.key);
    return {
      key: def.key,
      code: def.code,
      label: def.label,
      summary: meta.summary,
      visible: meta.visible,
    };
  });

  const q = searchQuery.trim().toLowerCase();
  const visibleSections = q
    ? permittedSections.filter(
        (s) =>
          s.label.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q)
      )
    : permittedSections;

  const publishedSections = permittedSections.filter((s) => s.visible).length;
  const publishedCards = portfolioItems.filter((p) => p.visible !== false).length;

  return (
    <div className="tf-dash-wrap">
      {/* HERO COMMAND HEADER */}
      <section className="tf-dash-hero">
        <div className="tf-dash-hero-text">
          <div className="tf-dash-hero-badges">
            <span className="tf-adm-role-pill">
              {session ? getRoleDisplayLabel(session.role) : "Admin"}
            </span>
            <span className="tf-dash-sync-badge">
              <span className="tf-adm-db-dot" />
              {dataSource === "mysql"
                ? "Hostinger MySQL Live"
                : databaseConfigured
                  ? "MySQL Configured"
                  : "Synced Studio"}
            </span>
          </div>
          <h2 className="tf-dash-hero-title">
            Welcome back, {session?.displayName || "Admin"}
          </h2>
          <p className="tf-dash-hero-sub">
            Pick any tool, website section, brand case study, or blog workflow below to update
            TechForbs.com cleanly — no code edits required.
          </p>
        </div>

        <div className="tf-dash-hero-actions">
          <div className="tf-dash-search-box">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Jump to any section (e.g. Hero, FAQ, Footer)..."
              aria-label="Filter dashboard sections"
            />
          </div>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="tf-adm-btn-secondary"
          >
            Preview Live Site ↗
          </Link>
        </div>
      </section>

      {/* INTERACTIVE MODULE KPI LAUNCHERS */}
      <section className="tf-dash-kpi-grid" aria-label="Workspace Modules">
        {permittedSections.length > 0 && (
          <button
            type="button"
            className="tf-dash-kpi-card"
            onClick={() => onOpenSection(permittedSections[0].key)}
          >
            <div className="tf-dash-kpi-head">
              <span className="tf-dash-kpi-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 10h18" />
                </svg>
              </span>
              <span className="tf-dash-kpi-arrow">Open Editor →</span>
            </div>
            <div className="tf-dash-kpi-val">
              {publishedSections} / {permittedSections.length}
            </div>
            <div className="tf-dash-kpi-label">Website Sections Live</div>
            <div className="tf-dash-kpi-sub">
              Edit Navbar, Home blocks &amp; Footer text or images
            </div>
          </button>
        )}

        {can("portfolio.manage") && (
          <button
            type="button"
            className="tf-dash-kpi-card"
            onClick={onOpenPortfolioGrid}
          >
            <div className="tf-dash-kpi-head">
              <span className="tf-dash-kpi-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
              </span>
              <span className="tf-dash-kpi-arrow">Browse Cards →</span>
            </div>
            <div className="tf-dash-kpi-val">{portfolioItems.length}</div>
            <div className="tf-dash-kpi-label">
              Portfolio Brands ({publishedCards} live)
            </div>
            <div className="tf-dash-kpi-sub">
              Manage showcase cards &amp; More Details case studies
            </div>
          </button>
        )}

        {can("blog.manage") && (
          <button
            type="button"
            className="tf-dash-kpi-card"
            onClick={() => onOpenBlog("directory")}
          >
            <div className="tf-dash-kpi-head">
              <span className="tf-dash-kpi-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6h16M4 12h16M4 18h10" />
                </svg>
              </span>
              <span className="tf-dash-kpi-arrow">Open Blog Studio →</span>
            </div>
            <div className="tf-dash-kpi-val">{blogStats.total}</div>
            <div className="tf-dash-kpi-label">
              Blog Articles ({blogStats.published} live · {blogStats.drafts} drafts)
            </div>
            <div className="tf-dash-kpi-sub">
              Auto-generate researched posts, compose &amp; SEO preview
            </div>
          </button>
        )}

        {session?.isMaster && (
          <button
            type="button"
            className="tf-dash-kpi-card"
            onClick={onOpenAccounts}
          >
            <div className="tf-dash-kpi-head">
              <span className="tf-dash-kpi-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <span className="tf-dash-kpi-arrow">Manage Roles →</span>
            </div>
            <div className="tf-dash-kpi-val">{usersCount + 1}</div>
            <div className="tf-dash-kpi-label">Team Accounts &amp; Roles</div>
            <div className="tf-dash-kpi-sub">
              Create logins &amp; control exact section permissions
            </div>
          </button>
        )}
      </section>

      {/* QUICK ACTION LAUNCHER STRIP */}
      <section className="tf-dash-quickbar" aria-label="Quick Actions">
        <span className="tf-dash-quickbar-label">Quick Actions</span>
        <div className="tf-dash-quickbar-btns">
          {can("blog.manage") && (
            <>
              <button
                type="button"
                className="tf-adm-btn-primary tf-adm-is-sm"
                onClick={() => onOpenBlog("auto-generate")}
              >
                ✨ Auto-Generate Blog Post
              </button>
              <button
                type="button"
                className="tf-adm-btn-secondary tf-adm-is-sm"
                onClick={() => onOpenBlog("editor")}
              >
                + Write New Article
              </button>
            </>
          )}
          {can("portfolio.manage") && (
            <button
              type="button"
              className="tf-adm-btn-secondary tf-adm-is-sm"
              onClick={() => onOpenPortfolioCard("new")}
            >
              + Add Portfolio Brand
            </button>
          )}
          {session?.isMaster && (
            <button
              type="button"
              className="tf-adm-btn-brass tf-adm-is-sm"
              onClick={onOpenAccounts}
            >
              + Create Team Account
            </button>
          )}
          {can("portfolio.pdf") && (
            <button
              type="button"
              className="tf-adm-btn-ghost tf-adm-is-sm"
              onClick={onOpenPdfVault}
            >
              Rotate Portfolio PDF Link
            </button>
          )}
        </div>
      </section>

      {/* VISUAL WEBSITE CONTENT MAP */}
      {permittedSections.length > 0 && (
        <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className="tf-dash-section-head">
            <div>
              <h3 className="tf-adm-card-title" style={{ fontSize: "16px" }}>
                Website Sections Visual Map
              </h3>
              <p className="tf-adm-card-sub">
                Click any section tile below to edit its headlines, copy, images, or visibility.
              </p>
            </div>
            <span className="tf-adm-hint">
              Showing {visibleSections.length} of {permittedSections.length} section(s)
            </span>
          </div>

          {visibleSections.length === 0 ? (
            <div className="tf-adm-card">
              <p className="tf-adm-hint" style={{ margin: 0 }}>
                No sections match &ldquo;{searchQuery}&rdquo;. Try clearing your search filter.
              </p>
            </div>
          ) : (
            <div className="tf-dash-sitemap-grid">
              {visibleSections.map((sec) => (
                <button
                  key={sec.key}
                  type="button"
                  onClick={() => onOpenSection(sec.key)}
                  className="tf-dash-site-tile"
                >
                  <div className="tf-dash-tile-top">
                    <span className="tf-dash-tile-code">{sec.code}</span>
                    <span
                      className={`tf-dash-vis-tag ${sec.visible ? "is-live" : "is-hidden"}`}
                    >
                      {sec.visible ? "● Published" : "● Hidden"}
                    </span>
                  </div>
                  <div className="tf-dash-tile-title">{sec.label}</div>
                  <div className="tf-dash-tile-summary">{sec.summary}</div>
                  <div className="tf-dash-tile-foot">Click to edit section →</div>
                </button>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
