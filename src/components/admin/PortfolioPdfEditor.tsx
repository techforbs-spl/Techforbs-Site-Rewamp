"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AdminBandHeader,
  AdminCard,
  AdminField,
} from "@/components/admin/AdminSharedControls";

export interface AdminPortfolioPdfState {
  slug: string;
  displayName: string;
  updatedAt: string;
  fileSizeBytes: number;
  source: "mysql" | "file" | "default";
}

interface PortfolioPdfEditorProps {
  savedConfig: AdminPortfolioPdfState;
  draftSlug: string;
  draftDisplayName: string;
  saving: boolean;
  onChangeSlug: (nextSlug: string) => void;
  onChangeDisplayName: (nextName: string) => void;
  onSave: () => void;
}

function buildRandomSlug(): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let token = "";
  for (let i = 0; i < 8; i += 1) {
    token += chars[Math.floor(Math.random() * chars.length)];
  }
  const yr = new Date().getFullYear();
  return `tf-profile-${yr}-${token}`;
}

export default function PortfolioPdfEditor({
  savedConfig,
  draftSlug,
  draftDisplayName,
  saving,
  onChangeSlug,
  onChangeDisplayName,
  onSave,
}: PortfolioPdfEditorProps) {
  const [copied, setCopied] = useState(false);

  const normalizedDraft = draftSlug
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "")
    .replace(/\.pdf$/i, "");

  const activeFullUrl = `https://www.techforbs.com/profile/${savedConfig.slug}`;
  const previewDraftUrl = `https://www.techforbs.com/profile/${normalizedDraft || savedConfig.slug}`;
  const sizeMb =
    savedConfig.fileSizeBytes > 0
      ? `${(savedConfig.fileSizeBytes / (1024 * 1024)).toFixed(1)} MB`
      : "Unknown";

  const copyActiveUrl = async () => {
    try {
      await navigator.clipboard.writeText(activeFullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in non-HTTPS context
    }
  };

  return (
    <div className="tf-admin-stack">
      <AdminBandHeader
        eyebrow="Private Client Link · Unlisted & Search-Engine Excluded (noindex)"
        title="Portfolio Company Profile PDF"
        rightSlot={
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
            <button
              type="button"
              onClick={copyActiveUrl}
              className="tf-adm-btn-secondary tf-adm-is-sm"
            >
              {copied ? "Copied Active Link ✓" : "Copy Client Link"}
            </button>
            <Link
              href={`/profile/${savedConfig.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tf-adm-btn-brass tf-adm-is-sm"
            >
              Open Live PDF Link ↗
            </Link>
          </div>
        }
      />

      <AdminCard
        title="Rename & Rotate Private Portfolio PDF URL"
        subtitle="Not linked anywhere on public pages, navigation, footer, or sitemap. Whenever you save a new URL slug, every old shared URL immediately stops working (404 Not Found)."
      >
        <div
          style={{
            padding: "14px 16px",
            borderRadius: "10px",
            background: "var(--adm-blue-tint)",
            border: "1px solid var(--adm-border-blue)",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          <div style={{ fontSize: "11.5px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--adm-blue-strong)" }}>
            Currently Live Private Client URL ({sizeMb})
          </div>
          <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--adm-ink)", wordBreak: "break-all" }}>
            {activeFullUrl}
          </div>
          <div style={{ fontSize: "12px", color: "var(--adm-ink-muted)" }}>
            Saved Slug: <code>/profile/{savedConfig.slug}</code> · Last Updated:{" "}
            {new Date(savedConfig.updatedAt).toLocaleString()} · Storage:{" "}
            {savedConfig.source === "mysql" ? "Hostinger MySQL Live" : "Local Config"}
          </div>
        </div>

        <div className="tf-adm-grid-2">
          <div className="tf-adm-field">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
              <label className="tf-adm-label" htmlFor="pdf-slug-input">
                Portfolio PDF URL Slug *
              </label>
              <button
                type="button"
                onClick={() => onChangeSlug(buildRandomSlug())}
                className="tf-adm-btn-ghost tf-adm-is-sm"
                style={{ padding: "3px 8px", fontSize: "11.5px" }}
              >
                ↻ Generate Random Slug
              </button>
            </div>
            <input
              id="pdf-slug-input"
              type="text"
              value={draftSlug}
              onChange={(e) => onChangeSlug(e.target.value)}
              placeholder="e.g. techforbs-company-profile-q2"
              maxLength={80}
              className="tf-adm-input"
            />
            <span className="tf-adm-hint">
              Shareable Preview: <code>{previewDraftUrl}</code>
            </span>
          </div>

          <AdminField
            id="pdf-display-name"
            label="Viewer Document Title"
            value={draftDisplayName}
            onChange={onChangeDisplayName}
            placeholder="TechForbs Company Profile"
            maxLength={120}
            hint="Shown at the top of the confidential PDF viewer window."
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
            paddingTop: "6px",
          }}
        >
          <span className="tf-adm-hint">
            Use lowercase letters, numbers, and hyphens only (`a-z`, `0-9`, `-`). Public pages never link here.
          </span>
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="tf-adm-btn-primary"
          >
            {saving ? "Rotating URL..." : "Save & Rotate Portfolio PDF Link"}
          </button>
        </div>
      </AdminCard>
    </div>
  );
}
