"use client";

import React, { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import type {
  BlogDetailTemplateId,
  BlogIndexTemplateId,
  BlogPageSettings,
  BlogPost,
  BlogPostStatus,
} from "@/data/blogPosts";
import {
  BLOG_DETAIL_TEMPLATES,
  BLOG_INDEX_TEMPLATES,
} from "@/data/blogTemplates";
import type { BlogStoreSource } from "@/lib/blogStore";
import {
  estimateReadMinutes,
  extractBlogExcerpt,
  formatBlogDate,
  getTodayIsoDate,
  normalizeBlogSlug,
} from "@/lib/blogHelpers";
import {
  AdminBandHeader,
  AdminCard,
  AdminField,
  AdminImageField,
  AdminStringChips,
  AdminTextArea,
  PublishTogglePill,
} from "@/components/admin/AdminSharedControls";
import { AutoBlogWizard } from "./AutoBlogWizard";
import { WordPressBodyEditor } from "./WordPressBodyEditor";

type AdminThemeId = "light-blue" | "techforbs-dark" | "editorial-ivory";

interface AdminThemeMeta {
  id: AdminThemeId;
  name: string;
  tagline: string;
  swatches: [string, string, string];
}

const BLOG_ADMIN_THEMES: AdminThemeMeta[] = [
  {
    id: "light-blue",
    name: "Daylight White & Blue",
    tagline: "Crisp white workspace with electric TechForbs azure",
    swatches: ["#ffffff", "#f4f8fc", "#0284c7"],
  },
  {
    id: "techforbs-dark",
    name: "TechForbs Obsidian",
    tagline: "Signature TechForbs night surface paired with cyber cyan",
    swatches: ["#0d131a", "#070b10", "#00beff"],
  },
  {
    id: "editorial-ivory",
    name: "Nordic Ivory & Royal Indigo",
    tagline: "Warm archival paper paired with focused royal indigo",
    swatches: ["#fcfcfd", "#f4f5f7", "#4f46e5"],
  },
];

const THEME_STORAGE_KEY = "tf_admin_studio_theme";
const THEME_EVENT = "tf-admin-theme-change";

function isValidThemeId(value: string | null): value is AdminThemeId {
  return (
    value === "light-blue" ||
    value === "techforbs-dark" ||
    value === "editorial-ivory"
  );
}

function subscribeTheme(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onChange();
  window.addEventListener("storage", handler);
  window.addEventListener(THEME_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(THEME_EVENT, handler);
  };
}

function getThemeSnapshot(): AdminThemeId {
  if (typeof window === "undefined") return "light-blue";
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return isValidThemeId(stored) ? stored : "light-blue";
}

function persistTheme(next: AdminThemeId) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(THEME_STORAGE_KEY, next);
  window.dispatchEvent(new Event(THEME_EVENT));
}

const SUGGESTED_CATEGORIES = [
  "AI & Automation",
  "Shopify Plus",
  "E-Commerce",
  "Web Engineering",
  "WordPress",
  "Performance SEO",
  "Technology",
];

function createBlankPostDraft(defaultCover = "/images/blog/v2/cover-ai-vr.jpg"): BlogPost {
  const today = getTodayIsoDate();
  return {
    slug: "",
    date: today,
    formattedDate: formatBlogDate(today),
    category: "Web Engineering",
    author: "TechForbs Editorial",
    readMinutes: 3,
    title: "",
    metaTitle: "",
    metaDescription: "",
    coverImage: defaultCover,
    excerpt: "",
    contentHtml:
      "<h2>Overview</h2><p>Start writing your TechForbs engineering insight or case guide here.</p>",
    status: "published",
    tags: [],
    templateId: "classic",
  };
}

function seoLengthStatus(len: number, idealMax: number): {
  label: string;
  className: string;
} {
  if (len === 0) return { label: "Auto-filled from article", className: "tf-wp-meter-warn" };
  if (len <= idealMax) return { label: `${len}/${idealMax} optimal`, className: "tf-wp-meter-ok" };
  if (len <= idealMax + 25) return { label: `${len}/${idealMax} slightly long`, className: "tf-wp-meter-warn" };
  return { label: `${len}/${idealMax} truncated in Google`, className: "tf-wp-meter-over" };
}

interface BlogAdminViewProps {
  initialAuthenticated: boolean;
  adminConfigured: boolean;
  mysqlConfigured: boolean;
  initialPosts: BlogPost[];
  initialSource: BlogStoreSource;
  initialPageSettings: BlogPageSettings;
}

