import type { Metadata } from "next";
import { HireDeveloperPage } from "@/components";
import { HIRE_DEVELOPER_PAGES } from "@/data/hireDevelopers";
import { buildPageMetadata } from "@/lib/seo";

const config = HIRE_DEVELOPER_PAGES["hire-shopify-developers"];

export const metadata: Metadata = buildPageMetadata({
  title: config.metaTitle,
  description: config.metaDescription,
  path: `/${config.slug}`,
  keywords: config.keywords,
});

export default function HireShopifyDevelopersPage() {
  return <HireDeveloperPage config={config} />;
}
