"use client";

import React from "react";
import type { BlogPost } from "@/data/blogPosts";
import type { SiteCmsConfig, SiteCmsSectionKey } from "@/data/siteCmsDefaults";
import type { PortfolioShowcaseItem } from "@/data/siteData";
import {
  getRoleDisplayLabel,
  hasAdminPermission,
  type AdminPermissionKey,
  type AdminSessionSummary,
} from "@/lib/adminPermissions";

interface AdminOverviewPanelProps {
  session: AdminSessionSummary | null;
  cms: SiteCmsConfig;
  portfolioItems: PortfolioShowcaseItem[];
  blogPosts: BlogPost[];
  blogStats: {
    total: number;
    published: number;
    drafts: number;
  };
  usersCount: number;
  dataSource: "mysql" | "file" | "default";
  databaseConfigured?: boolean;
  onOpenSection: (key: SiteCmsSectionKey) => void;
  onOpenPortfolioGrid: () => void;
  onOpenPortfolioCard: (cardId: string | "new", tab?: "card" | "details") => void;
  onOpenBlog: (mode: "directory" | "auto-generate" | "editor") => void;
  onOpenBlogPost: (post: BlogPost) => void;
  onOpenPdfVault: () => void;
  onOpenAccounts: () => void;
}

function summarizeSection(cms: SiteCmsConfig, key: SiteCmsSectionKey): {
  summary: string;
  visible: boolean;
} {
  if (key === "navbar") {
    return {
      summary: `${cms.navbar.items.length} links · "${cms.navbar.cta.label}"`,
      visible: cms.navbar.visible,
    };
  }
  if (key === "footer") {
    return {
      summary: `${cms.footer.column1Links.length + cms.footer.column2Links.length + cms.footer.legalLinks.length} links`,
      visible: cms.footer.visible,
    };
  }
  switch (key) {
    case "home.hero":
      return {
        summary: `${cms.home.hero.word1} ${cms.home.hero.word2} ${cms.home.hero.word3}`,
        visible: cms.home.hero.visible,
      };
    case "home.buildFor":
      return { summary: `${cms.home.buildFor.cards.length} cards`, visible: cms.home.buildFor.visible };
    case "home.brandLogos":
      return { summary: `${cms.home.brandLogos.logos.length} partner logos`, visible: cms.home.brandLogos.visible };
    case "home.customers":
      return { summary: `${cms.home.customers.cards.length} customer stories`, visible: cms.home.customers.visible };
    case "home.solutions":
      return { summary: `${cms.home.solutions.categories.length} capabilities`, visible: cms.home.solutions.visible };
    case "home.portfolio":
      return {
        summary: `${cms.home.portfolio.headingPrefix} ${cms.home.portfolio.headingHighlight}`.trim(),
        visible: cms.home.portfolio.visible,
      };
    case "home.testimonials":
      return { summary: `${cms.home.testimonials.items.length} reviews`, visible: cms.home.testimonials.visible };
    case "home.team":
      return { summary: `${cms.home.team.images.length} portraits`, visible: cms.home.team.visible };
    case "home.faq":
      return { summary: `${cms.home.faq.items.length} questions`, visible: cms.home.faq.visible };
    case "home.contact":
      return { summary: cms.home.contact.phone, visible: cms.home.contact.visible };
  }
}

const SITE_SECTIONS: ReadonlyArray<{
  key: SiteCmsSectionKey;
  code: string;
  label: string;
}> = [
  { key: "navbar", code: "NAV", label: "Navbar" },
  { key: "home.hero", code: "01", label: "Hero Stage" },
  { key: "home.buildFor", code: "02", label: "Who We Build For" },
  { key: "home.brandLogos", code: "03", label: "Brand Logos" },
  { key: "home.customers", code: "04", label: "Our Customers" },
  { key: "home.solutions", code: "05", label: "What We Do" },
  { key: "home.portfolio", code: "06", label: "Portfolio Header" },
  { key: "home.testimonials", code: "07", label: "Testimonials" },
  { key: "home.team", code: "08", label: "Our Team" },
  { key: "home.faq", code: "09", label: "FAQ" },
  { key: "home.contact", code: "10", label: "Contact Us" },
  { key: "footer", code: "FTR", label: "Footer" },
];

