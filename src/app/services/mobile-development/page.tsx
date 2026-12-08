import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { MOBILE_DEVELOPMENT_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Mobile App Development | iOS & Android Apps | TechForbs",
  description:
    "Production mobile app engineering by TechForbs: custom mobile app development, mobile application UI/UX design, and speed/store optimization.",
  path: "/services/mobile-development",
});

export default function MobileDevelopmentPage() {
  return <ServicePortalPage config={MOBILE_DEVELOPMENT_PORTAL} />;
}
