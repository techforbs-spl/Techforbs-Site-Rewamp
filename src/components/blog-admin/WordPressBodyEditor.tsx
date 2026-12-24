"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

type EditorTab = "visual" | "html" | "preview";

interface WordPressBodyEditorProps {
  html: string;
  onChange: (nextHtml: string) => void;
  title: string;
  category: string;
  author: string;
  formattedDate: string;
  readMinutes: number;
  coverImage: string;
  coverImageAlt?: string;
  coverImageTitle?: string;
  onUploadInlineImage: (file: File) => Promise<string | null>;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function countPlainWords(html: string): number {
  const plain = html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!plain) return 0;
  return plain.split(" ").filter(Boolean).length;
}

export function WordPressBodyEditor({
  html,
  onChange,
  title,
  category,
  author,
  formattedDate,
  readMinutes,
  coverImage,
  coverImageAlt,
  coverImageTitle,
  onUploadInlineImage,
}: WordPressBodyEditorProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>("visual");
  const [showLinkBox, setShowLinkBox] = useState(false);
  const [linkUrl, setLinkUrl] = useState("https://");
  const [linkText, setLinkText] = useState("");
  const [showImageBox, setShowImageBox] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [imageTitle, setImageTitle] = useState("");
  const [imageCaption, setImageCaption] = useState("");
  const [uploadingInline, setUploadingInline] = useState(false);
  const [inlineError, setInlineError] = useState<string | null>(null);

  const editableRef = useRef<HTMLDivElement>(null);
  const inlineFileInputRef = useRef<HTMLInputElement>(null);
  const savedRangeRef = useRef<Range | null>(null);
  const lastSyncedHtmlRef = useRef<string>(html);

  // Sync incoming html changes (e.g., switching active post or HTML source edits)
  useEffect(() => {
    const el = editableRef.current;
    if (!el || activeTab !== "visual") return;
    if (lastSyncedHtmlRef.current !== html || el.innerHTML !== html) {
      el.innerHTML = html || "<p></p>";
      lastSyncedHtmlRef.current = html;
    }
  }, [html, activeTab]);

  const wordCount = useMemo(() => countPlainWords(html), [html]);
  const estimatedMinutes = useMemo(
    () => Math.max(1, Math.ceil(wordCount / 200)),
    [wordCount]
  );

  function captureSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editableRef.current) {
      const range = sel.getRangeAt(0);
      if (editableRef.current.contains(range.commonAncestorContainer)) {
        savedRangeRef.current = range.cloneRange();
      }
    }
  }

  function restoreSelection() {
    const el = editableRef.current;
    if (!el) return;
    el.focus();
    const sel = window.getSelection();
    if (sel && savedRangeRef.current) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
  }

  function emitEditableChange() {
    const el = editableRef.current;
    if (!el) return;
    const nextHtml = el.innerHTML;
    lastSyncedHtmlRef.current = nextHtml;
    onChange(nextHtml);
  }

  function execFormat(command: string, value?: string) {
    restoreSelection();
    document.execCommand(command, false, value);
    emitEditableChange();
  }

  function insertCodeSnippet(asBlock: boolean) {
    restoreSelection();
    const sel = window.getSelection();
    const selectedText = sel && sel.toString() ? sel.toString() : "console.log('TechForbs');";
    const escaped = selectedText
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const markup = asBlock
      ? `<pre><code>${escaped}</code></pre><p><br></p>`
      : `<code>${escaped}</code>`;
    document.execCommand("insertHTML", false, markup);
    emitEditableChange();
  }

  function handleApplyLink() {
    const trimmedUrl = linkUrl.trim();
    if (!trimmedUrl) return;
    restoreSelection();
    const sel = window.getSelection();
    const selected = sel?.toString() || linkText.trim() || trimmedUrl;
    const safeHref = escapeHtmlAttr(trimmedUrl);
    const safeLabel = selected
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    document.execCommand(
      "insertHTML",
      false,
      `<a href="${safeHref}" target="_blank" rel="noopener noreferrer">${safeLabel}</a>`
    );
    emitEditableChange();
    setShowLinkBox(false);
    setLinkUrl("https://");
    setLinkText("");
  }

  function handleInsertInlineImage() {
    const trimmedUrl = imageUrl.trim();
    if (!trimmedUrl) {
      setInlineError("Please upload an image or paste an image URL first.");
      return;
    }
    const resolvedAlt = (imageAlt.trim() || imageCaption.trim() || title || "TechForbs blog graphic").slice(0, 180);
    const resolvedTitle = (imageTitle.trim() || resolvedAlt).slice(0, 180);

    const imgHtml = `<img src="${escapeHtmlAttr(trimmedUrl)}" alt="${escapeHtmlAttr(
      resolvedAlt
    )}" title="${escapeHtmlAttr(
      resolvedTitle
    )}" width="1200" height="675" loading="lazy" decoding="async" />`;

    const caption = imageCaption.trim();
    const figureHtml = caption
      ? `<figure class="wp-caption">${imgHtml}<figcaption>${caption
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")}</figcaption></figure><p><br></p>`
      : `<figure class="wp-caption">${imgHtml}</figure><p><br></p>`;

    restoreSelection();
    document.execCommand("insertHTML", false, figureHtml);
    emitEditableChange();

    setShowImageBox(false);
    setImageUrl("");
    setImageAlt("");
    setImageTitle("");
    setImageCaption("");
    setInlineError(null);
  }

  async function handleInlineFilePick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setInlineError(null);
    setUploadingInline(true);
    try {
      const uploaded = await onUploadInlineImage(file);
      if (uploaded) {
        setImageUrl(uploaded);
        const cleanName = file.name
          .replace(/\.[^.]+$/, "")
          .replace(/[-_]+/g, " ")
          .replace(/\s+\d{8,}$/, "")
          .trim();
        if (!imageAlt) setImageAlt(cleanName);
        if (!imageTitle) setImageTitle(cleanName);
      } else {
        setInlineError("Upload failed. Please verify the file type and size (max 5 MB).");
      }
    } finally {
      setUploadingInline(false);
    }
  }

  return (
    <div>
      <div className="tf-wp-editor-topbar">
        <div className="tf-wp-tabs" role="tablist" aria-label="WordPress Editor Mode">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "visual"}
            className={`tf-wp-tab ${activeTab === "visual" ? "is-active" : ""}`}
            onClick={() => setActiveTab("visual")}
          >
            Visual Editor
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "html"}
            className={`tf-wp-tab ${activeTab === "html" ? "is-active" : ""}`}
            onClick={() => setActiveTab("html")}
          >
            HTML Code
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "preview"}
            className={`tf-wp-tab ${activeTab === "preview" ? "is-active" : ""}`}
            onClick={() => setActiveTab("preview")}
          >
            Live Article Preview
          </button>
        </div>

        <div className="tf-wp-word-stats">
          <span>{wordCount.toLocaleString()} words</span>
          <span>·</span>
          <span>~{estimatedMinutes} min calculated</span>
        </div>
      </div>

      {activeTab === "visual" && (
        <div>
          <div className="tf-wp-toolbar" role="toolbar" aria-label="Formatting Toolbar">
            <div className="tf-wp-toolbar-group">
              <select
                aria-label="Text block format"
                className="tf-wp-tool-select"
                defaultValue="P"
                onMouseDown={() => captureSelection()}
                onChange={(e) => {
                  execFormat("formatBlock", e.target.value);
                  e.target.value = "P";
                }}
              >
                <option value="P">Paragraph</option>
                <option value="H2">Heading 2 (H2)</option>
                <option value="H3">Heading 3 (H3)</option>
                <option value="H4">Heading 4 (H4)</option>
                <option value="H5">Heading 5 (H5)</option>
              </select>
            </div>

            <div className="tf-wp-toolbar-group">
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Bold"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  execFormat("bold");
                }}
              >
                <strong>B</strong>
              </button>
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Italic"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  execFormat("italic");
                }}
              >
                <em>I</em>
              </button>
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Underline"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  execFormat("underline");
                }}
              >
                <u>U</u>
              </button>
            </div>

            <div className="tf-wp-toolbar-group">
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Bulleted List"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  execFormat("insertUnorderedList");
                }}
              >
                • List
              </button>
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Numbered List"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  execFormat("insertOrderedList");
                }}
              >
                1. List
              </button>
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Blockquote"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  execFormat("formatBlock", "BLOCKQUOTE");
                }}
              >
                “ Quote
              </button>
            </div>

            <div className="tf-wp-toolbar-group">
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Inline Code"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  insertCodeSnippet(false);
                }}
              >
                &lt;/&gt;
              </button>
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Code Block"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  insertCodeSnippet(true);
                }}
              >
                Code Box
              </button>
            </div>

            <div className="tf-wp-toolbar-group">
              <button
                type="button"
                className={`tf-wp-tool-btn ${showLinkBox ? "is-accent" : ""}`}
                title="Insert Link"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  const selText = window.getSelection()?.toString() || "";
                  if (selText) setLinkText(selText);
                  setShowImageBox(false);
                  setShowLinkBox((prev) => !prev);
                }}
              >
                Link
              </button>
              <button
                type="button"
                className={`tf-wp-tool-btn ${showImageBox ? "is-accent" : ""}`}
                title="Insert Inline Image (with Alt, Title & Caption)"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  setShowLinkBox(false);
                  setInlineError(null);
                  setShowImageBox((prev) => !prev);
                }}
              >
                + Media Image
              </button>
            </div>

            <div className="tf-wp-toolbar-group">
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Undo"
                onMouseDown={(e) => {
                  e.preventDefault();
                  execFormat("undo");
                }}
              >
                ↺ Undo
              </button>
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Redo"
                onMouseDown={(e) => {
                  e.preventDefault();
                  execFormat("redo");
                }}
              >
                ↻ Redo
              </button>
              <button
                type="button"
                className="tf-wp-tool-btn"
                title="Clear Formatting"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                  execFormat("removeFormat");
                }}
              >
                Clear Format
              </button>
            </div>
          </div>

          {showLinkBox && (
            <div className="tf-wp-inline-modal">
              <p className="tf-wp-inline-modal-title">Insert Hyperlink</p>
              <div className="tf-adm-grid-2">
                <div className="tf-adm-field">
                  <label className="tf-adm-label" htmlFor="wp-link-url">
                    Target URL
                  </label>
                  <input
                    id="wp-link-url"
                    type="text"
                    className="tf-adm-input"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="https://www.techforbs.com/services/..."
                  />
                </div>
                <div className="tf-adm-field">
                  <label className="tf-adm-label" htmlFor="wp-link-text">
                    Anchor Text
                  </label>
                  <input
                    id="wp-link-text"
                    type="text"
                    className="tf-adm-input"
                    value={linkText}
                    onChange={(e) => setLinkText(e.target.value)}
                    placeholder="Optional anchor label"
                  />
                </div>
              </div>
              <div className="tf-wp-row-actions">
                <button
                  type="button"
                  className="tf-adm-btn-primary tf-adm-is-sm"
                  onClick={handleApplyLink}
                >
                  Insert Link
                </button>
                <button
                  type="button"
                  className="tf-adm-btn-ghost tf-adm-is-sm"
                  onClick={() => setShowLinkBox(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {showImageBox && (
            <div className="tf-wp-inline-modal">
              <p className="tf-wp-inline-modal-title">
                Insert Inline Article Image (Uploads to MySQL & adds SEO Alt + Title + Size)
              </p>
              <input
                ref={inlineFileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/avif,image/gif,image/svg+xml"
                style={{ display: "none" }}
                onChange={handleInlineFilePick}
              />
              <div className="tf-adm-grid-2">
                <div className="tf-adm-field">
                  <label className="tf-adm-label" htmlFor="wp-inline-img-url">
                    Image URL or Upload
                  </label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input
                      id="wp-inline-img-url"
                      type="text"
                      className="tf-adm-input"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="/api/blog/media/... or https://..."
                    />
                    <button
                      type="button"
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                      disabled={uploadingInline}
                      onClick={() => inlineFileInputRef.current?.click()}
                    >
                      {uploadingInline ? "Uploading…" : "Upload"}
                    </button>
                  </div>
                </div>
                <div className="tf-adm-field">
                  <label className="tf-adm-label" htmlFor="wp-inline-img-alt">
                    Image Alt Text (SEO)
                  </label>
                  <input
                    id="wp-inline-img-alt"
                    type="text"
                    className="tf-adm-input"
                    value={imageAlt}
                    onChange={(e) => setImageAlt(e.target.value)}
                    placeholder="Describe the diagram or photo"
                  />
                </div>
                <div className="tf-adm-field">
                  <label className="tf-adm-label" htmlFor="wp-inline-img-title">
                    Image Title Attribute (SEO)
                  </label>
                  <input
                    id="wp-inline-img-title"
                    type="text"
                    className="tf-adm-input"
                    value={imageTitle}
                    onChange={(e) => setImageTitle(e.target.value)}
                    placeholder="Hover title attribute"
                  />
                </div>
                <div className="tf-adm-field">
                  <label className="tf-adm-label" htmlFor="wp-inline-img-caption">
                    Figure Caption (Optional)
                  </label>
                  <input
                    id="wp-inline-img-caption"
                    type="text"
                    className="tf-adm-input"
                    value={imageCaption}
                    onChange={(e) => setImageCaption(e.target.value)}
                    placeholder="Caption shown below figure"
                  />
                </div>
              </div>
              {inlineError && (
                <p style={{ color: "var(--adm-danger)", fontSize: "12.5px", margin: 0 }}>
                  {inlineError}
                </p>
              )}
              <div className="tf-wp-row-actions">
                <button
                  type="button"
                  className="tf-adm-btn-primary tf-adm-is-sm"
                  onClick={handleInsertInlineImage}
                >
                  Insert Into Article
                </button>
                <button
                  type="button"
                  className="tf-adm-btn-ghost tf-adm-is-sm"
                  onClick={() => setShowImageBox(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div
            ref={editableRef}
            className="tf-wp-editable"
            contentEditable
            suppressContentEditableWarning
            onInput={emitEditableChange}
            onBlur={() => {
              captureSelection();
              emitEditableChange();
            }}
            onKeyUp={captureSelection}
            onMouseUp={captureSelection}
          />
        </div>
      )}

      {activeTab === "html" && (
        <textarea
          aria-label="Raw Article HTML Content"
          className="tf-wp-html-source"
          value={html}
          onChange={(e) => {
            lastSyncedHtmlRef.current = e.target.value;
            onChange(e.target.value);
          }}
          spellCheck={false}
          placeholder="<h2>Section Heading</h2><p>Write clean semantic HTML...</p>"
        />
      )}

      {activeTab === "preview" && (
        <div className="tf-wp-preview-surface">
          <div className="tf-wp-preview-meta">
            <span className="tf-wp-preview-cat">{category || "Technology"}</span>
            <span>{formattedDate || "Today"}</span>
            <span>·</span>
            <span>{readMinutes || estimatedMinutes} min read</span>
          </div>
          <h2 className="tf-wp-preview-title">{title || "Untitled Article"}</h2>
          <p className="tf-wp-preview-author">By {author || "TechForbs Editorial"}</p>

          {coverImage && (
            <div className="tf-wp-preview-cover">
              <img
                src={coverImage}
                alt={coverImageAlt?.trim() || title || "Featured cover image"}
                title={coverImageTitle?.trim() || coverImageAlt?.trim() || title || "Featured cover image"}
                width={1200}
                height={900}
              />
            </div>
          )}

          <div
            className="tf-wp-preview-rich"
            dangerouslySetInnerHTML={{
              __html: html || "<p>Start writing in the Visual or HTML tab to preview here.</p>",
            }}
          />
        </div>
      )}
    </div>
  );
}
