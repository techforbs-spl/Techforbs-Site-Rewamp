import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminPortfolioView } from "@/components";
import { ADMIN_COOKIE_NAME, isAdminConfigured, verifySessionToken } from "@/lib/adminAuth";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { readPortfolioShowcase } from "@/lib/portfolioStore";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio Admin | TechForbs",
  description: "Private portfolio management dashboard for TechForbs.",
  path: "/admin",
  noIndex: true,
});

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const cloudinaryConfigured = isCloudinaryConfigured();
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const authenticated = verifySessionToken(token);

  if (!authenticated) {
    return (
      <AdminPortfolioView
        initialConfigured={configured}
        initialCloudinaryConfigured={cloudinaryConfigured}
        initialAuthenticated={false}
        initialItems={[]}
        initialSource="default"
      />
    );
  }

  const { items, source } = await readPortfolioShowcase({ fresh: true });
  return (
    <AdminPortfolioView
      initialConfigured={configured}
      initialCloudinaryConfigured={cloudinaryConfigured}
      initialAuthenticated={true}
      initialItems={items}
      initialSource={source}
    />
  );
}
