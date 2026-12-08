"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BRAND_LOGOS,
  type PortfolioShowcaseCategory,
  type PortfolioShowcaseItem,
} from "@/data/siteData";
import {
  buildDefaultCaseStudyForCard,
  type PortfolioCaseStudy,
} from "@/data/portfolioCaseStudies";
import CaseStudyDetailsEditor from "@/components/admin/CaseStudyDetailsEditor";
import { cx } from "@/components/types";

export interface AdminPortfolioViewProps {
  initialConfigured: boolean;
  initialDatabaseConfigured?: boolean;
  initialAuthenticated: boolean;
  initialItems: PortfolioShowcaseItem[];
  initialCaseStudies?: Record<string, PortfolioCaseStudy>;
  initialSource: "mysql" | "file" | "default";
}

interface DraftCard {
  id?: string;
  brand: string;
  title: string;
  description: string;
  image: string;
  bgColor: string;
  logoSrc: string;
  logoAlt: string;
  logoMode: "white-filter" | "original";
  category: PortfolioShowcaseCategory;
  industry: string;
  deliverable: string;
  tags: string[];
}

const CATEGORY_OPTIONS: ReadonlyArray<{
  value: PortfolioShowcaseCategory;
  label: string;
}> = [
  { value: "ecommerce", label: "E-Commerce" },
  { value: "healthcare", label: "HealthTech" },
  { value: "enterprise", label: "Fintech & SaaS" },
  { value: "experience", label: "Architecture & Mobility" },
];

const EMPTY_DRAFT: DraftCard = {
  brand: "",
  title: "",
  description: "",
  image: "/images/portfolio/01-allmax.webp",
  bgColor: "#13141f",
  logoSrc: "/images/clients/allmax-white.png",
  logoAlt: "",
  logoMode: "original",
  category: "ecommerce",
  industry: "",
  deliverable: "",
  tags: ["Next.js", "UI/UX"],
};

function itemToDraft(item: PortfolioShowcaseItem): DraftCard {
  return {
    id: item.id,
    brand: item.brand,
    title: item.title,
    description: item.description,
    image: item.image,
    bgColor: item.bgColor || "#13141f",
    logoSrc: item.logoSrc,
    logoAlt: item.logoAlt || item.brand,
    logoMode: item.logoMode === "original" ? "original" : "white-filter",
    category: item.category,
    industry: item.industry,
    deliverable: item.deliverable,
    tags: [...item.tags],
  };
}

