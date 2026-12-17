import { cookies } from "next/headers";
import "@/app/admin/admin.css";
import "@/app/blog-admin/blog-admin.css";
import { BlogAdminView } from "@/components";
import {
  ADMIN_COOKIE_NAME,
  isAdminConfigured,
  verifySessionToken,
} from "@/lib/adminAuth";
import { isMysqlConfigured } from "@/lib/mysql";
import { readBlogPageSettings, readBlogPostsWithSource } from "@/lib/blogStore";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Blog Studio | TechForbs WordPress CMS",
  description:
    "Restricted TechForbs WordPress-style blog publishing studio for articles, media, and SEO.",
  path: "/blog-admin",
  noIndex: true,
});

export default async function BlogAdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const authenticated = await verifySessionToken(token);
  const [{ posts, source }, pageSettings] = await Promise.all([
    readBlogPostsWithSource(),
    readBlogPageSettings(),
  ]);

  return (
    <BlogAdminView
      initialAuthenticated={authenticated}
      adminConfigured={isAdminConfigured()}
      mysqlConfigured={isMysqlConfigured()}
      initialPosts={posts}
      initialSource={source}
      initialPageSettings={pageSettings}
    />
  );
}
