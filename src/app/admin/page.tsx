import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminPortfolioView } from "@/components";
import { DEFAULT_BLOG_PAGE_SETTINGS } from "@/data/blogTemplates";
import { getDefaultSiteCmsConfig } from "@/data/siteCmsDefaults";
import {
  ADMIN_COOKIE_NAME,
  getMasterAdminEmail,
  isAdminConfigured,
  resolveAdminSession,
} from "@/lib/adminAuth";
import {
  hasAdminPermission,
  hasAnyCmsSectionPermission,
} from "@/lib/adminPermissions";
import { listAdminUsers } from "@/lib/adminUsersStore";
import { readBlogPageSettings, readBlogPostsWithSource } from "@/lib/blogStore";
import { readSiteCmsConfig } from "@/lib/cmsStore";
import { isMysqlConfigured } from "@/lib/mysql";
import { readActivePortfolioPdfConfig } from "@/lib/portfolioPdfStore";
import {
  readAllPortfolioCaseStudies,
  readPortfolioShowcase,
} from "@/lib/portfolioStore";
import { buildPageMetadata } from "@/lib/seo";
import "./admin.css";
import "../blog-admin/blog-admin.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Unified Admin Studio | TechForbs",
  description:
    "Private unified administrative studio for managing TechForbs pages, portfolio case studies, blog articles, and role-based team accounts.",
  path: "/admin",
  noIndex: true,
});

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const databaseConfigured = isMysqlConfigured();
  const masterEmail = getMasterAdminEmail();
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const session = await resolveAdminSession(token);

  if (!session) {
    return (
      <AdminPortfolioView
        initialConfigured={configured}
        initialDatabaseConfigured={databaseConfigured}
        initialAuthenticated={false}
        initialSession={null}
        initialItems={[]}
        initialCaseStudies={{}}
        initialCmsConfig={getDefaultSiteCmsConfig()}
        initialBlogPosts={[]}
        initialBlogSettings={DEFAULT_BLOG_PAGE_SETTINGS}
        initialUsers={[]}
        masterEmail={masterEmail}
        initialSource="default"
      />
    );
  }

  const canPortfolio = hasAdminPermission(session, "portfolio.manage");
  const canCms = session.isMaster || hasAnyCmsSectionPermission(session);
  const canPdf = hasAdminPermission(session, "portfolio.pdf");
  const canBlog = hasAdminPermission(session, "blog.manage");

  const [
    portfolioRes,
    cmsRes,
    portfolioPdfConfig,
    blogPostsRes,
    blogSettings,
    usersRes,
  ] = await Promise.all([
    canPortfolio || canCms
      ? readPortfolioShowcase()
      : Promise.resolve({ items: [], source: "default" as const }),
    canCms
      ? readSiteCmsConfig()
      : Promise.resolve({ config: getDefaultSiteCmsConfig(), source: "default" as const }),
    canPdf ? readActivePortfolioPdfConfig() : Promise.resolve(undefined),
    canBlog
      ? readBlogPostsWithSource()
      : Promise.resolve({ posts: [], source: "default" as const }),
    canBlog ? readBlogPageSettings() : Promise.resolve(DEFAULT_BLOG_PAGE_SETTINGS),
    session.isMaster
      ? listAdminUsers()
      : Promise.resolve({ users: [], source: "file" as const }),
  ]);

  const caseStudies = canPortfolio
    ? await readAllPortfolioCaseStudies(portfolioRes.items)
    : {};
  const primarySource =
    cmsRes.source === "mysql" ||
    portfolioRes.source === "mysql" ||
    blogPostsRes.source === "mysql"
      ? "mysql"
      : cmsRes.source;

  return (
    <AdminPortfolioView
      initialConfigured={configured}
      initialDatabaseConfigured={databaseConfigured}
      initialAuthenticated={true}
      initialSession={session}
      initialItems={portfolioRes.items}
      initialCaseStudies={caseStudies}
      initialCmsConfig={cmsRes.config}
      initialPortfolioPdf={portfolioPdfConfig}
      initialBlogPosts={blogPostsRes.posts}
      initialBlogSettings={blogSettings}
      initialUsers={usersRes.users}
      masterEmail={masterEmail}
      initialSource={primarySource}
    />
  );
}
