"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type {
  PortfolioShowcaseCategory,
  PortfolioShowcaseItem,
} from "@/data/siteData";
import { AdminBandHeader, AdminCard } from "@/components/admin/AdminSharedControls";

interface AdminPortfolioGridPanelProps {
  items: PortfolioShowcaseItem[];
  onSelectCard: (cardId: string | "new", initialTab?: "card" | "details") => void;
}

const CATEGORY_LABELS: Record<PortfolioShowcaseCategory, string> = {
  ecommerce: "E-Commerce",
  healthcare: "HealthTech",
  enterprise: "Fintech & SaaS",
  experience: "Architecture & Mobility",
};

export default function AdminPortfolioGridPanel({
  items,
  onSelectCard,
}: AdminPortfolioGridPanelProps) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | PortfolioShowcaseCategory>("all");

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.brand.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q) ||
        item.deliverable.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, items, query]);

  return (
    <div className="tf-admin-stack">
      <AdminBandHeader
        eyebrow="Portfolio Gallery & Case Studies"
        title={`Manage ${items.length} Portfolio Brand Cards`}
        rightSlot={
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <Link
              href="/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="tf-adm-btn-secondary tf-adm-is-sm"
            >
              View Live /portfolio ↗
            </Link>
            <button
              type="button"
              className="tf-adm-btn-primary tf-adm-is-sm"
              onClick={() => onSelectCard("new", "card")}
            >
              + Add New Brand Card
            </button>
          </div>
        }
      />

      <div className="tf-wp-filter-bar">
        <div className="tf-wp-filter-pills">
          <button
            type="button"
            className={`tf-wp-filter-pill ${categoryFilter === "all" ? "is-active" : ""}`}
            onClick={() => setCategoryFilter("all")}
          >
            All ({items.length})
          </button>
          {(Object.keys(CATEGORY_LABELS) as PortfolioShowcaseCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`tf-wp-filter-pill ${categoryFilter === cat ? "is-active" : ""}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        <input
          type="search"
          aria-label="Filter portfolio cards"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search brand, title, industry..."
          className="tf-adm-input"
          style={{ maxWidth: "260px" }}
        />
      </div>

      {filteredItems.length === 0 ? (
        <AdminCard
          title="No Matching Portfolio Brands"
          subtitle="Adjust filters or create a brand-new client showcase & case study."
        >
          <button
            type="button"
            className="tf-adm-btn-primary"
            onClick={() => onSelectCard("new", "card")}
          >
            + Add New Brand Card
          </button>
        </AdminCard>
      ) : (
        <div className="tf-pf-admin-grid">
          {filteredItems.map((item) => {
            const visible = item.visible !== false;
            return (
              <div key={item.id} className="tf-pf-admin-card">
                <div
                  className="tf-pf-admin-media"
                  style={{ backgroundColor: item.bgColor || "#13141f" }}
                >
                  <img
                    src={item.image}
                    alt={item.brand}
                    width={420}
                    height={236}
                    loading="lazy"
                    className="tf-pf-admin-img"
                  />
                  <span
                    className={`tf-dash-vis-tag tf-pf-admin-vis ${
                      visible ? "is-live" : "is-hidden"
                    }`}
                  >
                    {visible ? "● Published" : "● Hidden"}
                  </span>
                  <span className="tf-pf-admin-cat">
                    {CATEGORY_LABELS[item.category] ?? item.category}
                  </span>
                </div>

                <div className="tf-pf-admin-body">
                  <div className="tf-pf-admin-brand-row">
                    <span className="tf-pf-admin-brand">{item.brand}</span>
                    <span className="tf-adm-hint">{item.industry}</span>
                  </div>
                  <h3 className="tf-pf-admin-title">{item.title}</h3>
                  <p className="tf-pf-admin-desc">{item.description}</p>

                  <div className="tf-pf-admin-actions">
                    <button
                      type="button"
                      className="tf-adm-btn-primary tf-adm-is-sm"
                      style={{ flex: 1 }}
                      onClick={() => onSelectCard(item.id, "card")}
                    >
                      Edit Card
                    </button>
                    <button
                      type="button"
                      className="tf-adm-btn-brass tf-adm-is-sm"
                      style={{ flex: 1 }}
                      onClick={() => onSelectCard(item.id, "details")}
                    >
                      Case Study
                    </button>
                    <Link
                      href={`/portfolio/${item.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                      title={`View /portfolio/${item.id}`}
                    >
                      ↗
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
