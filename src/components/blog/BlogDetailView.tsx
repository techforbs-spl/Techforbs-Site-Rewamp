import React from "react";
import Link from "next/link";
import type { BlogPost } from "@/data/blogPosts";
import { resolveBlogCoverSeo, stripHtmlToText } from "@/lib/blogHelpers";
import { BlogFaqSection } from "./BlogFaqSection";
import { BlogReadingEnhancer, type TocHeadingItem } from "./BlogReadingEnhancer";

interface BlogDetailViewProps {
  post: BlogPost;
  isDraftPreview: boolean;
  relatedPosts: BlogPost[];
}

function getCoverAspectDimensions(coverImage: string): { width: number; height: number } {
  return coverImage.toLowerCase().endsWith(".svg")
    ? { width: 1200, height: 800 }
    : { width: 1200, height: 900 };
}

function slugifyHeading(raw: string, idx: number): string {
  const clean = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return clean ? `sec-${clean}-${idx}` : `sec-${idx}`;
}

/**
 * Adds stable anchor IDs to h2/h3 headings for Sticky Table of Contents navigation
 * and returns both enriched HTML and the heading list for sidebar links.
 */
function prepareArticleHtmlAndToc(rawHtml: string): {
  html: string;
  headings: TocHeadingItem[];
} {
  const headings: TocHeadingItem[] = [];
  let idx = 0;

  const html = rawHtml.replace(
    /<(h[23])\b([^>]*)>([\s\S]*?)<\/\1>/gi,
    (_full, tagRaw: string, attrsRaw: string, innerHtml: string) => {
      const level = tagRaw.toLowerCase() as "h2" | "h3";
      const plain = stripHtmlToText(innerHtml);
      if (!plain) return _full;

      idx += 1;
      const existingIdMatch = /\bid\s*=\s*["']([^"']+)["']/i.exec(attrsRaw);
      const id = existingIdMatch ? existingIdMatch[1] : slugifyHeading(plain, idx);
      headings.push({ id, text: plain, level });

      if (existingIdMatch) return _full;
      return `<${level} id="${id}"${attrsRaw}>${innerHtml}</${level}>`;
    }
  );

  return { html, headings };
}

function DraftBanner({ isDraftPreview }: { isDraftPreview: boolean }) {
  if (!isDraftPreview) return null;
  return (
    <div
      style={{
        marginBottom: "18px",
        padding: "10px 16px",
        borderRadius: "10px",
        background: "rgba(245, 158, 11, 0.14)",
        border: "1px solid rgba(245, 158, 11, 0.45)",
        color: "#fbbf24",
        fontSize: "0.9rem",
        fontWeight: 600,
      }}
    >
      Draft Preview — This article is not yet published publicly.
    </div>
  );
}

