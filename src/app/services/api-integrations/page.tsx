import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { API_INTEGRATIONS_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "API & Third-Party Integrations Services | TechForbs",
  description:
    "Reliable API and system integrations by TechForbs: payment gateways, third-party APIs, custom REST and GraphQL endpoints, ERP, and eCommerce sync.",
  path: "/services/api-integrations",
});

export default function ApiIntegrationsPage() {
  return <ServicePortalPage config={API_INTEGRATIONS_PORTAL} />;
}
