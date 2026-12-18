"use client";

import React from "react";
import type { BlogDetailTemplateId, BlogPost } from "@/data/blogPosts";
import {
  BLOG_DETAIL_TEMPLATES,
  BLOG_INDEX_TEMPLATES,
} from "@/data/blogTemplates";
import {
  extractBlogExcerpt,
  formatBlogDate,
  normalizeBlogSlug,
} from "@/lib/blogHelpers";
import {
  AdminBandHeader,
  AdminCard,
  AdminField,
  AdminImageField,
  AdminStringChips,
  AdminTextArea,
} from "@/components/admin/AdminSharedControls";
import { AutoBlogWizard } from "@/components/blog-admin/AutoBlogWizard";
import { WordPressBodyEditor } from "@/components/blog-admin/WordPressBodyEditor";
import type { BlogStudioController } from "@/components/admin/useBlogStudioController";

function seoLengthStatus(len: number, idealMax: number): {
  label: string;
  className: string;
} {
  if (len === 0) return { label: "Auto-filled from article", className: "tf-wp-meter-warn" };
  if (len <= idealMax) return { label: `${len}/${idealMax} optimal`, className: "tf-wp-meter-ok" };
  if (len <= idealMax + 25) return { label: `${len}/${idealMax} slightly long`, className: "tf-wp-meter-warn" };
  return { label: `${len}/${idealMax} truncated in Google`, className: "tf-wp-meter-over" };
}

export default function AdminBlogStudioPanel({ blog }: { blog: BlogStudioController }) {
  const {
    pageSettings,
    savingLayout,
    mode,
    setMode,
    setPosts,
    setDraft,
    setEditingOriginalSlug,
    setSlugManuallyEdited,
    setReadMinutesManuallyEdited,
    draft,
    updateDraftField,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    saving,
    uploadingKey,
    confirmDeleteSlug,
    setConfirmDeleteSlug,
    confirmReset,
    setConfirmReset,
    showGuide,
    setShowGuide,
    allCategories,
    postStats,
    filteredPosts,
    postBlogUploadFile,
    uploadBlogAsset,
    openAutoGenerateWizard,
    openNewPostEditor,
    openExistingPostEditor,
    openDuplicatePost,
    handleUpdateBlogIndexTemplate,
    handleQuickStatusToggle,
    handleDeletePost,
    handleResetDefaults,
    onToast,
    onSourceSync,
  } = blog;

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

  if (mode === "auto-generate") {
    return (
      <AutoBlogWizard
        onCancel={() => setMode("directory")}
        onGenerated={(result) => {
          setPosts(result.posts);
          if (result.source && onSourceSync) onSourceSync(result.source);
          setDraft({
            ...result.post,
            tags: Array.isArray(result.post.tags) ? [...result.post.tags] : [],
          });
          setEditingOriginalSlug(result.post.slug);
          setSlugManuallyEdited(true);
          setReadMinutesManuallyEdited(true);
          setMode("editor");
          onToast(
            "success",
            `Generated "${result.post.title}" as Draft Preview (${result.sourcesAnalyzed} global sources analyzed · ${result.originalityScore}% verified unique · 3 bespoke visuals saved to MySQL).`
          );
        }}
      />
    );
  }

  if (mode === "editor") {
    return (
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
                        Math.max(1, Math.round(draft.contentHtml.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length / 200))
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
            onUploadInlineImage={(file) => postBlogUploadFile(file, "blog-inline")}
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
    );
  }

  // DIRECTORY MODE
  return (
    <div>
      {showGuide ? (
        <div className="tf-wp-guide-card">
          <div className="tf-wp-guide-head">
            <div>
              <h2 className="tf-wp-guide-title">
                How to Publish or Edit Articles on TechForbs.com
              </h2>
              <p className="tf-wp-guide-sub">
                This studio controls everything shown on the public{" "}
                <strong>/blog</strong> page. Saved articles go directly to Hostinger MySQL without
                touching code.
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
                  Click <strong>✨ Auto Generate Post</strong> to answer category questions and
                  research global sources automatically, or click{" "}
                  <strong>+ Write New Article</strong>.
                </span>
              </div>
            </div>
            <div className="tf-wp-guide-step">
              <span className="tf-wp-guide-num">2</span>
              <div>
                <strong>Add Cover, Text &amp; Images</strong>
                <span>
                  Set your headline, upload a cover image, and write sections cleanly using the
                  Visual Editor, HTML tab, or Live Preview.
                </span>
              </div>
            </div>
            <div className="tf-wp-guide-step">
              <span className="tf-wp-guide-num">3</span>
              <div>
                <strong>Check SEO &amp; Publish Live</strong>
                <span>
                  Review the Google search preview, choose <strong>Published Live</strong> (or
                  Draft), and click <strong>Publish Live Article</strong>.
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
              Switch how the main /blog index showcases your articles across desktop and mobile.
              Applies live immediately via Hostinger MySQL.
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
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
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
          </div>
        </AdminCard>
      ) : (
        <div className="tf-wp-posts-list">
          {filteredPosts.map((post: BlogPost) => {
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

      <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "18px" }}>
        {confirmReset ? (
          <>
            <button
              type="button"
              className="tf-adm-btn-danger tf-adm-is-sm"
              disabled={saving}
              onClick={handleResetDefaults}
            >
              Confirm Restore Default Articles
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
          <button
            type="button"
            className="tf-adm-btn-ghost tf-adm-is-sm"
            disabled={saving}
            onClick={() => setConfirmReset(true)}
          >
            Restore Default Articles
          </button>
        )}
      </div>
    </div>
  );
}
