"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type {
  PortfolioShowcaseCategory,
  PortfolioShowcaseItem,
} from "@/data/siteData";
import {
  AdminCard,
  GalleryCardOrderBar,
  useGalleryDragSort,
} from "@/components/admin/AdminSharedControls";

interface AdminPortfolioGridPanelProps {
  items: PortfolioShowcaseItem[];
  busy?: boolean;
  onSelectCard: (cardId: string | "new", initialTab?: "card" | "details") => void;
  onReorderItems: (nextItems: PortfolioShowcaseItem[], successMsg?: string) => void;
  onToggleVisible: (cardId: string) => void;
}

const CATEGORY_LABELS: Record<PortfolioShowcaseCategory, string> = {
  ecommerce: "E-Commerce",
  healthcare: "HealthTech",
  enterprise: "Fintech & SaaS",
  experience: "Architecture & Mobility",
};

export default function AdminPortfolioGridPanel({
  items,
  busy = false,
  onSelectCard,
  onReorderItems,
  onToggleVisible,
}: AdminPortfolioGridPanelProps) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | PortfolioShowcaseCategory>("all");

  const canDrag = categoryFilter === "all" && !query.trim() && !busy;

  const { positionMap, handleMovePosition, getDragProps } = useGalleryDragSort({
    items,
    getId: (i) => i.id,
    getLabel: (i) => i.brand,
    canDrag,
    onCommitOrder: onReorderItems,
  });

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.brand.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, items, query]);

  return (
    <div className="tf-admin-stack">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap",
          paddingBottom: "14px",
          borderBottom: "1px solid var(--adm-border)",
        }}
      >
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <button
            type="button"
            className={
              categoryFilter === "all"
                ? "tf-adm-btn-primary tf-adm-is-sm"
                : "tf-adm-btn-ghost tf-adm-is-sm"
            }
            onClick={() => setCategoryFilter("all")}
          >
            All ({items.length})
          </button>
          {(Object.keys(CATEGORY_LABELS) as PortfolioShowcaseCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              className={
                categoryFilter === cat
                  ? "tf-adm-btn-primary tf-adm-is-sm"
                  : "tf-adm-btn-ghost tf-adm-is-sm"
              }
              onClick={() => setCategoryFilter(cat)}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        <input
          type="search"
          aria-label="Filter portfolio brands"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search brands..."
          className="tf-adm-input"
          style={{ maxWidth: "240px", background: "var(--adm-surface)" }}
        />
      </div>

      {filteredItems.length === 0 ? (
        <AdminCard title="No Matching Portfolio Brands">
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
            const globalPos = positionMap.get(item.id) ?? 1;
            const { isDragging, isDropTarget, ...dragEventProps } = getDragProps(item);

            return (
              <article
                key={item.id}
                {...dragEventProps}
                className={`tf-pf-gallery-item ${isDragging ? "is-dragging" : ""} ${
                  isDropTarget ? "is-drop-target" : ""
                } ${!visible ? "is-card-hidden" : ""}`}
              >
                <GalleryCardOrderBar
                  itemLabel={item.brand}
                  position={globalPos}
                  totalCount={items.length}
                  visible={visible}
                  canDrag={canDrag}
                  busy={busy}
                  onMovePosition={(pos) => handleMovePosition(item, pos)}
                  onToggleVisible={() => onToggleVisible(item.id)}
                />

                <div
                  className="tf-pf-gallery-visual"
                  style={{ backgroundColor: item.bgColor || "#14171f" }}
                  onClick={() => onSelectCard(item.id, "card")}
                >
                  <img
                    src={item.image}
                    alt={item.brand}
                    width={520}
                    height={310}
                    loading="lazy"
                    className="tf-pf-admin-img"
                  />
                </div>

                <div className="tf-pf-gallery-meta">
                  <div style={{ minWidth: 0 }}>
                    <span className="tf-pf-admin-brand">{item.brand}</span>
                    <h3
                      className="tf-pf-admin-title"
                      style={{ cursor: "pointer" }}
                      onClick={() => onSelectCard(item.id, "card")}
                    >
                      {item.title}
                    </h3>
                    <p className="tf-pf-gallery-sub">
                      {CATEGORY_LABELS[item.category]} · {item.industry}
                    </p>
                  </div>

                  <div className="tf-pf-gallery-actions">
                    <button
                      type="button"
                      className="tf-adm-btn-secondary tf-adm-is-sm"
                      onClick={() => onSelectCard(item.id, "card")}
                    >
                      Card
                    </button>
                    <button
                      type="button"
                      className="tf-adm-btn-brass tf-adm-is-sm"
                      onClick={() => onSelectCard(item.id, "details")}
                    >
                      Details
                    </button>
                    <Link
                      href={`/portfolio/${item.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                      title={`Preview /portfolio/${item.id}`}
                    >
                      ↗
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
