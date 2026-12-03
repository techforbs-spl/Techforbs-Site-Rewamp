import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { API_INTEGRATIONS_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "API & Third-Party Integrations | Payment Gateways, ERP & Custom APIs - TechForbs",
  description:
    "Reliable API and system integrations by TechForbs: payment gateways, third-party APIs, custom REST/GraphQL APIs, e-commerce sync, and business app integrations.",
};

export default function ApiIntegrationsPage() {
  return <ServicePortalPage config={API_INTEGRATIONS_PORTAL} />;
}
