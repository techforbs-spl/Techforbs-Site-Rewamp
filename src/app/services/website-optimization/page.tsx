import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { WEBSITE_OPTIMIZATION_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Website Optimization | Speed & Technical SEO | TechForbs",
  description:
    "Core Web Vitals and conversion optimization by TechForbs: speed performance, technical SEO, audits, mobile optimization, broken-link fixes, schema, and CRO.",
  path: "/services/website-optimization",
});

export default function WebsiteOptimizationPage() {
  return <ServicePortalPage config={WEBSITE_OPTIMIZATION_PORTAL} />;
}
