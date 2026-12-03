import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { CUSTOM_SOFTWARE_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "Custom Software & Web Applications | React, PHP & Business Systems - TechForbs",
  description:
    "Custom web application engineering by TechForbs: bespoke React and PHP applications, internal business portals, and custom e-commerce systems.",
};

export default function CustomSoftwarePage() {
  return <ServicePortalPage config={CUSTOM_SOFTWARE_PORTAL} />;
}
