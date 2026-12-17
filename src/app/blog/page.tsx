import type { Metadata } from "next";
import "@/styles/inner-pages.css";
import Link from "next/link";
import { Navbar, CtaBanner, ContactSection, Footer, SmoothScroll } from "@/components";
import BlogClientInteractions from "@/components/blog/BlogClientInteractions";
import { readPublishedBlogPosts } from "@/lib/blogStore";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "TechForbs Blog | Web Development, AI, Cloud & SEO Guides",
  description:
    "Explore TechForbs articles across AI integration, cloud computing, clean code maintainability, and technical SEO written to guide modern digital builds.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await readPublishedBlogPosts();

  return (
    <SmoothScroll>
      <div className="tf-blog-page">
        <Navbar />
        <BlogClientInteractions />

        <main>
          {/* HERO SECTION (CHE IT `/blog` Layout + TechForbs Blue/Cyan Palette) */}
          <section className="tech-hero">
            <div className="tech-hero-gradient" />
            <div className="blog-hero-inner">
              <img
                src="/images/blog/blog-hero.webp"
                alt="TechForbs technology blog editorial backdrop"
                title="TechForbs Technology Blog"
                width={2136}
                height={1101}
                loading="eager"
                className="tech-hero-bg"
              />
              <div className="service-hero__content">
                <div className="services-hero-title-wrap">
                  <h1 className="blog-hero-title">
                    Your{" "}
                    <span className="tf-hero-circled-word">
                      go-to source
                      <svg
                        className="tf-hero-circle-svg"
                        viewBox="0 0 453 89"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M316.771 87C405.472 79.7966 451 58.571 451 43.7797C451 20.7054 350.488 2 226.5 2C102.512 2 2.00001 20.7054 2.00001 43.7797C2.00001 66.8539 102.512 85.5593 226.5 85.5593C268.367 85.5593 324.621 81.9576 362.299 71.8729"
                          stroke="#00d2ff"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>{" "}
                    for tech inspiration and education
                  </h1>
                </div>
                <p className="blog-hero-text">
                  Follow our latest thinking across software engineering, AI, cloud computing, and
                  digital growth.
                  <br />
                  <br />
                  We share practical guides and technical insights from the TechForbs team to help
                  you make smarter product decisions.
                </p>
              </div>
            </div>
          </section>

          {/* 3-COLUMN BLOG ARTICLES GRID */}
          <section className="news">
            <div className="blog-pagination-scroll-anchor" />
            <div className="news__inner">
              <div itemType="https://schema.org/ItemList" itemScope role="list" className="news__list blog-posts-list">
                {posts.map((post) => (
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
                      <div className="tf-blog-thumb-wrap">
                        <img
                          itemProp="image"
                          src={post.coverImage}
                          alt={post.title}
                          title={post.title}
                          width={1200}
                          height={900}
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
                ))}
              </div>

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
                  Showing all {posts.length} TechForbs articles
                </span>
              </div>
            </div>
          </section>

          {/* SHARED CTA BANNER + CONTACT + FOOTER */}
          <section className="tf-blog-cta-wrap">
            <CtaBanner
              titlePrefix="Let's build"
              titleAccent="your next product"
              title="together?"
              ctaLabel="Book a call"
            />
          </section>

          <ContactSection />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
