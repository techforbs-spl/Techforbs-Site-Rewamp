import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { ECOMMERCE_DEVELOPMENT_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "E-commerce Development | Shopify & WooCommerce | TechForbs",
  description:
    "Full-cycle e-commerce development by TechForbs: Shopify, Shopify Plus, WooCommerce, custom stores, migrations, payment gateways, and store optimization.",
  path: "/services/ecommerce-development",
});

export default function EcommerceDevelopmentPage() {
  return <ServicePortalPage config={ECOMMERCE_DEVELOPMENT_PORTAL} />;
}
