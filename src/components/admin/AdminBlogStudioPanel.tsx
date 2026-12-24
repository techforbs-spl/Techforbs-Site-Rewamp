"use client";

import React, { useState } from "react";
import type {
  BlogDetailTemplateId,
  BlogFaqItem,
  BlogIndexTemplateId,
  BlogPost,
} from "@/data/blogPosts";
import {
  BLOG_DETAIL_TEMPLATES,
  BLOG_INDEX_TEMPLATES,
} from "@/data/blogTemplates";
import {
  extractBlogExcerpt,
  formatBlogDate,
  getVisibleBlogFaqs,
  normalizeBlogSlug,
} from "@/lib/blogHelpers";
import {
  AdminCard,
  AdminField,
  AdminImageField,
  AdminTextArea,
  GalleryCardOrderBar,
  PublishTogglePill,
  useGalleryDragSort,
} from "@/components/admin/AdminSharedControls";
import { AutoBlogWizard } from "@/components/blog-admin/AutoBlogWizard";
import { WordPressBodyEditor } from "@/components/blog-admin/WordPressBodyEditor";
import type { BlogStudioController } from "@/components/admin/useBlogStudioController";

type BlogEditorTab = "card" | "content" | "seo" | "faq";

const BLOG_EDITOR_STEPS: BlogEditorTab[] = ["card", "content", "seo", "faq"];

const BLOG_NEXT_STEP_LABEL: Record<BlogEditorTab, string> = {
  card: "Next: Article Body →",
  content: "Next: Google SEO & Sources →",
  seo: "Next: Blog FAQs (Optional) →",
  faq: "",
};

function seoLengthStatus(len: number, idealMax: number): {
  label: string;
  className: string;
} {
  if (len === 0) return { label: "Auto-filled", className: "tf-wp-meter-warn" };
  if (len <= idealMax) return { label: `${len}/${idealMax} optimal`, className: "tf-wp-meter-ok" };
  if (len <= idealMax + 25) return { label: `${len}/${idealMax} slightly long`, className: "tf-wp-meter-warn" };
  return { label: `${len}/${idealMax} truncated`, className: "tf-wp-meter-over" };
}