function ArticleFooterMeta({ post }: { post: BlogPost }) {
  const copyrightText =
    post.copyrightNotice ||
    `© ${new Date().getFullYear()} TechForbs Services Pvt. Ltd. Original editorial article crafted for TechForbs. All rights reserved.`;

  return (
    <div className="tf-article-footer-meta">
      {post.tags && post.tags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {post.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: "4px 12px",
                borderRadius: "999px",
                background: "rgba(0, 190, 255, 0.12)",
                border: "1px solid rgba(0, 190, 255, 0.28)",
                color: "#7dd3fc",
                fontSize: "0.8rem",
                fontWeight: 600,
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="tf-article-copyright-box">
        <div className="tf-article-copyright-head">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>Original TechForbs Editorial &amp; Copyright Ownership</span>
        </div>
        <p className="tf-article-copyright-text">{copyrightText}</p>
      </div>
    </div>
  );
}

export function BlogDetailView({
  post,
  isDraftPreview,
  relatedPosts,
}: BlogDetailViewProps) {
  const templateId = post.templateId ?? "classic";
  const coverDims = getCoverAspectDimensions(post.coverImage);
  const coverSeo = resolveBlogCoverSeo(post);
  const { html: enrichedHtml, headings } = prepareArticleHtmlAndToc(post.contentHtml);

  let articleView: React.ReactNode;

  if (templateId === "magazine-toc") {
    articleView = (
      <>
        <section className="tf-tpl-mag-hero">
          <div className="tf-tpl-mag-hero-grid">
            <div>
              <Link
                href="/blog"
                className="tf-article-back"
                style={{ position: "static", marginBottom: "1rem", display: "inline-flex" }}
              >
                <span aria-hidden="true">←</span>
                <span>Back to Blog</span>
              </Link>

              <div className="tf-blog-badge-row">
                <span className="tf-blog-cat-chip">{post.category}</span>
                <span itemProp="datePublished">{post.formattedDate}</span>
                <span>·</span>
                <span>{post.readMinutes} min. read</span>
              </div>

              <h1 itemProp="headline" className="tf-tpl-mag-hero-title">
                {post.title}
              </h1>

              <p className="tf-tpl-mag-hero-desc">{post.excerpt}</p>

              <div style={{ fontSize: "0.9rem", color: "rgba(255, 255, 255, 0.72)" }}>
                Written by{" "}
                <span style={{ color: "#00d2ff", fontWeight: 600 }}>{post.author}</span>
              </div>
            </div>

            <div className="tf-tpl-mag-hero-cover">
              <img
                src={post.coverImage}
                alt={coverSeo.alt}
                title={coverSeo.title}
                width={coverDims.width}
                height={coverDims.height}
                loading="eager"
              />
            </div>
          </div>
        </section>

        <div className="tf-tpl-mag-layout tf-article-body-root">
          <BlogReadingEnhancer headings={headings} />

          <article itemProp="articleBody" className="tf-tpl-mag-body">
            <DraftBanner isDraftPreview={isDraftPreview} />
            <div
              className="article__rich"
              dangerouslySetInnerHTML={{ __html: enrichedHtml }}
            />
            <ArticleFooterMeta post={post} />
          </article>
        </div>
      </>
    );
  } else if (templateId === "tech-blueprint") {
    articleView = (
      <>
        <section className="tf-tpl-bp-hero">
          <div className="tf-tpl-bp-inner">
            <Link
              href="/blog"
              className="tf-article-back"
              style={{ position: "static", marginBottom: "1rem", display: "inline-flex" }}
            >
              <span aria-hidden="true">←</span>
              <span>Back to Blog</span>
            </Link>

            <div className="tf-blog-badge-row">
              <span className="tf-blog-cat-chip" style={{ borderColor: "rgba(16, 185, 129, 0.4)", color: "#34d399", background: "rgba(16, 185, 129, 0.14)" }}>
                ENGINEERING BLUEPRINT · {post.category}
              </span>
            </div>

            <h1 itemProp="headline" className="tf-tpl-bp-title">
              {post.title}
            </h1>

            <p className="tf-tpl-mag-hero-desc" style={{ maxWidth: "820px", marginBottom: 0 }}>
              {post.excerpt}
            </p>

            <div className="tf-tpl-bp-specs">
              <div className="tf-tpl-bp-spec-card">
                <div className="tf-tpl-bp-spec-key">Domain</div>
                <div className="tf-tpl-bp-spec-val">{post.category}</div>
              </div>
              <div className="tf-tpl-bp-spec-card">
                <div className="tf-tpl-bp-spec-key">Published</div>
                <div itemProp="datePublished" className="tf-tpl-bp-spec-val">
                  {post.formattedDate}
                </div>
              </div>
              <div className="tf-tpl-bp-spec-card">
                <div className="tf-tpl-bp-spec-key">Read Depth</div>
                <div className="tf-tpl-bp-spec-val">{post.readMinutes} min. guide</div>
              </div>
              <div className="tf-tpl-bp-spec-card">
                <div className="tf-tpl-bp-spec-key">Editorial Team</div>
                <div className="tf-tpl-bp-spec-val">{post.author}</div>
              </div>
            </div>
          </div>
        </section>

        <article itemProp="articleBody" className="tf-tpl-bp-article tf-article-body-root">
          <BlogReadingEnhancer headings={[]} />
          <DraftBanner isDraftPreview={isDraftPreview} />
          <div className="tf-tpl-bp-cover">
            <img
              src={post.coverImage}
              alt={coverSeo.alt}
              title={coverSeo.title}
              width={coverDims.width}
              height={coverDims.height}
              loading="eager"
            />
          </div>
          <div
            className="article__rich"
            dangerouslySetInnerHTML={{ __html: enrichedHtml }}
          />
          <ArticleFooterMeta post={post} />
        </article>
      </>
    );
  } else if (templateId === "executive-spotlight") {
    articleView = (
      <>
        <section className="tf-tpl-exec-hero">
          <div className="tf-tpl-exec-inner">
            <Link
              href="/blog"
              className="tf-article-back"
              style={{ position: "static", marginBottom: "1rem", display: "inline-flex" }}
            >
              <span aria-hidden="true">←</span>
              <span>Back to Blog</span>
            </Link>

            <div className="tf-blog-badge-row" style={{ justifyContent: "center" }}>
              <span className="tf-blog-cat-chip" style={{ borderColor: "rgba(129, 140, 248, 0.42)", color: "#a5b4fc", background: "rgba(129, 140, 248, 0.14)" }}>
                {post.category}
              </span>
              <span itemProp="datePublished">{post.formattedDate}</span>
              <span>·</span>
              <span>{post.readMinutes} min. read</span>
              <span>·</span>
              <span>{post.author}</span>
            </div>

            <h1 itemProp="headline" className="tf-tpl-exec-title">
              {post.title}
            </h1>

            <p className="tf-tpl-exec-deck">{post.excerpt}</p>
          </div>
        </section>

        <div className="tf-tpl-exec-cover">
          <div className="tf-tpl-exec-cover-frame">
            <img
              src={post.coverImage}
              alt={coverSeo.alt}
              title={coverSeo.title}
              width={coverDims.width}
              height={coverDims.height}
              loading="eager"
            />
          </div>
        </div>

        <article itemProp="articleBody" className="tf-tpl-exec-prose tf-article-body-root">
          <BlogReadingEnhancer headings={[]} />
          <DraftBanner isDraftPreview={isDraftPreview} />
          <div className="tf-tpl-exec-brief-card">
            <div className="tf-tpl-exec-brief-label">Executive Summary Brief</div>
            <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.65, color: "rgba(235, 242, 255, 0.86)" }}>
              {post.metaDescription || post.excerpt}
            </p>
          </div>

          <div
            className="article__rich"
            dangerouslySetInnerHTML={{ __html: enrichedHtml }}
          />
          <ArticleFooterMeta post={post} />
        </article>
      </>
    );
  } else {
    articleView = (
      <>
        <section className="article-hero">
          <div className="tech-hero-gradient" />
          <div className="article-hero-inner">
            <img
              src="/images/blog/blog-hero.webp"
              alt="TechForbs engineering article header backdrop"
              title="TechForbs Engineering Blog"
              width={2136}
              height={1101}
              loading="eager"
              className="article-hero-bg"
            />

            <Link href="/blog" className="tf-article-back">
              <span aria-hidden="true">←</span>
              <span>Back to Blog</span>
            </Link>

            <div className="news_info" style={{ position: "relative", zIndex: 4 }}>
              <div itemProp="datePublished" className="article-date">
                {post.formattedDate}
              </div>
              <div className="article-date mid">|</div>
              <div className="article-date read-ratio">
                <div>{post.readMinutes}</div>
                <div>min. read</div>
              </div>
              <div className="article-date mid">|</div>
              <div className="article-date">{post.category}</div>
            </div>

            <div className="article-hero-title">
              <h1 itemProp="headline" className="article-title">
                {post.title}
              </h1>
            </div>

            <div
              style={{
                position: "relative",
                zIndex: 4,
                fontSize: "0.9rem",
                color: "rgba(255, 255, 255, 0.7)",
              }}
            >
              By <span style={{ color: "#00d2ff", fontWeight: 600 }}>{post.author}</span>
            </div>
          </div>
        </section>

        <article itemProp="articleBody" className="article__content">
          <DraftBanner isDraftPreview={isDraftPreview} />
          <img
            src={post.coverImage}
            alt={coverSeo.alt}
            title={coverSeo.title}
            width={coverDims.width}
            height={coverDims.height}
            loading="eager"
            className="article_cover"
          />
          <div
            className="article__rich"
            dangerouslySetInnerHTML={{ __html: enrichedHtml }}
          />
          <ArticleFooterMeta post={post} />
        </article>
      </>
    );
  }

  return (
    <>
      {articleView}
      <BlogFaqSection title={post.faqTitle} faqs={post.faqs} />
      {templateId === "executive-spotlight" && relatedPosts.length > 0 && (
        <section className="tf-tpl-related-section" aria-label="Continue Reading">
          <h2 className="tf-tpl-related-heading">Continue Reading from TechForbs</h2>
          <div className="tf-tpl-related-grid">
            {relatedPosts.slice(0, 3).map((rel) => {
              const relDims = getCoverAspectDimensions(rel.coverImage);
              const relSeo = resolveBlogCoverSeo(rel);
              return (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="tf-tpl-related-card"
                >
                  <img
                    src={rel.coverImage}
                    alt={relSeo.alt}
                    title={relSeo.title}
                    width={relDims.width}
                    height={relDims.height}
                    loading="lazy"
                  />
                  <div className="tf-blog-badge-row" style={{ fontSize: "0.75rem" }}>
                    <span className="tf-blog-cat-chip">{rel.category}</span>
                    <span>{rel.readMinutes} min. read</span>
                  </div>
                  <h3 className="tf-tpl-related-title">{rel.title}</h3>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}