export function BlogAdminView({
  initialAuthenticated,
  adminConfigured,
  mysqlConfigured,
  initialPosts,
  initialSource,
  initialPageSettings,
}: BlogAdminViewProps) {
  const theme = useSyncExternalStore<AdminThemeId>(
    subscribeTheme,
    getThemeSnapshot,
    () => "light-blue"
  );

  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [dataSource, setDataSource] = useState<BlogStoreSource>(initialSource);
  const [pageSettings, setPageSettings] = useState<BlogPageSettings>(initialPageSettings);
  const [savingLayout, setSavingLayout] = useState(false);
  const [mode, setMode] = useState<"directory" | "editor" | "auto-generate">("directory");
  const [editingOriginalSlug, setEditingOriginalSlug] = useState<string | null>(null);
  const [draft, setDraft] = useState<BlogPost>(() => createBlankPostDraft());
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [readMinutesManuallyEdited, setReadMinutesManuallyEdited] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | BlogPostStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [banner, setBanner] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const [sidebarNavOpen, setSidebarNavOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [showGuide, setShowGuide] = useState(true);

  const currentThemeMeta = useMemo(
    () => BLOG_ADMIN_THEMES.find((t) => t.id === theme) ?? BLOG_ADMIN_THEMES[0],
    [theme]
  );

  useEffect(() => {
    if (!banner) return;
    const timer = window.setTimeout(() => setBanner(null), 5000);
    return () => window.clearTimeout(timer);
  }, [banner]);

  const reloadPosts = useCallback(async () => {
    const res = await fetch("/api/blog", { cache: "no-store" });
    if (!res.ok) return;
    const data = (await res.json()) as { posts?: BlogPost[]; source?: BlogStoreSource };
    if (Array.isArray(data.posts)) setPosts(data.posts);
    if (data.source) setDataSource(data.source);
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setLoginError(data.error || "Invalid credentials.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await reloadPosts();
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    setAuthenticated(false);
  }

  async function postBlogUploadFile(
    file: File,
    uploadKey: string
  ): Promise<string | null> {
    setUploadingKey(uploadKey);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", uploadKey);
      const res = await fetch("/api/blog/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
      };
      if (!res.ok || !data.url) {
        setBanner({
          kind: "err",
          text: data.error || "Failed to upload blog image.",
        });
        return null;
      }
      setBanner({
        kind: "ok",
        text: "Image uploaded to Hostinger MySQL / media store.",
      });
      return data.url;
    } catch {
      setBanner({ kind: "err", text: "Upload failed due to network error." });
      return null;
    } finally {
      setUploadingKey(null);
    }
  }

  async function uploadBlogAsset(
    file: File | undefined,
    uploadKey: string,
    onUrl: (url: string) => void
  ): Promise<void> {
    if (!file) return;
    const url = await postBlogUploadFile(file, uploadKey);
    if (url) onUrl(url);
  }

  function openAutoGenerateWizard() {
    setConfirmDeleteSlug(null);
    setMode("auto-generate");
    setMobileMenuOpen(false);
  }

  function openNewPostEditor() {
    const defaultCover = posts[0]?.coverImage || "/images/blog/v2/cover-ai-vr.jpg";
    setDraft(createBlankPostDraft(defaultCover));
    setEditingOriginalSlug(null);
    setSlugManuallyEdited(false);
    setReadMinutesManuallyEdited(false);
    setConfirmDeleteSlug(null);
    setMode("editor");
    setMobileMenuOpen(false);
  }

  async function handleUpdateBlogIndexTemplate(nextTemplate: BlogIndexTemplateId) {
    setSavingLayout(true);
    try {
      const res = await fetch("/api/blog/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ indexTemplate: nextTemplate }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        settings?: BlogPageSettings;
        source?: BlogStoreSource;
        error?: string;
      };
      if (!res.ok || !data.settings) {
        setBanner({
          kind: "err",
          text: data.error || "Could not update /blog page template.",
        });
        return;
      }
      setPageSettings(data.settings);
      if (data.source) setDataSource(data.source);
      const meta = BLOG_INDEX_TEMPLATES.find((t) => t.id === nextTemplate);
      setBanner({
        kind: "ok",
        text: `Applied "${meta?.name ?? nextTemplate}" layout to public /blog page.`,
      });
    } catch {
      setBanner({ kind: "err", text: "Network error while saving /blog layout." });
    } finally {
      setSavingLayout(false);
    }
  }

  function openExistingPostEditor(post: BlogPost) {
    setDraft({
      ...post,
      status: post.status === "draft" ? "draft" : "published",
      tags: Array.isArray(post.tags) ? [...post.tags] : [],
    });
    setEditingOriginalSlug(post.slug);
    setSlugManuallyEdited(true);
    setReadMinutesManuallyEdited(true);
    setConfirmDeleteSlug(null);
    setMode("editor");
    setMobileMenuOpen(false);
  }

  function openDuplicatePost(post: BlogPost) {
    const today = getTodayIsoDate();
    setDraft({
      ...post,
      title: `${post.title} (Copy)`,
      slug: normalizeBlogSlug(`${post.slug}-copy`),
      date: today,
      formattedDate: formatBlogDate(today),
      status: "draft",
      tags: Array.isArray(post.tags) ? [...post.tags] : [],
    });
    setEditingOriginalSlug(null);
    setSlugManuallyEdited(false);
    setReadMinutesManuallyEdited(false);
    setConfirmDeleteSlug(null);
    setMode("editor");
  }

  function updateDraftField<K extends keyof BlogPost>(key: K, value: BlogPost[K]) {
    setDraft((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "title" && !slugManuallyEdited) {
        next.slug = normalizeBlogSlug(String(value));
      }
      if (key === "date") {
        next.formattedDate = formatBlogDate(String(value));
      }
      if (key === "contentHtml" && !readMinutesManuallyEdited) {
        next.readMinutes = estimateReadMinutes(String(value));
      }
      return next;
    });
  }

  async function handleSavePost(overrideStatus?: BlogPostStatus) {
    setSaving(true);
    setBanner(null);

    const payload: BlogPost = {
      ...draft,
      status: overrideStatus ?? draft.status ?? "published",
      slug: normalizeBlogSlug(draft.slug || draft.title),
    };

    try {
      const isUpdate = editingOriginalSlug !== null;
      const endpoint = isUpdate
        ? `/api/blog/${encodeURIComponent(editingOriginalSlug)}`
        : "/api/blog";
      const method = isUpdate ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        post?: BlogPost;
        posts?: BlogPost[];
        source?: BlogStoreSource;
        error?: string;
      };

      if (!res.ok || !data.post) {
        setBanner({
          kind: "err",
          text: data.error || "Could not save blog post.",
        });
        return;
      }

      if (Array.isArray(data.posts)) setPosts(data.posts);
      if (data.source) setDataSource(data.source);
      setDraft({ ...data.post, tags: data.post.tags ?? [] });
      setEditingOriginalSlug(data.post.slug);
      setSlugManuallyEdited(true);
      setBanner({
        kind: "ok",
        text:
          data.post.status === "draft"
            ? `Saved draft "${data.post.title}". Hidden from public /blog until published.`
            : `Published "${data.post.title}" live at /blog/${data.post.slug}.`,
      });
    } catch {
      setBanner({ kind: "err", text: "Network error while saving post." });
    } finally {
      setSaving(false);
    }
  }

  async function handleQuickStatusToggle(post: BlogPost) {
    const nextStatus: BlogPostStatus = post.status === "draft" ? "published" : "draft";
    setSaving(true);
    try {
      const res = await fetch(`/api/blog/${encodeURIComponent(post.slug)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        posts?: BlogPost[];
        source?: BlogStoreSource;
        error?: string;
      };
      if (!res.ok) {
        setBanner({ kind: "err", text: data.error || "Failed to update status." });
        return;
      }
      if (Array.isArray(data.posts)) setPosts(data.posts);
      if (data.source) setDataSource(data.source);
      if (editingOriginalSlug === post.slug) {
        setDraft((prev) => ({ ...prev, status: nextStatus }));
      }
      setBanner({
        kind: "ok",
        text:
          nextStatus === "published"
            ? `"${post.title}" is now published on /blog.`
            : `"${post.title}" moved to Drafts.`,
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeletePost(slugToDelete: string) {
    setSaving(true);
    setConfirmDeleteSlug(null);
    try {
      const res = await fetch(`/api/blog/${encodeURIComponent(slugToDelete)}`, {
        method: "DELETE",
      });
      const data = (await res.json().catch(() => ({}))) as {
        posts?: BlogPost[];
        source?: BlogStoreSource;
        error?: string;
      };
      if (!res.ok) {
        setBanner({ kind: "err", text: data.error || "Failed to delete post." });
        return;
      }
      if (Array.isArray(data.posts)) setPosts(data.posts);
      if (data.source) setDataSource(data.source);
      if (editingOriginalSlug === slugToDelete) {
        setEditingOriginalSlug(null);
        setMode("directory");
      }
      setBanner({ kind: "ok", text: `Deleted post "${slugToDelete}" and cleaned up orphaned media.` });
    } finally {
      setSaving(false);
    }
  }

  async function handleResetDefaults() {
    setSaving(true);
    setConfirmReset(false);
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        posts?: BlogPost[];
        source?: BlogStoreSource;
        error?: string;
      };
      if (!res.ok || !Array.isArray(data.posts)) {
        setBanner({ kind: "err", text: data.error || "Reset failed." });
        return;
      }
      setPosts(data.posts);
      if (data.source) setDataSource(data.source);
      setEditingOriginalSlug(null);
      setMode("directory");
      setBanner({ kind: "ok", text: "Restored default TechForbs articles." });
    } finally {
      setSaving(false);
    }
  }

  function handleDiscardEdits() {
    if (editingOriginalSlug) {
      const existing = posts.find((p) => p.slug === editingOriginalSlug);
      if (existing) {
        openExistingPostEditor(existing);
        return;
      }
    }
    setMode("directory");
  }

  const allCategories = useMemo(() => {
    const set = new Set<string>(SUGGESTED_CATEGORIES);
    for (const p of posts) {
      if (p.category) set.add(p.category);
    }
    return Array.from(set).sort();
  }, [posts]);

  const postStats = useMemo(() => {
    const published = posts.filter((p) => (p.status ?? "published") === "published").length;
    const drafts = posts.length - published;
    const categories = new Set(posts.map((p) => p.category)).size;
    return { total: posts.length, published, drafts, categories };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const status: BlogPostStatus = post.status === "draft" ? "draft" : "published";
      if (statusFilter !== "all" && status !== statusFilter) return false;
      if (categoryFilter !== "all" && post.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q)
      );
    });
  }, [posts, searchQuery, statusFilter, categoryFilter]);

  const previewSlug = normalizeBlogSlug(draft.slug || draft.title || "your-post-slug");
  const liveSeoTitle = (draft.metaTitle || draft.title || "Article Title | TechForbs").trim();
  const liveSeoDesc = (
    draft.metaDescription ||
    draft.excerpt ||
    extractBlogExcerpt(draft.contentHtml, 155) ||
    "Add an SEO meta description to optimize Google search click-through."
  ).trim();
  const titleMeter = seoLengthStatus(draft.metaTitle.trim().length, 60);
  const descMeter = seoLengthStatus(draft.metaDescription.trim().length, 160);

  if (!authenticated) {
    return (
      <div className="tf-admin-shell" data-admin-theme={theme}>
        <div className="tf-adm-login-wrap">
          <div className="tf-adm-login-card">
            <div className="tf-adm-login-badge">TECHFORBS BLOG STUDIO</div>
            <h1 className="tf-adm-login-title">WordPress Blog Backend</h1>
            <p className="tf-adm-login-sub">
              Sign in with your administrator password to write, format, optimize SEO,
              and publish blog articles directly to MySQL.
            </p>

            {!adminConfigured && (
              <div className="tf-adm-banner is-error" style={{ marginBottom: "16px" }}>
                ADMIN_PASSWORD is not configured in environment variables.
              </div>
            )}

            <form onSubmit={handleLogin}>
              <div className="tf-adm-field">
                <label className="tf-adm-label" htmlFor="blog-admin-password">
                  Administrator Password
                </label>
                <input
                  id="blog-admin-password"
                  type="password"
                  className="tf-adm-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password to continue"
                  autoFocus
                  required
                />
              </div>

              {loginError && (
                <p style={{ color: "var(--adm-danger)", fontSize: "13px", margin: "10px 0 0" }}>
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="tf-adm-btn-primary"
                style={{ width: "100%", marginTop: "16px" }}
                disabled={loggingIn || !adminConfigured}
              >
                {loggingIn ? "Signing in…" : "Open Blog Publishing Studio →"}
              </button>
            </form>

            <div className="tf-adm-login-status">
              <span>{mysqlConfigured ? "● Hostinger MySQL Connected" : "Local JSON Sandbox"}</span>
              <Link href="/blog" className="tf-adm-login-back">
                View Public Blog ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tf-admin-shell" data-admin-theme={theme}>
      <div className="tf-adm-layout">
        <div
          className={`tf-adm-drawer-backdrop ${mobileMenuOpen ? "is-open" : ""}`}
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />

        <aside className={`tf-adm-sidebar ${mobileMenuOpen ? "is-open" : ""}`}>
          <div className="tf-adm-brand-bar">
            <div className="tf-adm-brand-lockup">
              <div className="tf-adm-brand-mark">TF</div>
              <div style={{ minWidth: 0 }}>
                <div className="tf-adm-brand-name">TechForbs Blog</div>
                <div className="tf-adm-brand-role">Publishing Studio</div>
              </div>
            </div>

            <button
              type="button"
              className="tf-adm-theme-trigger"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              title={`Theme: ${currentThemeMeta.name}`}
              aria-expanded={themeMenuOpen}
              aria-haspopup="menu"
              aria-label="Switch Blog Studio Theme"
            >
              <span className="tf-adm-theme-swatches" aria-hidden="true">
                <span
                  className="tf-adm-theme-dot"
                  style={{ backgroundColor: currentThemeMeta.swatches[0] }}
                />
                <span
                  className="tf-adm-theme-dot"
                  style={{ backgroundColor: currentThemeMeta.swatches[2] }}
                />
              </span>
              <span>Theme</span>
              <svg width="11" height="11" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" />
              </svg>
            </button>

            {themeMenuOpen && (
              <div className="tf-adm-theme-menu" role="menu" aria-label="Blog Studio Themes">
                <div className="tf-adm-theme-menu-head">Select Workspace Theme</div>
                {BLOG_ADMIN_THEMES.map((item) => {
                  const selected = theme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      className={`tf-adm-theme-opt ${selected ? "is-selected" : ""}`}
                      onClick={() => {
                        persistTheme(item.id);
                        setThemeMenuOpen(false);
                      }}
                    >
                      <span className="tf-adm-theme-opt-left">
                        <span
                          className="tf-adm-theme-preview"
                          style={{ backgroundColor: item.swatches[0] }}
                        >
                          <span
                            className="tf-adm-theme-preview-accent"
                            style={{ backgroundColor: item.swatches[2] }}
                          />
                        </span>
                        <span>
                          <div className="tf-adm-theme-opt-title">{item.name}</div>
                          <div className="tf-adm-theme-opt-desc">{item.tagline}</div>
                        </span>
                      </span>
                      {selected && (
                        <span className="tf-adm-theme-check" aria-hidden="true">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="tf-adm-db-pill" title="Active Blog Persistence Storage">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}>
              <span className="tf-adm-db-dot" />
              <span>
                {dataSource === "mysql"
                  ? "Hostinger MySQL Live"
                  : mysqlConfigured
                    ? "MySQL Configured"
                    : "Local JSON Sandbox"}
              </span>
            </span>
            <span className="tf-adm-sync-tag">SYNC</span>
          </div>

          <nav className="tf-adm-nav-scroll" aria-label="Blog Studio Navigation">
            <div className={`tf-adm-group ${mode === "directory" || mode === "auto-generate" || (mode === "editor" && editingOriginalSlug === null) ? "is-active-group" : ""}`}>
              <div className="tf-adm-group-head" style={{ cursor: "default" }}>
                <span className="tf-adm-group-left">
                  <svg className="tf-adm-group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 6h16M4 12h16M4 18h10" />
                  </svg>
                  <span>Blog Workspace</span>
                </span>
                <span className="tf-wp-count-pill">{postStats.total}</span>
              </div>
              <div className="tf-adm-sublist">
                <button
                  type="button"
                  onClick={openAutoGenerateWizard}
                  className={`tf-adm-add-card-nav tf-wp-auto-gen-nav ${
                    mode === "auto-generate" ? "is-active" : ""
                  }`}
                >
                  <span className="tf-adm-subbtn-label">✨ Auto Generate Post</span>
                  <span className="tf-wp-count-pill">AI-Free</span>
                </button>
                <button
                  type="button"
                  onClick={openNewPostEditor}
                  className={`tf-adm-add-card-nav ${
                    mode === "editor" && editingOriginalSlug === null ? "is-active" : ""
                  }`}
                >
                  <span>+ Write New Article</span>
                </button>
                <button
                  type="button"
                  className={`tf-adm-subbtn ${mode === "directory" ? "is-active" : ""}`}
                  onClick={() => {
                    setMode("directory");
                    setMobileMenuOpen(false);
                  }}
                >
                  <span className="tf-adm-subbtn-label">All Blog Posts</span>
                  <span className="tf-wp-count-pill">{postStats.total}</span>
                </button>
              </div>
            </div>

            <div className={`tf-adm-group ${mode === "editor" && editingOriginalSlug !== null ? "is-active-group" : ""}`}>
              <button
                type="button"
                className={`tf-adm-group-head ${mode === "editor" && editingOriginalSlug !== null ? "is-selected" : ""}`}
                onClick={() => setSidebarNavOpen((prev) => !prev)}
                aria-expanded={sidebarNavOpen}
              >
                <span className="tf-adm-group-left">
                  <svg className="tf-adm-group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <path d="M8 9h8M8 13h8M8 17h5" />
                  </svg>
                  <span>Quick Switch ({posts.length})</span>
                </span>
                <svg
                  className={`tf-adm-chevron ${sidebarNavOpen ? "is-open" : ""}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" />
                </svg>
              </button>
              {sidebarNavOpen && (
                <div className="tf-adm-sublist">
                  {posts.map((post) => {
                    const isPublished = (post.status ?? "published") === "published";
                    const isActive =
                      mode === "editor" && editingOriginalSlug === post.slug;
                    return (
                      <button
                        key={post.slug}
                        type="button"
                        className={`tf-adm-subbtn ${isActive ? "is-active" : ""}`}
                        onClick={() => openExistingPostEditor(post)}
                        title={post.title}
                      >
                        <span className="tf-adm-subbtn-label">{post.title}</span>
                        <span
                          className={`tf-wp-nav-dot ${
                            isPublished ? "is-published" : "is-draft"
                          }`}
                          title={isPublished ? "Published Live" : "Draft"}
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          <div className="tf-wp-sidebar-foot">
            <a
              href="/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="tf-adm-btn-secondary tf-adm-is-sm"
              style={{ width: "100%", textDecoration: "none" }}
            >
              View Live /blog Page ↗
            </a>

            <div style={{ display: "flex", gap: "8px" }}>
              {confirmReset ? (
                <>
                  <button
                    type="button"
                    className="tf-adm-btn-danger tf-adm-is-sm"
                    style={{ flex: 1 }}
                    disabled={saving}
                    onClick={handleResetDefaults}
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    className="tf-adm-btn-ghost tf-adm-is-sm"
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="tf-adm-btn-ghost tf-adm-is-sm"
                    style={{ flex: 1 }}
                    onClick={() => setConfirmReset(true)}
                    disabled={saving}
                  >
                    Restore Defaults
                  </button>
                  <button
                    type="button"
                    className="tf-adm-btn-ghost tf-adm-is-sm"
                    onClick={handleLogout}
                  >
                    Sign Out
                  </button>
                </>
              )}
            </div>
          </div>
        </aside>

        <main className="tf-adm-main">
          <header className="tf-adm-topbar">
            <div className="tf-adm-topbar-left">
              <button
                type="button"
                className="tf-adm-mobile-menu-btn"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Blog Studio Navigation"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div style={{ minWidth: 0 }}>
                <div className="tf-adm-crumb">
                  TechForbs Blog Manager ·{" "}
                  {mode === "directory"
                    ? "All Articles Overview"
                    : mode === "auto-generate"
                      ? "Global Source Auto-Generator"
                      : editingOriginalSlug
                        ? `Editing /blog/${editingOriginalSlug}`
                        : "New Article Draft"}
                </div>
                <h1 className="tf-adm-page-title">
                  {mode === "directory"
                    ? "Manage & Publish Blog Articles"
                    : mode === "auto-generate"
                      ? "Auto-Generate Researched Blog Article"
                      : draft.title.trim() || "Write a New Blog Article"}
                </h1>
              </div>
            </div>

            <div className="tf-adm-topbar-actions">
              {mode === "directory" ? (
                <>
                  <a
                    href="/blog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tf-adm-btn-secondary"
                  >
                    Open Public /blog ↗
                  </a>
                  <button
                    type="button"
                    className="tf-adm-btn-secondary"
                    onClick={openAutoGenerateWizard}
                  >
                    ✨ Auto Generate Post
                  </button>
                  <button
                    type="button"
                    className="tf-adm-btn-primary"
                    onClick={openNewPostEditor}
                  >
                    + Write New Article
                  </button>
                </>
              ) : mode === "auto-generate" ? (
                <button
                  type="button"
                  className="tf-adm-btn-ghost"
                  onClick={() => setMode("directory")}
                >
                  ← Back to All Posts
                </button>
              ) : (
                <>
                  <PublishTogglePill
                    visible={(draft.status ?? "published") === "published"}
                    onChange={(pub) =>
                      updateDraftField("status", pub ? "published" : "draft")
                    }
                    publishedLabel="Published Live"
                    hiddenLabel="Saved as Draft"
                  />

                  {editingOriginalSlug && (
                    <a
                      href={
                        (draft.status ?? "published") === "draft"
                          ? `/blog/${editingOriginalSlug}?preview=1`
                          : `/blog/${editingOriginalSlug}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tf-adm-btn-secondary"
                    >
                      {(draft.status ?? "published") === "draft"
                        ? "Preview Draft ↗"
                        : "View Live ↗"}
                    </a>
                  )}

                  <button
                    type="button"
                    className="tf-adm-btn-ghost"
                    onClick={handleDiscardEdits}
                    disabled={saving}
                  >
                    {editingOriginalSlug ? "Back to Posts" : "Cancel"}
                  </button>

                  {editingOriginalSlug &&
                    (confirmDeleteSlug === editingOriginalSlug ? (
                      <div style={{ display: "inline-flex", gap: "6px" }}>
                        <button
                          type="button"
                          className="tf-adm-btn-danger"
                          disabled={saving}
                          onClick={() => handleDeletePost(editingOriginalSlug)}
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          className="tf-adm-btn-ghost"
                          onClick={() => setConfirmDeleteSlug(null)}
                        >
                          Keep
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="tf-adm-btn-danger"
                        disabled={saving}
                        onClick={() => setConfirmDeleteSlug(editingOriginalSlug)}
                      >
                        Delete
                      </button>
                    ))}

                  <button
                    type="button"
                    className="tf-adm-btn-primary"
                    disabled={saving}
                    onClick={() => handleSavePost()}
                  >
                    {saving
                      ? "Saving…"
                      : (draft.status ?? "published") === "draft"
                        ? "Save Draft"
                        : editingOriginalSlug
                          ? "Update Live Article"
                          : "Publish Live Article"}
                  </button>
                </>
              )}
            </div>
          </header>

          <div className="tf-adm-canvas">
            {banner && (
              <div
                className={`tf-adm-banner ${banner.kind === "err" ? "is-error" : ""}`}
                role="status"
                style={{ marginBottom: "6px" }}
              >
                {banner.text}
              </div>
            )}

            {mode === "auto-generate" && (
              <AutoBlogWizard
                onCancel={() => setMode("directory")}
                onGenerated={(result) => {
                  setPosts(result.posts);
                  if (result.source) setDataSource(result.source);
                  setDraft({
                    ...result.post,
                    tags: Array.isArray(result.post.tags) ? [...result.post.tags] : [],
                  });
                  setEditingOriginalSlug(result.post.slug);
                  setSlugManuallyEdited(true);
                  setReadMinutesManuallyEdited(true);
                  setMode("editor");
                  setBanner({
                    kind: "ok",
                    text: `Generated "${result.post.title}" as Draft Preview (${result.sourcesAnalyzed} global sources analyzed · ${result.originalityScore}% verified unique · 3 bespoke visuals saved to MySQL).`,
                  });
                }}
              />
            )}

            {mode === "directory" && (
              <div>
                {showGuide ? (
                  <div className="tf-wp-guide-card">
                    <div className="tf-wp-guide-head">
                      <div>
                        <h2 className="tf-wp-guide-title">
                          How to Publish or Edit Articles on TechForbs.com
                        </h2>
                        <p className="tf-wp-guide-sub">
                          This workspace controls everything shown on the public{" "}
                          <strong>/blog</strong> page. Saved articles go directly to Hostinger
                          MySQL without touching code.
                        </p>
                      </div>
                      <button
                        type="button"
                        className="tf-adm-btn-ghost tf-adm-is-sm"
                        onClick={() => setShowGuide(false)}
                      >
                        Hide Guide
                      </button>
                    </div>
                    <div className="tf-wp-guide-steps">
                      <div className="tf-wp-guide-step">
                        <span className="tf-wp-guide-num">1</span>
                        <div>
                          <strong>Auto-Generate or Write Manually</strong>
                          <span>
                            Click <strong>✨ Auto Generate Post</strong> to answer category questions
                            and research global sources automatically, or click{" "}
                            <strong>+ Write New Article</strong>.
                          </span>
                        </div>
                      </div>
                      <div className="tf-wp-guide-step">
                        <span className="tf-wp-guide-num">2</span>
                        <div>
                          <strong>Add Cover, Text &amp; Images</strong>
                          <span>
                            Set your headline, upload a cover image, and write sections cleanly
                            using the Visual Editor, HTML tab, or Live Preview.
                          </span>
                        </div>
                      </div>
                      <div className="tf-wp-guide-step">
                        <span className="tf-wp-guide-num">3</span>
                        <div>
                          <strong>Check SEO &amp; Publish Live</strong>
                          <span>
                            Review the Google search preview, choose{" "}
                            <strong>Published Live</strong> (or Draft), and click{" "}
                            <strong>Publish Live Article</strong>.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
                    <button
                      type="button"
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                      onClick={() => setShowGuide(true)}
                    >
                      Show Publishing Guide
                    </button>
                  </div>
                )}

                <div className="tf-wp-directory-stats">
                  <div className="tf-wp-stat-card">
                    <span className="tf-wp-stat-label">Total Articles</span>
                    <span className="tf-wp-stat-value">{postStats.total}</span>
                  </div>
                  <div className="tf-wp-stat-card">
                    <span className="tf-wp-stat-label">Published Live</span>
                    <span className="tf-wp-stat-value">{postStats.published}</span>
                  </div>
                  <div className="tf-wp-stat-card">
                    <span className="tf-wp-stat-label">Drafts (Hidden)</span>
                    <span className="tf-wp-stat-value">{postStats.drafts}</span>
                  </div>
                  <div className="tf-wp-stat-card">
                    <span className="tf-wp-stat-label">Categories</span>
                    <span className="tf-wp-stat-value">{postStats.categories}</span>
                  </div>
                </div>

                <div className="tf-adm-card" style={{ marginBottom: "18px" }}>
                  <div className="tf-adm-card-head">
                    <div>
                      <h3 className="tf-adm-card-title">
                        Public /blog Listing Page Theme UI Template
                      </h3>
                      <p className="tf-adm-card-sub">
                        Switch how the main /blog index showcases your articles across desktop and
                        mobile. Applies live immediately via Hostinger MySQL.
                      </p>
                    </div>
                    <a
                      href="/blog"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      Preview /blog ↗
                    </a>
                  </div>

                  <div className="tf-wp-index-tpl-grid">
                    {BLOG_INDEX_TEMPLATES.map((tpl) => {
                      const active = pageSettings.indexTemplate === tpl.id;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          disabled={savingLayout}
                          onClick={() => handleUpdateBlogIndexTemplate(tpl.id)}
                          className={`tf-wp-choice-card ${active ? "is-selected" : ""}`}
                        >
                          <div className="tf-wp-tpl-head">
                            <span className="tf-wp-choice-title">{tpl.name}</span>
                            <span className="tf-wp-tpl-badge">
                              {active ? "Active on /blog" : tpl.badge}
                            </span>
                          </div>
                          <div className="tf-wp-choice-hint">{tpl.tagline}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="tf-wp-filter-bar">
                  <div className="tf-wp-filter-pills">
                    {(["all", "published", "draft"] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        className={`tf-wp-filter-pill ${statusFilter === st ? "is-active" : ""}`}
                        onClick={() => setStatusFilter(st)}
                      >
                        {st === "all"
                          ? `All (${postStats.total})`
                          : st === "published"
                            ? `Published (${postStats.published})`
                            : `Drafts (${postStats.drafts})`}
                      </button>
                    ))}
                  </div>

                  <div className="tf-wp-search-row">
                    <select
                      aria-label="Filter by Category"
                      className="tf-adm-select"
                      style={{ maxWidth: "190px" }}
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                    >
                      <option value="all">All Categories</option>
                      {allCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>

                    <input
                      type="search"
                      aria-label="Search blog posts"
                      className="tf-adm-input"
                      style={{ maxWidth: "260px" }}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search title, slug, author…"
                    />
                  </div>
                </div>

                {filteredPosts.length === 0 ? (
                  <AdminCard
                    title="No Matching Posts"
                    subtitle="Try clearing your search filters or start a brand-new blog article."
                  >
                    <button
                      type="button"
                      className="tf-adm-btn-primary"
                      onClick={openNewPostEditor}
                    >
                      + Write New Article
                    </button>
                  </AdminCard>
                ) : (
                  <div className="tf-wp-posts-list">
                    {filteredPosts.map((post) => {
                      const isPublished = (post.status ?? "published") === "published";
                      return (
                        <div key={post.slug} className="tf-wp-post-row">
                          <div className="tf-wp-post-thumb">
                            <img
                              src={post.coverImage}
                              alt={post.title}
                              title={post.title}
                              width={160}
                              height={120}
                              loading="lazy"
                            />
                          </div>

                          <div className="tf-wp-post-main">
                            <div className="tf-wp-post-title-line">
                              <button
                                type="button"
                                className="tf-wp-post-title"
                                onClick={() => openExistingPostEditor(post)}
                              >
                                {post.title}
                              </button>

                              <button
                                type="button"
                                className={`tf-wp-status-badge ${
                                  isPublished ? "is-published" : "is-draft"
                                }`}
                                onClick={() => handleQuickStatusToggle(post)}
                                disabled={saving}
                                title="Click to toggle Published / Draft status"
                              >
                                {isPublished ? "● Published Live" : "● Draft Only"}
                              </button>
                            </div>

                            <div className="tf-wp-post-meta">
                              <span className="tf-wp-category-pill">{post.category}</span>
                              <span className="tf-wp-tpl-pill-sm">
                                {BLOG_DETAIL_TEMPLATES.find(
                                  (t) => t.id === (post.templateId ?? "classic")
                                )?.name ?? "Classic Editorial"}
                              </span>
                              <span className="tf-wp-slug-code">/blog/{post.slug}</span>
                              <span>·</span>
                              <span>{post.formattedDate}</span>
                              <span>·</span>
                              <span>{post.author}</span>
                              <span>·</span>
                              <span>{post.readMinutes} min read</span>
                            </div>
                          </div>

                          <div className="tf-wp-row-actions">
                            <button
                              type="button"
                              className="tf-adm-btn-primary tf-adm-is-sm"
                              onClick={() => openExistingPostEditor(post)}
                            >
                              Edit Article
                            </button>
                            <button
                              type="button"
                              className="tf-adm-btn-secondary tf-adm-is-sm"
                              onClick={() => openDuplicatePost(post)}
                            >
                              Duplicate
                            </button>
                            <a
                              href={isPublished ? `/blog/${post.slug}` : `/blog/${post.slug}?preview=1`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="tf-adm-btn-ghost tf-adm-is-sm"
                            >
                              {isPublished ? "View ↗" : "Preview ↗"}
                            </a>
                            {confirmDeleteSlug === post.slug ? (
                              <>
                                <button
                                  type="button"
                                  className="tf-adm-btn-danger tf-adm-is-sm"
                                  disabled={saving}
                                  onClick={() => handleDeletePost(post.slug)}
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  className="tf-adm-btn-ghost tf-adm-is-sm"
                                  onClick={() => setConfirmDeleteSlug(null)}
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                className="tf-adm-btn-danger tf-adm-is-sm"
                                disabled={saving}
                                onClick={() => setConfirmDeleteSlug(post.slug)}
                              >
                                Delete
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {mode === "editor" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <div className="tf-wp-stepbar" aria-label="Editor Section Shortcuts">
                  <span className="tf-wp-stepbar-label">Quick Jump:</span>
                  <a href="#band-blog-card" className="tf-wp-stepbar-link">
                    1. Title, Category &amp; Cover Image
                  </a>
                  <a href="#band-blog-editor" className="tf-wp-stepbar-link">
                    2. Write Article Content
                  </a>
                  <a href="#band-blog-seo" className="tf-wp-stepbar-link">
                    3. Google SEO &amp; Live URL Preview
                  </a>
                </div>

                <AdminBandHeader
                  id="band-blog-card"
                  eyebrow="Step 1 · Basic Info, URL Slug & Cover Image"
                  title="Blog Card Listing (/blog) & Permalink"
                />

                <div className="tf-adm-grid-2">
                  <AdminCard
                    title="Headline, Permalink & Taxonomy"
                    subtitle="Controls the /blog listing card headline, category badge, and canonical URL."
                  >
                    <AdminField
                      id="blog-title"
                      label="Article Headline *"
                      value={draft.title}
                      onChange={(v) => updateDraftField("title", v)}
                      placeholder="e.g. How Headless Shopify Plus Scales Global Commerce"
                      maxLength={220}
                    />

                    <div className="tf-adm-grid-2">
                      <AdminField
                        id="blog-slug"
                        label="Permalink Slug (/blog/[slug])"
                        value={draft.slug}
                        onChange={(v) => {
                          setSlugManuallyEdited(true);
                          updateDraftField("slug", normalizeBlogSlug(v));
                        }}
                        placeholder="headless-shopify-plus-architecture"
                        hint={`Full URL: /blog/${previewSlug}`}
                      />

                      <div className="tf-adm-field">
                        <label className="tf-adm-label" htmlFor="blog-category">
                          Category *
                        </label>
                        <input
                          id="blog-category"
                          list="blog-category-suggestions"
                          type="text"
                          className="tf-adm-input"
                          value={draft.category}
                          onChange={(e) => updateDraftField("category", e.target.value)}
                          maxLength={80}
                          placeholder="e.g. Shopify Plus"
                        />
                        <datalist id="blog-category-suggestions">
                          {allCategories.map((cat) => (
                            <option key={cat} value={cat} />
                          ))}
                        </datalist>
                      </div>
                    </div>

                    <div className="tf-adm-grid-3">
                      <AdminField
                        id="blog-author"
                        label="Author Name"
                        value={draft.author}
                        onChange={(v) => updateDraftField("author", v)}
                        placeholder="TechForbs Editorial"
                        maxLength={100}
                      />

                      <div className="tf-adm-field">
                        <label className="tf-adm-label" htmlFor="blog-date">
                          Publish Date
                        </label>
                        <input
                          id="blog-date"
                          type="date"
                          className="tf-adm-input"
                          value={draft.date}
                          onChange={(e) => updateDraftField("date", e.target.value)}
                        />
                      </div>

                      <div className="tf-adm-field">
                        <label className="tf-adm-label" htmlFor="blog-read-mins">
                          Read Time (min)
                        </label>
                        <div style={{ display: "flex", gap: "6px" }}>
                          <input
                            id="blog-read-mins"
                            type="number"
                            min={1}
                            max={60}
                            className="tf-adm-input"
                            value={draft.readMinutes}
                            onChange={(e) => {
                              setReadMinutesManuallyEdited(true);
                              updateDraftField(
                                "readMinutes",
                                Math.max(1, Number.parseInt(e.target.value, 10) || 1)
                              );
                            }}
                          />
                          <button
                            type="button"
                            className="tf-adm-btn-ghost"
                            onClick={() => {
                              setReadMinutesManuallyEdited(false);
                              updateDraftField(
                                "readMinutes",
                                estimateReadMinutes(draft.contentHtml)
                              );
                            }}
                            title="Recalculate from word count"
                          >
                            Auto
                          </button>
                        </div>
                      </div>
                    </div>

                    <AdminStringChips
                      id="blog-tags"
                      label="Article Tags"
                      values={draft.tags ?? []}
                      onChange={(nextTags) => updateDraftField("tags", nextTags)}
                      placeholder="Add tag & press Enter (e.g. Next.js, Performance)"
                      maxItems={12}
                    />

                    <div className="tf-adm-field" style={{ marginTop: "6px" }}>
                      <label className="tf-adm-label">
                        Detail Page UI Design Template (/blog/[slug])
                      </label>
                      <div className="tf-wp-editor-tpl-grid">
                        {BLOG_DETAIL_TEMPLATES.map((tpl) => {
                          const active = (draft.templateId ?? "classic") === tpl.id;
                          return (
                            <button
                              key={tpl.id}
                              type="button"
                              onClick={() =>
                                updateDraftField("templateId", tpl.id as BlogDetailTemplateId)
                              }
                              className={`tf-wp-choice-card ${active ? "is-selected" : ""}`}
                            >
                              <div className="tf-wp-tpl-head">
                                <span className="tf-wp-choice-title">{tpl.name}</span>
                                <span className="tf-wp-tpl-badge">{tpl.badge}</span>
                              </div>
                              <div className="tf-wp-choice-hint">{tpl.tagline}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </AdminCard>

                  <AdminCard
                    title="Featured Cover Image & Excerpt"
                    subtitle="Uploaded straight to Hostinger MySQL (max 5 MB PNG, JPG, WEBP, AVIF)."
                  >
                    <AdminImageField
                      id="blog-cover-image"
                      label="Featured Cover Image *"
                      value={draft.coverImage}
                      uploadKey="blog-cover"
                      uploadingKey={uploadingKey}
                      onUploadAsset={uploadBlogAsset}
                      onChange={(url) => updateDraftField("coverImage", url)}
                      placeholder="/api/blog/media/... or /images/..."
                    />

                    <div style={{ marginTop: "6px" }}>
                      <AdminTextArea
                        id="blog-excerpt"
                        label="Card Summary / Excerpt"
                        value={draft.excerpt}
                        onChange={(v) => updateDraftField("excerpt", v)}
                        rows={4}
                        maxLength={400}
                        placeholder="Short summary for cards and social shares (auto-generated if left blank)"
                      />
                      <button
                        type="button"
                        className="tf-adm-btn-ghost"
                        style={{ marginTop: "6px" }}
                        onClick={() =>
                          updateDraftField(
                            "excerpt",
                            extractBlogExcerpt(draft.contentHtml, 180)
                          )
                        }
                      >
                        Auto-Extract Excerpt from Body
                      </button>
                    </div>
                  </AdminCard>
                </div>

                <AdminBandHeader
                  id="band-blog-editor"
                  eyebrow="Step 2 · Write Article Content & Insert Media"
                  title="Article Content Editor (/blog/[slug])"
                />

                <AdminCard
                  title="WordPress Visual & HTML Article Composer"
                  subtitle="Format headings, bullet lists, blockquotes, links, code snippets, or insert MySQL-hosted inline figures with SEO Alt & Title attributes."
                >
                  <WordPressBodyEditor
                    html={draft.contentHtml}
                    onChange={(nextHtml) => updateDraftField("contentHtml", nextHtml)}
                    title={draft.title}
                    category={draft.category}
                    author={draft.author}
                    formattedDate={draft.formattedDate || formatBlogDate(draft.date)}
                    readMinutes={draft.readMinutes}
                    coverImage={draft.coverImage}
                    onUploadInlineImage={(file) =>
                      postBlogUploadFile(file, "blog-inline")
                    }
                  />
                </AdminCard>

                <AdminBandHeader
                  id="band-blog-seo"
                  eyebrow="Step 3 · Search Engine Optimization & Live Status"
                  title="SEO Meta & Google Snippet Preview"
                />

                <AdminCard
                  title="Search Engine Settings (Yoast / RankMath Style)"
                  subtitle="Populates <head> meta title, meta description, OpenGraph card, and dynamic sitemap.xml when Published."
                >
                  <div className="tf-adm-grid-2">
                    <div>
                      <AdminField
                        id="blog-meta-title"
                        label="SEO Meta Title"
                        value={draft.metaTitle}
                        onChange={(v) => updateDraftField("metaTitle", v)}
                        maxLength={220}
                        placeholder="Defaults to: Article Headline | TechForbs"
                      />
                      <div className="tf-wp-meter-row">
                        <span>Recommended Google Title length: up to 60 characters</span>
                        <span className={titleMeter.className}>{titleMeter.label}</span>
                      </div>
                    </div>

                    <div>
                      <AdminTextArea
                        id="blog-meta-desc"
                        label="SEO Meta Description"
                        value={draft.metaDescription}
                        onChange={(v) => updateDraftField("metaDescription", v)}
                        rows={3}
                        maxLength={500}
                        placeholder="Defaults to article excerpt if left blank"
                      />
                      <div className="tf-wp-meter-row">
                        <span>Recommended Google Description length: up to 160 characters</span>
                        <span className={descMeter.className}>{descMeter.label}</span>
                      </div>
                    </div>
                  </div>

                  <div className="tf-wp-serp-box">
                    <div className="tf-wp-serp-label">Google Search Result Preview</div>
                    <div className="tf-wp-serp-url">
                      https://www.techforbs.com/blog/{previewSlug}
                    </div>
                    <div className="tf-wp-serp-title">{liveSeoTitle}</div>
                    <div className="tf-wp-serp-desc">{liveSeoDesc}</div>
                  </div>

                  <div style={{ marginTop: "14px" }}>
                    <AdminField
                      id="blog-copyright-notice"
                      label="Article Ownership & Copyright Notice"
                      value={draft.copyrightNotice || ""}
                      onChange={(v) => updateDraftField("copyrightNotice", v)}
                      maxLength={400}
                      placeholder="© 2026 TechForbs Services Pvt. Ltd. Original editorial article crafted for TechForbs."
                    />
                  </div>
                </AdminCard>

                {draft.researchSources && draft.researchSources.length > 0 && (
                  <AdminCard
                    title="Verified Global Research Sources & Originality Audit"
                    subtitle={
                      draft.generationMeta
                        ? `${draft.generationMeta.sourcesAnalyzed} global sources consulted · ${draft.generationMeta.originalityScore}% verified unique copy (0% verbatim copy overlap)`
                        : "External industry references consulted for original research synthesis"
                    }
                  >
                    <div className="tf-wp-sources-list">
                      {draft.researchSources.map((src) => (
                        <a
                          key={src.url}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tf-wp-source-item"
                        >
                          <div>
                            <strong>{src.title}</strong>
                            <span>
                              {src.publisher}
                              {src.publishedAt ? ` · ${src.publishedAt}` : ""}
                            </span>
                          </div>
                          <span>Inspect Source ↗</span>
                        </a>
                      ))}
                    </div>
                  </AdminCard>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
