import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { SHOPIFY_SERVICES_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Shopify Development Services | Themes & Apps | TechForbs",
  description:
    "End-to-end Shopify services by TechForbs: store builds, theme customization, custom Shopify apps, migrations, API integrations, and Shopify Plus.",
  path: "/services/shopify-services",
});

export default function ShopifyServicesPage() {
  return <ServicePortalPage config={SHOPIFY_SERVICES_PORTAL} />;
}