export default function AdminPortfolioView({
  initialConfigured,
  initialDatabaseConfigured = false,
  initialAuthenticated,
  initialItems,
  initialCaseStudies = {},
  initialSource,
}: AdminPortfolioViewProps) {
  const [configured] = useState(initialConfigured);
  const [databaseConfigured] = useState(initialDatabaseConfigured);
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [items, setItems] = useState<PortfolioShowcaseItem[]>(initialItems);
  const [caseStudies, setCaseStudies] = useState<Record<string, PortfolioCaseStudy>>(
    initialCaseStudies
  );
  const [dataSource, setDataSource] = useState<"mysql" | "file" | "default">(initialSource);

  // Login state
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Toolbar & feedback state
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCat, setFilterCat] = useState<"all" | PortfolioShowcaseCategory>("all");
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Editor modal state
  const [editorMode, setEditorMode] = useState<"create" | "edit" | null>(null);
  const [editorTab, setEditorTab] = useState<"card" | "details">("card");
  const [draft, setDraft] = useState<DraftCard>(EMPTY_DRAFT);
  const [caseStudyDraft, setCaseStudyDraft] = useState<PortfolioCaseStudy>(() =>
    buildDefaultCaseStudyForCard({
      id: "new-project",
      ...EMPTY_DRAFT,
    })
  );
  const [tagInput, setTagInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [editorError, setEditorError] = useState<string | null>(null);

  // Delete confirmation & reset state
  const [deleteTarget, setDeleteTarget] = useState<PortfolioShowcaseItem | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [busyOrder, setBusyOrder] = useState(false);

  const showcaseFileRef = useRef<HTMLInputElement | null>(null);
  const logoFileRef = useRef<HTMLInputElement | null>(null);
  const importFileRef = useRef<HTMLInputElement | null>(null);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (filterCat !== "all" && item.category !== filterCat) return false;
      if (!q) return true;
      return (
        item.brand.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q) ||
        item.deliverable.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [items, filterCat, searchQuery]);

  const showToast = (type: "success" | "error", text: string) => {
    setStatusBanner({ type, text });
  };

  const refreshItemsFromServer = async () => {
    const res = await fetch("/api/portfolio?includeDetails=1", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as {
        items?: PortfolioShowcaseItem[];
        caseStudies?: Record<string, PortfolioCaseStudy>;
        source?: "mysql" | "file" | "default";
      };
      if (Array.isArray(data.items)) setItems(data.items);
      if (data.caseStudies) setCaseStudies(data.caseStudies);
      if (data.source) setDataSource(data.source);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authLoading) return;
    setAuthError(null);
    setAuthLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Sign in failed.");
      }

      setPassword("");
      await refreshItemsFromServer();
      setAuthenticated(true);
      showToast("success", "Signed in to Portfolio Admin Studio.");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Unable to verify password.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => undefined);
    setAuthenticated(false);
    setStatusBanner(null);
  };

  const openCreateModal = () => {
    const seedDraft: DraftCard = {
      ...EMPTY_DRAFT,
      tags: ["Shopify Plus", "Custom UX"],
    };
    setEditorMode("create");
    setEditorTab("card");
    setDraft(seedDraft);
    setCaseStudyDraft(
      buildDefaultCaseStudyForCard({
        id: "new-project",
        brand: "New Client Brand",
        title: "Scalable Flagship Platform",
        description:
          "Custom engineered web architecture delivering measurable speed, reliability, and conversion lift.",
        image: seedDraft.image,
        bgColor: seedDraft.bgColor,
        logoSrc: seedDraft.logoSrc,
        logoAlt: "New Client Brand",
        logoMode: seedDraft.logoMode,
        category: seedDraft.category,
        industry: "E-Commerce",
        deliverable: "Custom Engineering",
        tags: seedDraft.tags,
      })
    );
    setTagInput("");
    setEditorError(null);
  };

  const openEditModal = (
    item: PortfolioShowcaseItem,
    initialTab: "card" | "details" = "card"
  ) => {
    setEditorMode("edit");
    setEditorTab(initialTab);
    setDraft(itemToDraft(item));
    setCaseStudyDraft(caseStudies[item.id] ?? buildDefaultCaseStudyForCard(item));
    setTagInput("");
    setEditorError(null);
  };

  const uploadMediaAsset = async (
    file: File | undefined,
    uploadKey: string,
    applyUrl: (url: string) => void
  ) => {
    if (!file) return;
    setEditorError(null);
    setUploadingField(uploadKey);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/portfolio/upload", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.url) {
        throw new Error(data.error || "Upload failed.");
      }

      applyUrl(data.url);
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploadingField(null);
    }
  };

  const handleUploadFile = async (
    file: File | undefined,
    targetField: "image" | "logoSrc"
  ) => {
    await uploadMediaAsset(file, targetField, (url) => {
      setDraft((prev) => ({
        ...prev,
        [targetField]: url,
        ...(targetField === "logoSrc" ? { logoMode: "original" } : {}),
      }));
      if (targetField === "image" && editorMode === "create") {
        setCaseStudyDraft((prev) => ({
          ...prev,
          heroImage: url,
          challengeImage: url,
          implementationImage: url,
          galleryImages: [url, url],
        }));
      }
    });
  };

  const handleAddTag = () => {
    const pieces = tagInput
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && s.length <= 48);
    if (pieces.length === 0) return;

    setDraft((prev) => {
      const merged = Array.from(new Set([...prev.tags, ...pieces])).slice(0, 12);
      return { ...prev, tags: merged };
    });
    setTagInput("");
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setDraft((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tagToRemove),
    }));
  };

  const handleSaveCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || !editorMode) return;

    if (
      !draft.brand.trim() ||
      !draft.title.trim() ||
      !draft.description.trim() ||
      !draft.industry.trim() ||
      !draft.deliverable.trim() ||
      !draft.image.trim() ||
      !draft.logoSrc.trim() ||
      draft.tags.length === 0
    ) {
      setEditorTab("card");
      setEditorError("Please complete all required fields on the Card Summary tab.");
      return;
    }

    setEditorError(null);
    setSaving(true);

    try {
      const payload = {
        ...draft,
        logoAlt: draft.logoAlt.trim() || draft.brand.trim(),
        caseStudy: {
          ...caseStudyDraft,
          brand: draft.brand.trim(),
          industry: draft.industry.trim(),
          bgColor: draft.bgColor,
          tags: draft.tags,
        },
      };

      const isEdit = editorMode === "edit" && draft.id;
      const endpoint = isEdit
        ? `/api/portfolio/${encodeURIComponent(draft.id!)}`
        : "/api/portfolio";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        items?: PortfolioShowcaseItem[];
        caseStudies?: Record<string, PortfolioCaseStudy>;
        source?: "mysql" | "file" | "default";
        error?: string;
      };

      if (!res.ok || !data.ok || !Array.isArray(data.items)) {
        throw new Error(data.error || "Unable to save project changes.");
      }

      setItems(data.items);
      if (data.caseStudies) setCaseStudies(data.caseStudies);
      setDataSource(data.source ?? (databaseConfigured ? "mysql" : "file"));
      setEditorMode(null);
      showToast(
        "success",
        isEdit
          ? `Saved "${draft.brand}" card & More Details page.`
          : `Published "${draft.brand}" card & More Details page.`
      );
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : "Failed to save project.");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || saving) return;
    setSaving(true);

    try {
      const res = await fetch(
        `/api/portfolio/${encodeURIComponent(deleteTarget.id)}`,
        { method: "DELETE" }
      );
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        items?: PortfolioShowcaseItem[];
        caseStudies?: Record<string, PortfolioCaseStudy>;
        source?: "mysql" | "file" | "default";
        error?: string;
      };
      if (!res.ok || !data.ok || !Array.isArray(data.items)) {
        throw new Error(data.error || "Failed to delete card.");
      }

      setItems(data.items);
      if (data.caseStudies) setCaseStudies(data.caseStudies);
      setDataSource(data.source ?? (databaseConfigured ? "mysql" : "file"));
      showToast("success", `Removed "${deleteTarget.brand}" and its detail page.`);
      setDeleteTarget(null);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Unable to remove project card."
      );
      setDeleteTarget(null);
    } finally {
      setSaving(false);
    }
  };

  const handleMoveCard = async (itemId: string, direction: -1 | 1) => {
    if (busyOrder) return;
    const idx = items.findIndex((it) => it.id === itemId);
    const targetIdx = idx + direction;
    if (idx === -1 || targetIdx < 0 || targetIdx >= items.length) return;

    const reordered = [...items];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(targetIdx, 0, moved);

    setBusyOrder(true);
    setItems(reordered);

    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: reordered }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        items?: PortfolioShowcaseItem[];
        caseStudies?: Record<string, PortfolioCaseStudy>;
        source?: "mysql" | "file" | "default";
        error?: string;
      };
      if (!res.ok || !data.ok || !Array.isArray(data.items)) {
        throw new Error(data.error || "Failed to save new card order.");
      }
      setItems(data.items);
      if (data.caseStudies) setCaseStudies(data.caseStudies);
      setDataSource(data.source ?? (databaseConfigured ? "mysql" : "file"));
      showToast("success", `Moved "${moved.brand}" to position ${targetIdx + 1}.`);
    } catch (err) {
      await refreshItemsFromServer();
      showToast(
        "error",
        err instanceof Error ? err.message : "Could not reorder cards."
      );
    } finally {
      setBusyOrder(false);
    }
  };

  const handleResetDefaults = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        items?: PortfolioShowcaseItem[];
        caseStudies?: Record<string, PortfolioCaseStudy>;
        source?: "mysql" | "file" | "default";
        error?: string;
      };
      if (!res.ok || !data.ok || !Array.isArray(data.items)) {
        throw new Error(data.error || "Reset failed.");
      }
      setItems(data.items);
      if (data.caseStudies) setCaseStudies(data.caseStudies);
      setDataSource(data.source ?? (databaseConfigured ? "mysql" : "file"));
      setConfirmReset(false);
      showToast("success", "Restored default 10-brand showcase cards and detail pages.");
    } catch (err) {
      setConfirmReset(false);
      showToast("error", err instanceof Error ? err.message : "Failed to reset cards.");
    } finally {
      setSaving(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(items, null, 2) + "\n"], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `techforbs-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("success", "Exported JSON backup of all portfolio cards.");
  };

  const handleImportJson = async (file: File | undefined) => {
    if (!file) return;
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) {
        throw new Error("Backup JSON must be an array of portfolio cards.");
      }

      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: parsed }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        items?: PortfolioShowcaseItem[];
        caseStudies?: Record<string, PortfolioCaseStudy>;
        source?: "mysql" | "file" | "default";
        error?: string;
      };
      if (!res.ok || !data.ok || !Array.isArray(data.items)) {
        throw new Error(data.error || "Import validation failed.");
      }
      setItems(data.items);
      if (data.caseStudies) setCaseStudies(data.caseStudies);
      setDataSource(data.source ?? (databaseConfigured ? "mysql" : "file"));
      showToast("success", `Imported ${data.items.length} portfolio cards.`);
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Invalid JSON backup file.");
    }
  };

  if (!authenticated) {
    return (
      <div className="tf-admin-login-shell">
        <div className="tf-admin-login-glow" aria-hidden="true" />
        <div className="tf-admin-login-card">
          <div className="tf-admin-login-brand">
            <img
              src="/images/brand/techforbs-logo-white.png"
              alt="TechForbs"
              width={180}
              height={27}
              className="tf-admin-login-logo"
            />
            <span className="tf-admin-badge">Portfolio CMS</span>
          </div>

          <h1 className="tf-admin-login-title">Portfolio Admin Studio</h1>
          <p className="tf-admin-login-desc">
            Sign in with your administrator password to add, edit, reorder, or remove project
            cards shown on <code>/portfolio</code>.
          </p>

          {!configured && (
            <div className="tf-admin-alert is-warning" role="alert">
              <strong>Setup needed:</strong> Add <code>ADMIN_PASSWORD</code> to your server
              environment variables to enable login.
            </div>
          )}

          {authError && (
            <div className="tf-admin-alert is-error" role="alert">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="tf-admin-login-form">
            <label htmlFor="tf-admin-password" className="tf-admin-label">
              Admin Password
            </label>
            <div className="tf-admin-password-wrap">
              <input
                id="tf-admin-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                autoComplete="current-password"
                required
                className="tf-admin-input"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="tf-admin-eye-btn"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button
              type="submit"
              disabled={authLoading || !configured}
              className="button tf-admin-submit-btn"
            >
              {authLoading ? "Verifying..." : "Unlock Studio"}
            </button>
          </form>

          <div className="tf-admin-login-links">
            <Link href="/portfolio" className="tf-admin-link">
              View /portfolio ↗
            </Link>
            <Link href="/" className="tf-admin-link">
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tf-admin-page">
      {/* Top Studio Navigation */}
      <header className="tf-admin-header">
        <div className="container tf-pf-container tf-admin-header__inner">
          <div className="tf-admin-header__brand">
            <Link href="/" className="tf-admin-header__logo-link" title="TechForbs Home">
              <img
                src="/images/brand/techforbs-logo-white.png"
                alt="TechForbs"
                width={156}
                height={24}
              />
            </Link>
            <span className="tf-admin-badge">Portfolio Admin</span>
            <span className="tf-admin-source-pill">
              {dataSource === "mysql"
                ? "MySQL Database"
                : dataSource === "file"
                  ? "Live Saved Data"
                  : "Default Seed"}{" "}
              • {items.length} Cards
            </span>
            <span
              className={cx(
                "tf-admin-cdn-pill",
                databaseConfigured ? "is-ready" : "is-missing"
              )}
            >
              {databaseConfigured ? "MySQL Connected" : "MySQL Env Needed"}
            </span>
          </div>

          <div className="tf-admin-header__actions">
            <Link
              href="/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="tf-admin-btn-secondary"
            >
              View Live /portfolio ↗
            </Link>
            <button
              type="button"
              onClick={handleExportJson}
              className="tf-admin-btn-secondary"
            >
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => importFileRef.current?.click()}
              className="tf-admin-btn-secondary"
            >
              Import JSON
            </button>
            <input
              ref={importFileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(e) => {
                void handleImportJson(e.target.files?.[0]);
                e.currentTarget.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="tf-admin-btn-secondary"
            >
              Reset Defaults
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="tf-admin-btn-ghost"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="container tf-pf-container tf-admin-main">
        {statusBanner && (
          <div
            className={cx(
              "tf-admin-alert tf-admin-banner",
              statusBanner.type === "error" ? "is-error" : "is-success"
            )}
            role="status"
          >
            <span>{statusBanner.text}</span>
            <button
              type="button"
              className="tf-admin-alert__close"
              onClick={() => setStatusBanner(null)}
              aria-label="Dismiss message"
            >
              ×
            </button>
          </div>
        )}

        {/* Controls Bar */}
        <section className="tf-admin-controls">
          <div className="tf-admin-search-wrap">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search brand, headline, description, caption, or capsule tag..."
              className="tf-admin-input"
              aria-label="Search portfolio projects"
            />
          </div>

          <div className="tf-admin-filters">
            <button
              type="button"
              className={cx("tf-pf-filter-chip", filterCat === "all" && "is-active")}
              onClick={() => setFilterCat("all")}
            >
              All ({items.length})
            </button>
            {CATEGORY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={cx("tf-pf-filter-chip", filterCat === opt.value && "is-active")}
                onClick={() => setFilterCat(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="button tf-admin-add-btn"
          >
            + Add New Card
          </button>
        </section>

        {/* Cards Management Grid */}
        {visibleItems.length === 0 ? (
          <div className="tf-pf-empty">
            <p>No portfolio cards match your current filter.</p>
            <button
              type="button"
              className="tf-admin-btn-secondary"
              onClick={() => {
                setFilterCat("all");
                setSearchQuery("");
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <section className="tf-admin-cards-grid" aria-label="Managed portfolio cards">
            {visibleItems.map((item) => {
              const globalIndex = items.findIndex((it) => it.id === item.id);
              return (
                <article key={item.id} className="tf-admin-card">
                  <div className="tf-admin-card__media" style={{ backgroundColor: item.bgColor }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="tf-admin-card__img"
                    />
                    <div className="tf-admin-card__overlay" />
                    <div className="tf-admin-card__top">
                      <div className="tf-pf-card__logo-pill">
                        <img
                          src={item.logoSrc}
                          alt={item.logoAlt}
                          className={cx(
                            "tf-pf-card__logo-img",
                            item.logoMode === "original" && "is-original"
                          )}
                        />
                      </div>
                      <span className="tf-pf-card__index-badge">
                        {String(globalIndex + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>

                  <div className="tf-admin-card__body">
                    <div className="tf-pf-card__meta">
                      <span className="tf-pf-card__industry">{item.industry}</span>
                      <span className="tf-pf-card__dot" aria-hidden="true" />
                      <span className="tf-pf-card__deliverable">{item.deliverable}</span>
                    </div>

                    <h2 className="tf-admin-card__title">{item.title}</h2>
                    <p className="tf-admin-card__desc">{item.description}</p>

                    <div className="tf-pf-card__tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="cms-tag tf-pf-card__tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="tf-admin-card__actions">
                      <div className="tf-admin-order-btns">
                        <button
                          type="button"
                          disabled={busyOrder || globalIndex === 0}
                          onClick={() => void handleMoveCard(item.id, -1)}
                          title="Move card earlier"
                          className="tf-admin-icon-btn"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          disabled={busyOrder || globalIndex === items.length - 1}
                          onClick={() => void handleMoveCard(item.id, 1)}
                          title="Move card later"
                          className="tf-admin-icon-btn"
                        >
                          ↓
                        </button>
                      </div>

                      <div className="tf-admin-crud-btns">
                        <Link
                          href={`/portfolio/${item.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tf-admin-btn-secondary is-compact"
                          title="Preview live More Details page"
                        >
                          View ↗
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditModal(item, "card")}
                          className="tf-admin-btn-secondary is-compact"
                        >
                          Edit Card
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(item, "details")}
                          className="tf-admin-btn-secondary is-compact"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          className="tf-admin-btn-danger is-compact"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      {/* Add / Edit Project Card Modal */}
      {editorMode && (
        <div
          className="tf-admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tf-admin-modal-title"
        >
          <div className="tf-admin-modal">
            <div className="tf-admin-modal__header">
              <div>
                <h2 id="tf-admin-modal-title" className="tf-admin-modal__title">
                  {editorMode === "create"
                    ? "Add New Portfolio Card & Details Page"
                    : `Edit Project — ${draft.brand || "Project"}`}
                </h2>
                <p className="tf-admin-modal__sub">
                  Changes publish directly to MySQL and update both <code>/portfolio</code> and{" "}
                  <code>/portfolio/{draft.id || "slug"}</code>.
                </p>
              </div>
              <button
                type="button"
                className="tf-admin-modal__close"
                onClick={() => setEditorMode(null)}
                aria-label="Close editor"
              >
                ×
              </button>
            </div>

            <div className="tf-admin-tabs" role="tablist" aria-label="Editor sections">
              <button
                type="button"
                role="tab"
                aria-selected={editorTab === "card"}
                onClick={() => setEditorTab("card")}
                className={cx("tf-admin-tab-btn", editorTab === "card" && "is-active")}
              >
                01 · Portfolio Card Summary
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={editorTab === "details"}
                onClick={() => setEditorTab("details")}
                className={cx("tf-admin-tab-btn", editorTab === "details" && "is-active")}
              >
                02 · More Details Page (/portfolio/{draft.id || "new"})
              </button>
            </div>

            {editorError && (
              <div className="tf-admin-alert is-error" role="alert">
                {editorError}
              </div>
            )}

            <form
              onSubmit={handleSaveCard}
              noValidate
              className={
                editorTab === "card" ? "tf-admin-modal__grid" : "tf-admin-modal__details-form"
              }
            >
              {editorTab === "details" ? (
                <div className="tf-admin-details-shell">
                  <CaseStudyDetailsEditor
                    study={caseStudyDraft}
                    onChange={setCaseStudyDraft}
                    uploadingKey={uploadingField}
                    onUploadAsset={uploadMediaAsset}
                  />
                  <div className="tf-admin-modal__footer tf-admin-details-footer">
                    <button
                      type="button"
                      onClick={() => setEditorMode(null)}
                      className="tf-admin-btn-secondary"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving || uploadingField !== null}
                      className="button tf-admin-save-btn"
                    >
                      {saving
                        ? "Saving..."
                        : editorMode === "create"
                          ? "Publish Card & Details"
                          : "Save Card & Details"}
                    </button>
                  </div>
                </div>
              ) : (
                <>
              {/* Left: All Editable Fields */}
              <div className="tf-admin-form-col">
                <div className="tf-admin-field-row two-col">
                  <div className="tf-admin-field">
                    <label className="tf-admin-label" htmlFor="tf-field-brand">
                      Brand / Client Name *
                    </label>
                    <input
                      id="tf-field-brand"
                      type="text"
                      required
                      maxLength={120}
                      value={draft.brand}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          brand: e.target.value,
                          logoAlt:
                            !prev.logoAlt || prev.logoAlt === prev.brand
                              ? e.target.value
                              : prev.logoAlt,
                        }))
                      }
                      placeholder="e.g. ALLMAX Nutrition"
                      className="tf-admin-input"
                    />
                  </div>

                  <div className="tf-admin-field">
                    <label className="tf-admin-label" htmlFor="tf-field-category">
                      Filter Category *
                    </label>
                    <select
                      id="tf-field-category"
                      value={draft.category}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          category: e.target.value as PortfolioShowcaseCategory,
                        }))
                      }
                      className="tf-admin-input"
                    >
                      {CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="tf-admin-field-row two-col">
                  <div className="tf-admin-field">
                    <label className="tf-admin-label" htmlFor="tf-field-industry">
                      Eyebrow Industry Caption *
                    </label>
                    <input
                      id="tf-field-industry"
                      type="text"
                      required
                      maxLength={100}
                      value={draft.industry}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, industry: e.target.value }))
                      }
                      placeholder="e.g. Sports Nutrition"
                      className="tf-admin-input"
                    />
                  </div>

                  <div className="tf-admin-field">
                    <label className="tf-admin-label" htmlFor="tf-field-deliverable">
                      Cyan Highlight Caption *
                    </label>
                    <input
                      id="tf-field-deliverable"
                      type="text"
                      required
                      maxLength={120}
                      value={draft.deliverable}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, deliverable: e.target.value }))
                      }
                      placeholder="e.g. Shopify Plus Scale Architecture"
                      className="tf-admin-input"
                    />
                  </div>
                </div>

                <div className="tf-admin-field">
                  <label className="tf-admin-label" htmlFor="tf-field-title">
                    Card Headline Title *
                  </label>
                  <input
                    id="tf-field-title"
                    type="text"
                    required
                    maxLength={180}
                    value={draft.title}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="e.g. ALLMAX: High-Performance Sports Nutrition"
                    className="tf-admin-input"
                  />
                </div>

                <div className="tf-admin-field">
                  <label className="tf-admin-label" htmlFor="tf-field-desc">
                    Description Text * ({draft.description.length}/600)
                  </label>
                  <textarea
                    id="tf-field-desc"
                    required
                    maxLength={600}
                    rows={3}
                    value={draft.description}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, description: e.target.value }))
                    }
                    placeholder="Describe the engineering challenge, architecture, and business outcome..."
                    className="tf-admin-input tf-admin-textarea"
                  />
                </div>

                {/* Showcase Image + Backdrop */}
                <div className="tf-admin-upload-box">
                  <div className="tf-admin-upload-box__head">
                    <label className="tf-admin-label" htmlFor="tf-field-image">
                      Showcase Card Image *
                    </label>
                    <button
                      type="button"
                      onClick={() => showcaseFileRef.current?.click()}
                      disabled={uploadingField === "image"}
                      className="tf-admin-btn-secondary is-compact"
                    >
                      {uploadingField === "image" ? "Uploading..." : "Upload Image"}
                    </button>
                    <input
                      ref={showcaseFileRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/avif,image/svg+xml"
                      className="sr-only"
                      onChange={(e) => {
                        void handleUploadFile(e.target.files?.[0], "image");
                        e.currentTarget.value = "";
                      }}
                    />
                  </div>
                  <div className="tf-admin-field-row image-row">
                    <input
                      id="tf-field-image"
                      type="text"
                      required
                      value={draft.image}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          image: e.target.value,
                        }))
                      }
                      placeholder="/images/portfolio/01-allmax.webp or /api/portfolio/media/..."
                      className="tf-admin-input"
                    />
                    <div className="tf-admin-color-wrap" title="Backdrop fill color">
                      <input
                        type="color"
                        aria-label="Backdrop color picker"
                        value={/^#[0-9a-fA-F]{6}$/.test(draft.bgColor) ? draft.bgColor : "#13141f"}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, bgColor: e.target.value }))
                        }
                        className="tf-admin-color-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Brand Logo Image + Style */}
                <div className="tf-admin-upload-box">
                  <div className="tf-admin-upload-box__head">
                    <label className="tf-admin-label" htmlFor="tf-field-logo">
                      Brand Logo Image *
                    </label>
                    <div className="tf-admin-logo-controls">
                      <select
                        aria-label="Choose existing brand logo preset"
                        value=""
                        onChange={(e) => {
                          const picked = BRAND_LOGOS.find((b) => b.src === e.target.value);
                          if (picked) {
                            setDraft((prev) => ({
                              ...prev,
                              logoSrc: picked.src,
                              logoAlt: picked.alt,
                              logoMode: "white-filter",
                            }));
                          }
                        }}
                        className="tf-admin-preset-select"
                      >
                        <option value="">Existing logos...</option>
                        {BRAND_LOGOS.map((b) => (
                          <option key={b.src} value={b.src}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => logoFileRef.current?.click()}
                        disabled={uploadingField === "logoSrc"}
                        className="tf-admin-btn-secondary is-compact"
                      >
                        {uploadingField === "logoSrc" ? "Uploading..." : "Upload Logo"}
                      </button>
                    </div>
                    <input
                      ref={logoFileRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/avif,image/svg+xml"
                      className="sr-only"
                      onChange={(e) => {
                        void handleUploadFile(e.target.files?.[0], "logoSrc");
                        e.currentTarget.value = "";
                      }}
                    />
                  </div>
                  <div className="tf-admin-field-row two-col">
                    <input
                      id="tf-field-logo"
                      type="text"
                      required
                      value={draft.logoSrc}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          logoSrc: e.target.value,
                        }))
                      }
                      placeholder="/images/clients/allmax-white.png"
                      className="tf-admin-input"
                    />
                    <select
                      aria-label="Logo color treatment"
                      value={draft.logoMode}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          logoMode:
                            e.target.value === "original" ? "original" : "white-filter",
                        }))
                      }
                      className="tf-admin-input"
                    >
                      <option value="white-filter">Auto Pure-White Logo</option>
                      <option value="original">Keep Original Logo Colors</option>
                    </select>
                  </div>
                </div>

                {/* Capsule Texts Editor */}
                <div className="tf-admin-upload-box">
                  <label className="tf-admin-label" htmlFor="tf-field-tag-input">
                    Capsule Texts / Tags * ({draft.tags.length}/12)
                  </label>
                  <div className="tf-admin-tag-input-row">
                    <input
                      id="tf-field-tag-input"
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddTag();
                        }
                      }}
                      placeholder="Type capsule label (e.g. Shopify Plus) and click Add"
                      className="tf-admin-input"
                    />
                    <button
                      type="button"
                      onClick={handleAddTag}
                      className="tf-admin-btn-secondary"
                    >
                      Add
                    </button>
                  </div>

                  <div className="tf-admin-capsules-list">
                    {draft.tags.map((tag) => (
                      <span key={tag} className="cms-tag tf-admin-capsule-chip">
                        <span>{tag}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          aria-label={`Remove tag ${tag}`}
                          className="tf-admin-capsule-remove"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Live Preview */}
              <div className="tf-admin-preview-col">
                <div className="tf-admin-preview-label">LIVE /portfolio PREVIEW</div>

                {/* Selector Pill Preview */}
                <div className="tf-pf-logo-card is-active tf-admin-preview-logo-card">
                  <span className="tf-pf-logo-card__num">01</span>
                  <div className="tf-pf-logo-card__img-wrap">
                    {draft.logoSrc && (
                      <img
                        src={draft.logoSrc}
                        alt={draft.logoAlt || draft.brand || "Brand logo"}
                        className={cx(
                          "tf-pf-logo-card__img",
                          draft.logoMode === "original" && "is-original"
                        )}
                      />
                    )}
                  </div>
                  <span className="tf-pf-logo-card__industry">
                    {draft.industry || "Industry Caption"}
                  </span>
                </div>

                {/* Full Showcase Card Preview */}
                <div className="tf-pf-card is-active tf-admin-preview-card">
                  <div
                    className="tf-pf-card__media"
                    style={{ backgroundColor: draft.bgColor }}
                  >
                    {draft.image && (
                      <img
                        src={draft.image}
                        alt={draft.title || "Showcase preview"}
                        className="tf-pf-card__img"
                      />
                    )}
                    <div className="tf-pf-card__overlay" />
                    <div className="tf-pf-card__top-bar">
                      <div className="tf-pf-card__logo-pill">
                        {draft.logoSrc && (
                          <img
                            src={draft.logoSrc}
                            alt={draft.logoAlt || draft.brand || "Logo"}
                            className={cx(
                              "tf-pf-card__logo-img",
                              draft.logoMode === "original" && "is-original"
                            )}
                          />
                        )}
                      </div>
                      <span className="tf-pf-card__index-badge">01</span>
                    </div>
                  </div>
                  <div className="tf-pf-card__body">
                    <div className="tf-pf-card__meta">
                      <span className="tf-pf-card__industry">
                        {draft.industry || "Industry"}
                      </span>
                      <span className="tf-pf-card__dot" aria-hidden="true" />
                      <span className="tf-pf-card__deliverable">
                        {draft.deliverable || "Deliverable Caption"}
                      </span>
                    </div>
                    <h3 className="tf-pf-card__title">
                      {draft.title || "Project Card Headline"}
                    </h3>
                    <p className="tf-pf-card__desc">
                      {draft.description || "Project description appears here."}
                    </p>
                    <div className="tf-pf-card__tags">
                      {draft.tags.map((tag) => (
                        <span key={tag} className="cms-tag tf-pf-card__tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="tf-admin-modal__footer">
                  <button
                    type="button"
                    onClick={() => setEditorMode(null)}
                    className="tf-admin-btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || uploadingField !== null}
                    className="button tf-admin-save-btn"
                  >
                    {saving
                      ? "Saving..."
                      : editorMode === "create"
                        ? "Publish Card & Details"
                        : "Save Card & Details"}
                  </button>
                </div>
              </div>
                </>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="tf-admin-modal-backdrop" role="dialog" aria-modal="true">
          <div className="tf-admin-confirm-card">
            <h3>Delete Project Card?</h3>
            <p>
              Remove <strong>{deleteTarget.brand}</strong> ({deleteTarget.title}) from the live{" "}
              <code>/portfolio</code> showcase? This cannot be undone unless you have a JSON
              backup.
            </p>
            <div className="tf-admin-confirm-actions">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="tf-admin-btn-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleConfirmDelete()}
                className="tf-admin-btn-danger"
              >
                {saving ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {confirmReset && (
        <div className="tf-admin-modal-backdrop" role="dialog" aria-modal="true">
          <div className="tf-admin-confirm-card">
            <h3>Restore Default 10 Cards?</h3>
            <p>
              This replaces all current <code>/portfolio</code> cards with the original 10 TechForbs
              brand showcase cards.
            </p>
            <div className="tf-admin-confirm-actions">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="tf-admin-btn-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleResetDefaults()}
                className="tf-admin-btn-danger"
              >
                {saving ? "Resetting..." : "Restore Defaults"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
