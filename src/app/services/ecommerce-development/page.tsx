import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { ECOMMERCE_DEVELOPMENT_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "E-commerce Development Services | WooCommerce, Shopify & Custom Stores - TechForbs",
  description:
    "Full-cycle e-commerce development by TechForbs: WooCommerce, Shopify, Shopify Plus, custom e-commerce, migrations, shopping carts, payment gateways, and store maintenance.",
};

export default function EcommerceDevelopmentPage() {
  return <ServicePortalPage config={ECOMMERCE_DEVELOPMENT_PORTAL} />;
}
