import type { Metadata } from "next";
import "@/styles/inner-pages.css";
import "@/styles/blog-templates.css";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Navbar, CtaBanner, ContactSection, Footer, SmoothScroll } from "@/components";
import { BlogDetailView } from "@/components/blog/BlogDetailView";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { ADMIN_COOKIE_NAME, verifySessionToken } from "@/lib/adminAuth";
import { readBlogPostBySlug, readPublishedBlogPosts } from "@/lib/blogStore";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

function resolveOgPreviewImage(coverImage: string, category: string): string {
  if (!coverImage.toLowerCase().endsWith(".svg")) return coverImage;
  const cat = category.toLowerCase();
  if (cat.includes("ai")) return "/images/blog/v2/cover-vertical-ai.jpg";
  if (cat.includes("seo")) return "/images/blog/v2/cover-seo.jpg";
  if (cat.includes("cloud")) return "/images/blog/v2/cover-cloud-impact.jpg";
  if (cat.includes("shopify") || cat.includes("commerce") || cat.includes("wordpress")) {
    return "/images/blog/v2/cover-maintainable-code.jpg";
  }
  return "/images/blog/v2/cover-ai-vr.jpg";
}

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
    image: resolveOgPreviewImage(resolved.post.coverImage, resolved.post.category),
    imageAlt: resolved.post.coverImageAlt || resolved.post.title,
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
  const allPublished = await readPublishedBlogPosts();
  const relatedPosts = allPublished.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <SmoothScroll>
      <div className="tf-article-page">
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        />
        <Navbar />

        <main itemType="https://schema.org/BlogPosting" itemScope>
          <BlogDetailView
            post={post}
            isDraftPreview={isDraftPreview}
            relatedPosts={relatedPosts}
          />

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
