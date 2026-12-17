import type { Metadata } from "next";
import "@/styles/inner-pages.css";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Navbar, CtaBanner, ContactSection, Footer, SmoothScroll } from "@/components";
import { ADMIN_COOKIE_NAME, verifySessionToken } from "@/lib/adminAuth";
import { readBlogPostBySlug } from "@/lib/blogStore";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

async function resolveBlogPostAccess(slug: string, previewFlag?: string) {
  const post = await readBlogPostBySlug(slug);
  if (!post) return null;

  if ((post.status ?? "published") === "draft") {
    if (previewFlag !== "1") return null;
    const cookieStore = await cookies();
    const isAdmin = await verifySessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
    if (!isAdmin) return null;
    return { post, isDraftPreview: true };
  }

  return { post, isDraftPreview: false };
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ preview?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const query = searchParams ? await searchParams : undefined;
  const resolved = await resolveBlogPostAccess(slug, query?.preview);

  if (!resolved) {
    return buildPageMetadata({
      title: "Article Not Found | TechForbs Blog",
      description:
        "The requested TechForbs engineering article could not be found. Browse our latest insights on AI, cloud computing, and SEO.",
      path: "/blog",
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: resolved.post.metaTitle,
    description: resolved.post.metaDescription,
    path: `/blog/${resolved.post.slug}`,
    type: "article",
    image: resolved.post.coverImage,
    noIndex: resolved.isDraftPreview,
  });
}

export default async function BlogPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const query = searchParams ? await searchParams : undefined;
  const resolved = await resolveBlogPostAccess(slug, query?.preview);

  if (!resolved) {
    notFound();
  }

  const { post, isDraftPreview } = resolved;

  return (
    <SmoothScroll>
      <div className="tf-article-page">
        <Navbar />

        <main itemType="https://schema.org/BlogPosting" itemScope>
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
            {isDraftPreview && (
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
            )}
            <img
              src={post.coverImage}
              alt={post.title}
              title={post.title}
              width={1200}
              height={900}
              loading="eager"
              className="article_cover"
            />
            <div
              className="article__rich"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
            {post.tags && post.tags.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "28px",
                  paddingTop: "18px",
                  borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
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
          </article>

          <section className="tf-blog-cta-wrap">
            <CtaBanner
              titlePrefix="Planning your next"
              titleAccent="digital flagship"
              title="with our team?"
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
