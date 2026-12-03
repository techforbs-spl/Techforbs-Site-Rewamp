import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { WEBSITE_OPTIMIZATION_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "Website Optimization | Speed, Technical SEO, Schema & CRO - TechForbs",
  description:
    "Core Web Vitals and conversion optimization by TechForbs: speed performance, technical SEO, audits, mobile optimization, broken-link fixes, schema, and CRO.",
};

export default function WebsiteOptimizationPage() {
  return <ServicePortalPage config={WEBSITE_OPTIMIZATION_PORTAL} />;
}
