"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogIndexTemplateId, BlogPost } from "@/data/blogPosts";
import { resolveBlogCoverSeo } from "@/lib/blogHelpers";

interface BlogIndexViewProps {
  posts: BlogPost[];
  templateId: BlogIndexTemplateId;
  featuredSlug?: string;
}

function isSvgAsset(src: string): boolean {
  return src.toLowerCase().split("?")[0].endsWith(".svg");
}

function getCoverAspectDimensions(coverImage: string): { width: number; height: number } {
  return isSvgAsset(coverImage)
    ? { width: 1200, height: 900 }
    : { width: 1200, height: 900 };
}

export function BlogIndexView({
  posts,
  templateId,
  featuredSlug,
}: BlogIndexViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const uniq = Array.from(
      new Set(posts.map((p) => p.category.trim()).filter(Boolean))
    );
    return ["All", ...uniq];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter(
      (p) => p.category.trim().toLowerCase() === activeCategory.toLowerCase()
    );
  }, [posts, activeCategory]);

  const leadPost = useMemo(() => {
    if (filteredPosts.length === 0) return null;
    if (featuredSlug && activeCategory === "All") {
      const explicit = filteredPosts.find((p) => p.slug === featuredSlug);
      if (explicit) return explicit;
    }
    return filteredPosts[0];
  }, [filteredPosts, featuredSlug, activeCategory]);

  const gridPosts = useMemo(() => {
    if (templateId !== "magazine-featured" || !leadPost) return filteredPosts;
    return filteredPosts.filter((p) => p.slug !== leadPost.slug);
  }, [filteredPosts, leadPost, templateId]);

  const showFilters = templateId !== "classic-grid" && categories.length > 2;

  return (
    <section className="news">
      <div className="blog-pagination-scroll-anchor" />
      <div className="news__inner">
        {showFilters && (
          <div className="tf-blog-filter-strip" aria-label="Filter TechForbs blog by category">
            <div className="tf-blog-filter-pills" role="tablist">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`tf-blog-filter-pill ${
                    activeCategory === cat ? "is-active" : ""
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="tf-blog-count-tag">
              Showing {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </span>
          </div>
        )}

        {templateId === "magazine-featured" && leadPost && (() => {
          const leadSeo = resolveBlogCoverSeo(leadPost);
          return (
            <Link href={`/blog/${leadPost.slug}`} className="tf-blog-featured-card">
              <div
                className={`tf-blog-featured-media${
                  isSvgAsset(leadPost.coverImage) ? " is-svg-cover" : ""
                }`}
              >
                <img
                  src={leadPost.coverImage}
                  alt={leadSeo.alt}
                  title={leadSeo.title}
                  {...getCoverAspectDimensions(leadPost.coverImage)}
                  loading="eager"
                />
              </div>

              <div className="tf-blog-featured-body">
                <div className="tf-blog-badge-row">
                  <span className="tf-blog-cat-chip">{leadPost.category}</span>
                  <span>Featured · {leadPost.formattedDate}</span>
                  <span>·</span>
                  <span>{leadPost.readMinutes} min. read</span>
                </div>

                <h2 className="tf-blog-featured-title">{leadPost.title}</h2>
                <p className="tf-blog-featured-excerpt">{leadPost.excerpt}</p>

                <div className="tf-blog-read-cta">
                  <span>Read full article</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M9 6L15 12L9 18" stroke="#00d2ff" strokeWidth="2.2" />
                  </svg>
                </div>
              </div>
            </Link>
          );
        })()}

        {templateId === "editorial-stream" ? (
          <div
            itemType="https://schema.org/ItemList"
            itemScope
            role="list"
            className="tf-blog-stream-list"
          >
            {filteredPosts.map((post) => {
              const dims = getCoverAspectDimensions(post.coverImage);
              const coverSeo = resolveBlogCoverSeo(post);
              return (
                <article
                  key={post.slug}
                  itemProp="itemListElement"
                  itemScope
                  itemType="https://schema.org/BlogPosting"
                  role="listitem"
                >
                  <Link
                    itemProp="url"
                    href={`/blog/${post.slug}`}
                    className="tf-blog-stream-card"
                  >
                    <div
                      className={`tf-blog-stream-thumb${
                        isSvgAsset(post.coverImage) ? " is-svg-cover" : ""
                      }`}
                    >
                      <img
                        itemProp="image"
                        src={post.coverImage}
                        alt={coverSeo.alt}
                        title={coverSeo.title}
                        width={dims.width}
                        height={dims.height}
                        loading="lazy"
                      />
                    </div>

                    <div className="tf-blog-stream-content">
                      <div className="tf-blog-badge-row">
                        <span className="tf-blog-cat-chip">{post.category}</span>
                        <span>{post.formattedDate}</span>
                        <span>·</span>
                        <span>{post.readMinutes} min. read</span>
                        <span>·</span>
                        <span>{post.author}</span>
                      </div>

                      <h2 itemProp="headline" className="tf-blog-stream-title">
                        {post.title}
                      </h2>

                      <p className="tf-blog-stream-excerpt">{post.excerpt}</p>

                      <div className="tf-blog-read-cta">
                        <span>Read article</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M9 6L15 12L9 18" stroke="#00d2ff" strokeWidth="2.2" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            itemType="https://schema.org/ItemList"
            itemScope
            role="list"
            className="news__list blog-posts-list"
          >
            {gridPosts.map((post) => {
              const dims = getCoverAspectDimensions(post.coverImage);
              const coverSeo = resolveBlogCoverSeo(post);
              return (
                <article
                  key={post.slug}
                  itemProp="itemListElement"
                  itemScope
                  itemType="https://schema.org/BlogPosting"
                  role="listitem"
                  className="news__item"
                >
                  <Link
                    itemProp="url"
                    href={`/blog/${post.slug}`}
                    className="news__item-link"
                  >
                    <div
                      className={`tf-blog-thumb-wrap${
                        isSvgAsset(post.coverImage) ? " is-svg-cover" : ""
                      }`}
                    >
                      <img
                        itemProp="image"
                        src={post.coverImage}
                        alt={coverSeo.alt}
                        title={coverSeo.title}
                        width={dims.width}
                        height={dims.height}
                        loading="lazy"
                        className="news__img"
                      />
                    </div>

                    <div className="news_info">
                      <div className="article-date">{post.formattedDate}</div>
                      <div className="article-date mid">|</div>
                      <div className="article-date read-ratio">
                        <div>{post.readMinutes}</div>
                        <div>min. read</div>
                      </div>
                      {templateId === "magazine-featured" && (
                        <>
                          <div className="article-date mid">|</div>
                          <div className="article-date" style={{ color: "#38bdf8" }}>
                            {post.category}
                          </div>
                        </>
                      )}
                    </div>

                    <h2 itemProp="headline" className="news_title">
                      {post.title}
                    </h2>

                    <div className="news__item-link_more">
                      <span>Read more</span>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path d="M9 6L15 12L9 18" stroke="#00d2ff" strokeWidth="2.2" />
                      </svg>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        )}

        <div className="blog-pagination">
          <div className="blog-pagination-pages">
            <span className="blog-pagination-page is-active">1</span>
          </div>
          <span
            style={{
              fontSize: "0.85rem",
              color: "rgba(255, 255, 255, 0.56)",
            }}
          >
            Showing all {filteredPosts.length} TechForbs articles
          </span>
        </div>
      </div>
    </section>
  );
}
