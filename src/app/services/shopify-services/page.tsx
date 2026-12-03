import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { SHOPIFY_SERVICES_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "Shopify Services | Themes, Custom Apps, Shopify Plus & Store Optimization - TechForbs",
  description:
    "End-to-end Shopify services by TechForbs: store development, theme customization, custom Shopify apps, migrations, API integrations, Shopify Plus, and maintenance.",
};

export default function ShopifyServicesPage() {
  return <ServicePortalPage config={SHOPIFY_SERVICES_PORTAL} />;
}
