import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { CUSTOM_SOFTWARE_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Software & Web Application Development | TechForbs",
  description:
    "Custom web application engineering by TechForbs: bespoke React and PHP applications, internal business portals, and custom e-commerce systems.",
  path: "/services/custom-software",
});

export default function CustomSoftwarePage() {
  return <ServicePortalPage config={CUSTOM_SOFTWARE_PORTAL} />;
}
