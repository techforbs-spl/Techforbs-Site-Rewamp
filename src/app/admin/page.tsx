import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminPortfolioView } from "@/components";
import { getDefaultSiteCmsConfig } from "@/data/siteCmsDefaults";
import { ADMIN_COOKIE_NAME, isAdminConfigured, verifySessionToken } from "@/lib/adminAuth";
import { readSiteCmsConfig } from "@/lib/cmsStore";
import { isMysqlConfigured } from "@/lib/mysql";
import { readAllPortfolioCaseStudies, readPortfolioShowcase } from "@/lib/portfolioStore";
import { buildPageMetadata } from "@/lib/seo";
import "./admin.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio Admin | TechForbs",
  description: "Private portfolio management dashboard for TechForbs.",
  path: "/admin",
  noIndex: true,
});

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const databaseConfigured = isMysqlConfigured();
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const authenticated = verifySessionToken(token);

  if (!authenticated) {
    return (
      <AdminPortfolioView
        initialConfigured={configured}
        initialDatabaseConfigured={databaseConfigured}
        initialAuthenticated={false}
        initialItems={[]}
        initialCaseStudies={{}}
        initialCmsConfig={getDefaultSiteCmsConfig()}
        initialSource="default"
      />
    );
  }

  const [{ items, source }, { config: cmsConfig }] = await Promise.all([
    readPortfolioShowcase(),
    readSiteCmsConfig(),
  ]);
  const caseStudies = await readAllPortfolioCaseStudies(items);
  return (
    <AdminPortfolioView
      initialConfigured={configured}
      initialDatabaseConfigured={databaseConfigured}
      initialAuthenticated={true}
      initialItems={items}
      initialCaseStudies={caseStudies}
      initialCmsConfig={cmsConfig}
      initialSource={source}
    />
  );
}