export default function AdminOverviewPanel({
  session,
  cms,
  portfolioItems,
  blogPosts,
  blogStats,
  usersCount,
  dataSource,
  databaseConfigured = false,
  onOpenSection,
  onOpenPortfolioGrid,
  onOpenPortfolioCard,
  onOpenBlog,
  onOpenBlogPost,
  onOpenPdfVault,
  onOpenAccounts,
}: AdminOverviewPanelProps) {
  const can = (perm: AdminPermissionKey) => hasAdminPermission(session, perm);

  const permittedSections = SITE_SECTIONS.filter((def) => can(def.key)).map((def) => ({
    ...def,
    ...summarizeSection(cms, def.key),
  }));

  const publishedSections = permittedSections.filter((s) => s.visible).length;

  return (
    <div className="tf-studio-dash">
      {/* EDITORIAL WELCOME & QUICK ACTIONS */}
      <div className="tf-studio-welcome">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <span className="tf-adm-role-pill">
              {session ? getRoleDisplayLabel(session.role) : "Admin"}
            </span>
            <span className="tf-studio-sync-pill">
              <span className="tf-adm-db-dot" />
              {dataSource === "mysql"
                ? "Hostinger MySQL Live"
                : databaseConfigured
                  ? "MySQL Configured"
                  : "Local Sync"}
            </span>
          </div>
          <h2 className="tf-studio-welcome-title">
            Welcome back, {session?.displayName || "Admin"}
          </h2>
        </div>

        <div className="tf-studio-quick-pills">
          {can("blog.manage") && (
            <>
              <button
                type="button"
                className="tf-adm-btn-primary tf-adm-is-sm"
                onClick={() => onOpenBlog("auto-generate")}
              >
                ✨ Auto-Generate Post
              </button>
              <button
                type="button"
                className="tf-adm-btn-secondary tf-adm-is-sm"
                onClick={() => onOpenBlog("editor")}
              >
                + Write Article
              </button>
            </>
          )}
          {can("portfolio.manage") && (
            <button
              type="button"
              className="tf-adm-btn-secondary tf-adm-is-sm"
              onClick={() => onOpenPortfolioCard("new", "card")}
            >
              + Add Brand
            </button>
          )}
          {session?.isMaster && (
            <button
              type="button"
              className="tf-adm-btn-brass tf-adm-is-sm"
              onClick={onOpenAccounts}
            >
              + New Account
            </button>
          )}
          {can("portfolio.pdf") && (
            <button
              type="button"
              className="tf-adm-btn-ghost tf-adm-is-sm"
              onClick={onOpenPdfVault}
            >
              PDF Link
            </button>
          )}
        </div>
      </div>

      {/* UNIFIED STAT RIBBON (No Separate Boxy Cards) */}
      <div className="tf-studio-ribbon" role="region" aria-label="Workspace Summary">
        {permittedSections.length > 0 && (
          <button
            type="button"
            className="tf-studio-metric"
            onClick={() => onOpenSection(permittedSections[0].key)}
          >
            <span className="tf-studio-metric-num">
              {publishedSections}/{permittedSections.length}
            </span>
            <span className="tf-studio-metric-label">Site Sections Live</span>
            <span className="tf-studio-metric-link">Edit Sections →</span>
          </button>
        )}

        {can("portfolio.manage") && (
          <button
            type="button"
            className="tf-studio-metric"
            onClick={onOpenPortfolioGrid}
          >
            <span className="tf-studio-metric-num">{portfolioItems.length}</span>
            <span className="tf-studio-metric-label">Portfolio Brands</span>
            <span className="tf-studio-metric-link">Open Gallery →</span>
          </button>
        )}

        {can("blog.manage") && (
          <button
            type="button"
            className="tf-studio-metric"
            onClick={() => onOpenBlog("directory")}
          >
            <span className="tf-studio-metric-num">{blogStats.total}</span>
            <span className="tf-studio-metric-label">
              Articles ({blogStats.published} live)
            </span>
            <span className="tf-studio-metric-link">Open Blog Studio →</span>
          </button>
        )}

        {session?.isMaster && (
          <button
            type="button"
            className="tf-studio-metric"
            onClick={onOpenAccounts}
          >
            <span className="tf-studio-metric-num">{usersCount + 1}</span>
            <span className="tf-studio-metric-label">Team Accounts</span>
            <span className="tf-studio-metric-link">Manage Access →</span>
          </button>
        )}
      </div>

      {/* ASYMMETRIC SPLIT WORKSPACE: HAIRLINE INDEX LEFT + SPOTLIGHT FEEDS RIGHT */}
      <div className="tf-studio-split">
        {permittedSections.length > 0 && (
          <div>
            <div className="tf-studio-col-head">
              <h3 className="tf-studio-col-title">Website Structure</h3>
              <span className="tf-adm-hint">{permittedSections.length} sections</span>
            </div>

            <div className="tf-studio-index-list">
              {permittedSections.map((sec) => (
                <button
                  key={sec.key}
                  type="button"
                  onClick={() => onOpenSection(sec.key)}
                  className="tf-studio-index-row"
                >
                  <span className="tf-studio-code-tag">{sec.code}</span>
                  <span className="tf-studio-row-name">{sec.label}</span>
                  <span className="tf-studio-row-preview">{sec.summary}</span>
                  <span className="tf-studio-row-right">
                    <span className={`tf-dash-vis-tag ${sec.visible ? "is-live" : "is-hidden"}`}>
                      {sec.visible ? "Live" : "Hidden"}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {(can("portfolio.manage") || can("blog.manage")) && (
          <div className="tf-studio-side-stack">
            {can("portfolio.manage") && portfolioItems.length > 0 && (
              <div className="tf-studio-sheet">
                <div className="tf-studio-col-head" style={{ marginBottom: 0 }}>
                  <h3 className="tf-studio-col-title">Portfolio Brands</h3>
                  <button
                    type="button"
                    className="tf-adm-btn-ghost tf-adm-is-sm"
                    onClick={onOpenPortfolioGrid}
                  >
                    All {portfolioItems.length} →
                  </button>
                </div>

                <div className="tf-studio-mini-list">
                  {portfolioItems.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="tf-studio-mini-item"
                      onClick={() => onOpenPortfolioCard(item.id, "card")}
                    >
                      <div className="tf-studio-mini-left">
                        <img
                          src={item.image}
                          alt={item.brand}
                          width={38}
                          height={30}
                          className="tf-studio-mini-thumb"
                        />
                        <div style={{ minWidth: 0 }}>
                          <div className="tf-studio-mini-title">{item.brand}</div>
                          <div className="tf-studio-mini-meta">{item.industry}</div>
                        </div>
                      </div>
                      <span
                        className={`tf-dash-vis-tag ${
                          item.visible !== false ? "is-live" : "is-hidden"
                        }`}
                      >
                        {item.visible !== false ? "Live" : "Hidden"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {can("blog.manage") && blogPosts.length > 0 && (
              <div className="tf-studio-sheet">
                <div className="tf-studio-col-head" style={{ marginBottom: 0 }}>
                  <h3 className="tf-studio-col-title">Recent Blog Posts</h3>
                  <button
                    type="button"
                    className="tf-adm-btn-ghost tf-adm-is-sm"
                    onClick={() => onOpenBlog("directory")}
                  >
                    Studio →
                  </button>
                </div>

                <div className="tf-studio-mini-list">
                  {blogPosts.slice(0, 4).map((post) => {
                    const live = (post.status ?? "published") === "published";
                    return (
                      <button
                        key={post.slug}
                        type="button"
                        className="tf-studio-mini-item"
                        onClick={() => onOpenBlogPost(post)}
                      >
                        <div className="tf-studio-mini-left">
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            width={38}
                            height={30}
                            className="tf-studio-mini-thumb"
                          />
                          <div style={{ minWidth: 0 }}>
                            <div className="tf-studio-mini-title">{post.title}</div>
                            <div className="tf-studio-mini-meta">
                              {post.category} · {post.formattedDate}
                            </div>
                          </div>
                        </div>
                        <span className={`tf-dash-vis-tag ${live ? "is-live" : "is-hidden"}`}>
                          {live ? "Live" : "Draft"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