export default function AdminBlogStudioPanel({ blog }: { blog: BlogStudioController }) {
  const {
    posts,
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
    handleSavePost,
    handleQuickStatusToggle,
    handleReorderPosts,
    handleDeletePost,
    handleResetDefaults,
    onToast,
    onSourceSync,
  } = blog;

  const canDragPosts =
    statusFilter === "all" && categoryFilter === "all" && !searchQuery.trim() && !saving;

  const { positionMap, handleMovePosition, getDragProps } = useGalleryDragSort({
    items: posts,
    getId: (p) => p.slug,
    getLabel: (p) => p.title,
    canDrag: canDragPosts,
    onCommitOrder: handleReorderPosts,
  });

  const [tabState, setTabState] = useState<{ key: string; tab: BlogEditorTab }>({
    key: "",
    tab: "card",
  });
  const editorTabKey = `${mode}:${blog.editingOriginalSlug ?? "new"}`;
  const editorTab: BlogEditorTab = tabState.key === editorTabKey ? tabState.tab : "card";
  const setEditorTab = (tab: BlogEditorTab) => setTabState({ key: editorTabKey, tab });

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
            coverImageAlt: result.post.coverImageAlt || "",
            coverImageTitle: result.post.coverImageTitle || "",
            tags: Array.isArray(result.post.tags) ? [...result.post.tags] : [],
            faqTitle: result.post.faqTitle || "",
            faqs: Array.isArray(result.post.faqs)
              ? result.post.faqs.map((item) => ({ ...item }))
              : [],
          });
          setEditingOriginalSlug(result.post.slug);
          setSlugManuallyEdited(true);
          setReadMinutesManuallyEdited(true);
          setEditorTab("card");
          setMode("editor");
          onToast(
            "success",
            `Generated "${result.post.title}" as Draft Preview (${result.sourcesAnalyzed} sources · ${result.originalityScore}% unique).`
          );
        }}
      />
    );
  }

  if (mode === "editor") {
    const blogFaqs = Array.isArray(draft.faqs) ? draft.faqs : [];
    const currentStepIdx = BLOG_EDITOR_STEPS.indexOf(editorTab);

    const updateBlogFaqs = (nextFaqs: BlogFaqItem[]) =>
      updateDraftField("faqs", nextFaqs);

    const addBlogFaqItem = () =>
      updateBlogFaqs([
        ...blogFaqs,
        {
          id: `blog-faq-${Date.now()}-${blogFaqs.length + 1}`,
          question: "",
          answer: "",
          visible: true,
        },
      ]);

    const updateSingleBlogFaq = (index: number, patch: Partial<BlogFaqItem>) => {
      const next = [...blogFaqs];
      next[index] = { ...next[index], ...patch };
      updateBlogFaqs(next);
    };

    const moveBlogFaq = (index: number, delta: -1 | 1) => {
      const target = index + delta;
      if (target < 0 || target >= blogFaqs.length) return;
      const next = [...blogFaqs];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      updateBlogFaqs(next);
    };

    return (
      <div className="tf-admin-stack">
        {/* Portfolio-Matched Top Navigation & Tab Pills */}
        <div className="tf-adm-tabs-row">
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              className="tf-adm-btn-ghost tf-adm-is-sm"
              onClick={() => setMode("directory")}
            >
              ← All Blog Articles
            </button>

            <div className="tf-adm-tabs-pills" role="tablist" aria-label="Article Editor Sections">
              <button
                type="button"
                role="tab"
                aria-selected={editorTab === "card"}
                className={`tf-adm-tab-btn ${editorTab === "card" ? "is-active" : ""}`}
                onClick={() => setEditorTab("card")}
              >
                01 · Card &amp; Cover
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={editorTab === "content"}
                className={`tf-adm-tab-btn ${editorTab === "content" ? "is-active" : ""}`}
                onClick={() => setEditorTab("content")}
              >
                02 · Article Body
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={editorTab === "seo"}
                className={`tf-adm-tab-btn ${editorTab === "seo" ? "is-active" : ""}`}
                onClick={() => setEditorTab("seo")}
              >
                03 · Google SEO &amp; Sources
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={editorTab === "faq"}
                className={`tf-adm-tab-btn ${editorTab === "faq" ? "is-active" : ""}`}
                onClick={() => setEditorTab("faq")}
              >
                04 · Blog FAQs{blogFaqs.length > 0 ? ` (${blogFaqs.length})` : ""}
              </button>
            </div>
          </div>

          <span className="tf-adm-hint">/blog/{previewSlug}</span>
        </div>

        {editorTab === "card" && (
          <div className="tf-adm-grid-2">
            <AdminCard title="Article Identity & Taxonomy">
              <AdminField
                id="blog-title"
                label="Headline *"
                value={draft.title}
                onChange={(v) => updateDraftField("title", v)}
                placeholder="e.g. How Headless Shopify Plus Scales Global Commerce"
                maxLength={220}
              />

              <div className="tf-adm-grid-2">
                <AdminField
                  id="blog-slug"
                  label="URL Slug (/blog/[slug])"
                  value={draft.slug}
                  onChange={(v) => {
                    setSlugManuallyEdited(true);
                    updateDraftField("slug", normalizeBlogSlug(v));
                  }}
                  placeholder="headless-shopify-plus"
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
                  label="Author"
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
                          Math.max(
                            1,
                            Math.round(
                              draft.contentHtml
                                .replace(/<[^>]+>/g, " ")
                                .trim()
                                .split(/\s+/).length / 200
                            )
                          )
                        );
                      }}
                      title="Recalculate from word count"
                    >
                      Auto
                    </button>
                  </div>
                </div>
              </div>
            </AdminCard>

            <AdminCard title="Cover Visual & Page Style">
              <AdminImageField
                id="blog-cover-image"
                label="Featured Cover Image *"
                value={draft.coverImage}
                uploadKey="blog-cover"
                uploadingKey={uploadingKey}
                onUploadAsset={uploadBlogAsset}
                onChange={(url) => updateDraftField("coverImage", url)}
                placeholder="/api/blog/media/... or /images/..."
                previewLayout="featured"
                altValue={draft.coverImageAlt || ""}
                onAltChange={(alt) => updateDraftField("coverImageAlt", alt)}
                altPlaceholder="e.g. Technical e-commerce checkout errors (defaults to headline if blank)"
                titleValue={draft.coverImageTitle || ""}
                onTitleChange={(t) => updateDraftField("coverImageTitle", t)}
                titlePlaceholder="e.g. Beyond Cart Abandonment Cover (defaults to alt text if blank)"
              />

              <div className="tf-adm-field">
                <label className="tf-adm-label">Article Page Template</label>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {BLOG_DETAIL_TEMPLATES.map((tpl) => {
                    const active = (draft.templateId ?? "classic") === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() =>
                          updateDraftField("templateId", tpl.id as BlogDetailTemplateId)
                        }
                        className={
                          active ? "tf-adm-btn-primary tf-adm-is-sm" : "tf-adm-btn-secondary tf-adm-is-sm"
                        }
                        title={tpl.tagline}
                      >
                        {tpl.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </AdminCard>
          </div>
        )}

        {editorTab === "content" && (
          <AdminCard title="Article Content Composer">
            <WordPressBodyEditor
              html={draft.contentHtml}
              onChange={(nextHtml) => updateDraftField("contentHtml", nextHtml)}
              title={draft.title}
              category={draft.category}
              author={draft.author}
              formattedDate={draft.formattedDate || formatBlogDate(draft.date)}
              readMinutes={draft.readMinutes}
              coverImage={draft.coverImage}
              coverImageAlt={draft.coverImageAlt}
              coverImageTitle={draft.coverImageTitle}
              onUploadInlineImage={(file) => postBlogUploadFile(file, "blog-inline")}
            />
          </AdminCard>
        )}

        {editorTab === "seo" && (
          <div className="tf-admin-stack">
            <AdminCard title="Search Engine Optimization & Preview">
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
                    <span>Recommended: ≤ 60 chars</span>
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
                    placeholder="Auto-generated from article content if blank"
                  />
                  <div className="tf-wp-meter-row">
                    <span>Recommended: ≤ 160 chars</span>
                    <span className={descMeter.className}>{descMeter.label}</span>
                  </div>
                </div>
              </div>

              <div className="tf-wp-serp-box">
                <div className="tf-wp-serp-label">Search Snippet Preview</div>
                <div className="tf-wp-serp-url">
                  https://www.techforbs.com/blog/{previewSlug}
                </div>
                <div className="tf-wp-serp-title">{liveSeoTitle}</div>
                <div className="tf-wp-serp-desc">{liveSeoDesc}</div>
              </div>

              <AdminField
                id="blog-copyright-notice"
                label="Copyright Notice"
                value={draft.copyrightNotice || ""}
                onChange={(v) => updateDraftField("copyrightNotice", v)}
                maxLength={400}
                placeholder="© 2026 TechForbs Services Pvt. Ltd."
              />
            </AdminCard>

            {draft.researchSources && draft.researchSources.length > 0 && (
              <AdminCard
                title="Research Sources"
                subtitle={
                  draft.generationMeta
                    ? `${draft.generationMeta.sourcesAnalyzed} sources consulted · ${draft.generationMeta.originalityScore}% unique`
                    : undefined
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
                      <span>Inspect ↗</span>
                    </a>
                  ))}
                </div>
              </AdminCard>
            )}
          </div>
        )}

        {editorTab === "faq" && (
          <div className="tf-admin-stack">
            <AdminCard
              title="Blog FAQ Section (Optional)"
              subtitle="Optionally add article-specific FAQs shown cleanly on this blog page. Not required to publish."
            >
              <AdminField
                id="blog-faq-title"
                label="FAQ Section Heading"
                value={draft.faqTitle || ""}
                onChange={(v) => updateDraftField("faqTitle", v)}
                maxLength={160}
                placeholder="Frequently Asked Questions"
              />
            </AdminCard>

            <AdminCard
              title={`FAQ Items (${blogFaqs.length})`}
              subtitle="Add Q&As whenever available. Blogs without FAQs publish normally with no FAQ block shown."
              rightAction={
                <button
                  type="button"
                  onClick={addBlogFaqItem}
                  className="tf-adm-btn-primary tf-adm-is-sm"
                >
                  + Add FAQ Item
                </button>
              }
            >
              {blogFaqs.length === 0 ? (
                <div className="tf-adm-upload-box" style={{ alignItems: "flex-start" }}>
                  <p style={{ margin: 0, fontSize: "13px", color: "var(--adm-ink-body)" }}>
                    No FAQs added to this article yet. FAQs are completely optional — you can
                    publish this blog right away and add or update FAQs anytime.
                  </p>
                  <button
                    type="button"
                    onClick={addBlogFaqItem}
                    className="tf-adm-btn-secondary tf-adm-is-sm"
                  >
                    + Add First FAQ
                  </button>
                </div>
              ) : (
                blogFaqs.map((faqItem, idx) => {
                  const hasPartialText =
                    (faqItem.question.trim().length > 0) !==
                    (faqItem.answer.trim().length > 0);
                  return (
                    <div key={faqItem.id || idx} className="tf-adm-item-row">
                      <div className="tf-adm-item-bar">
                        <span className="tf-adm-item-num">
                          Q{idx + 1}
                          {hasPartialText && (
                            <span className="tf-adm-hint" style={{ fontWeight: 500 }}>
                              · Fill both Question &amp; Answer to display live
                            </span>
                          )}
                        </span>
                        <div className="tf-adm-item-controls">
                          <PublishTogglePill
                            visible={faqItem.visible !== false}
                            onChange={(visible) => updateSingleBlogFaq(idx, { visible })}
                          />
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveBlogFaq(idx, -1)}
                            className="tf-adm-btn-ghost tf-adm-is-sm"
                            title="Move up"
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            disabled={idx === blogFaqs.length - 1}
                            onClick={() => moveBlogFaq(idx, 1)}
                            className="tf-adm-btn-ghost tf-adm-is-sm"
                            title="Move down"
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateBlogFaqs(blogFaqs.filter((_, i) => i !== idx))
                            }
                            className="tf-adm-btn-danger tf-adm-is-sm"
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      <AdminField
                        id={`blog-faq-q-${idx}`}
                        label="Question"
                        value={faqItem.question}
                        onChange={(question) => updateSingleBlogFaq(idx, { question })}
                        maxLength={300}
                        placeholder="e.g. How does this approach improve store conversion speed?"
                      />

                      <AdminTextArea
                        id={`blog-faq-a-${idx}`}
                        label="Answer"
                        value={faqItem.answer}
                        onChange={(answer) => updateSingleBlogFaq(idx, { answer })}
                        rows={3}
                        maxLength={2000}
                        placeholder="Provide a clear, practical answer for blog readers..."
                      />
                    </div>
                  );
                })
              )}
            </AdminCard>
          </div>
        )}

        {/* Bottom Tab Flow Actions */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            className="tf-adm-btn-ghost tf-adm-is-sm"
            onClick={() => setMode("directory")}
          >
            ← Back to All Articles
          </button>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {currentStepIdx > 0 && (
              <button
                type="button"
                className="tf-adm-btn-secondary tf-adm-is-sm"
                onClick={() => setEditorTab(BLOG_EDITOR_STEPS[currentStepIdx - 1])}
              >
                ← Previous Step
              </button>
            )}
            {currentStepIdx < BLOG_EDITOR_STEPS.length - 1 ? (
              <button
                type="button"
                className="tf-adm-btn-primary tf-adm-is-sm"
                onClick={() => setEditorTab(BLOG_EDITOR_STEPS[currentStepIdx + 1])}
              >
                {BLOG_NEXT_STEP_LABEL[editorTab]}
              </button>
            ) : (
              <button
                type="button"
                className="tf-adm-btn-primary tf-adm-is-sm"
                disabled={saving}
                onClick={() => handleSavePost()}
              >
                {saving
                  ? "Saving…"
                  : (draft.status ?? "published") === "draft"
                    ? "Save Draft"
                    : blog.editingOriginalSlug
                      ? "Update Live Article"
                      : "Publish Live Article"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // GALLERY DIRECTORY MODE (Matches Portfolio Gallery Aesthetic 1:1)
  return (
    <div className="tf-admin-stack">
      {/* Hairline Filter, Search & Compact /blog Layout Strip */}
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
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}>
          {(["all", "published", "draft"] as const).map((st) => (
            <button
              key={st}
              type="button"
              className={
                statusFilter === st
                  ? "tf-adm-btn-primary tf-adm-is-sm"
                  : "tf-adm-btn-ghost tf-adm-is-sm"
              }
              onClick={() => setStatusFilter(st)}
            >
              {st === "all"
                ? `All (${postStats.total})`
                : st === "published"
                  ? `Live (${postStats.published})`
                  : `Drafts (${postStats.drafts})`}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
          <select
            aria-label="Public /blog layout template"
            className="tf-adm-select"
            style={{ width: "auto", minWidth: "170px", background: "var(--adm-surface)" }}
            disabled={savingLayout}
            value={pageSettings.indexTemplate}
            onChange={(e) =>
              handleUpdateBlogIndexTemplate(e.target.value as BlogIndexTemplateId)
            }
            title="Public /blog listing layout template"
          >
            {BLOG_INDEX_TEMPLATES.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>
                Layout: {tpl.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            className="tf-adm-select"
            style={{ width: "auto", minWidth: "140px", background: "var(--adm-surface)" }}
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
            aria-label="Filter blog articles"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles..."
            className="tf-adm-input"
            style={{ maxWidth: "210px", background: "var(--adm-surface)" }}
          />
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <AdminCard title="No Matching Articles">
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
              onClick={() => {
                setEditorTab("card");
                openNewPostEditor();
              }}
            >
              + Write New Article
            </button>
          </div>
        </AdminCard>
      ) : (
        <div className="tf-pf-admin-grid">
          {filteredPosts.map((post: BlogPost) => {
            const isPublished = (post.status ?? "published") === "published";
            const tplName =
              BLOG_DETAIL_TEMPLATES.find((t) => t.id === (post.templateId ?? "classic"))
                ?.name ?? "Classic";
            const visibleFaqCount = getVisibleBlogFaqs(post.faqs).length;
            const globalPos = positionMap.get(post.slug) ?? 1;
            const { isDragging, isDropTarget, ...dragEventProps } = getDragProps(post);

            return (
              <article
                key={post.slug}
                {...dragEventProps}
                className={`tf-pf-gallery-item ${isDragging ? "is-dragging" : ""} ${
                  isDropTarget ? "is-drop-target" : ""
                } ${!isPublished ? "is-card-hidden" : ""}`}
              >
                <GalleryCardOrderBar
                  itemLabel={post.title}
                  position={globalPos}
                  totalCount={posts.length}
                  visible={isPublished}
                  canDrag={canDragPosts}
                  busy={saving}
                  visibleLabel="Live"
                  hiddenLabel="Hidden"
                  onMovePosition={(pos) => handleMovePosition(post, pos)}
                  onToggleVisible={() => handleQuickStatusToggle(post)}
                />

                <div
                  className="tf-pf-gallery-visual"
                  style={{ backgroundColor: "#14171f" }}
                  onClick={() => {
                    setEditorTab("card");
                    openExistingPostEditor(post);
                  }}
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    title={post.title}
                    width={520}
                    height={310}
                    loading="lazy"
                    className="tf-pf-admin-img"
                  />
                </div>

                <div className="tf-pf-gallery-meta">
                  <div style={{ minWidth: 0 }}>
                    <span className="tf-pf-admin-brand">{post.category}</span>

                    <h3
                      className="tf-pf-admin-title"
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        setEditorTab("card");
                        openExistingPostEditor(post);
                      }}
                    >
                      {post.title}
                    </h3>

                    <p className="tf-pf-gallery-sub">
                      {post.readMinutes} min · {post.formattedDate} · {tplName}
                      {visibleFaqCount > 0 ? ` · ${visibleFaqCount} FAQ${visibleFaqCount === 1 ? "" : "s"}` : ""}
                    </p>
                  </div>

                  <div className="tf-pf-gallery-actions">
                    <button
                      type="button"
                      className="tf-adm-btn-secondary tf-adm-is-sm"
                      onClick={() => {
                        setEditorTab("card");
                        openExistingPostEditor(post);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                      onClick={() => {
                        setEditorTab("card");
                        openDuplicatePost(post);
                      }}
                      title="Duplicate article"
                    >
                      Copy
                    </button>
                    <a
                      href={isPublished ? `/blog/${post.slug}` : `/blog/${post.slug}?preview=1`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                      title={isPublished ? `Open /blog/${post.slug}` : "Preview Draft"}
                    >
                      ↗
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
              </article>
            );
          })}
        </div>
      )}

      {/* Subtle Footer Utility */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "8px",
          paddingTop: "12px",
          borderTop: "1px solid var(--adm-border)",
        }}
      >
        {confirmReset ? (
          <>
            <button
              type="button"
              className="tf-adm-btn-danger tf-adm-is-sm"
              disabled={saving}
              onClick={handleResetDefaults}
            >
              Confirm Restore Defaults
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
