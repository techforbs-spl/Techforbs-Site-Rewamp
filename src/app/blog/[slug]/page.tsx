import type { Metadata } from "next";
import "@/styles/inner-pages.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar, CtaBanner, ContactSection, Footer, SmoothScroll } from "@/components";
import { TECHFORBS_BLOG_POSTS, getBlogPostBySlug } from "@/data/blogPosts";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return TECHFORBS_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found | TechForbs Blog",
      description:
        "The requested TechForbs engineering article could not be found. Browse our latest insights on AI, cloud computing, and SEO.",
      path: "/blog",
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    type: "article",
    image: post.coverImage,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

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
