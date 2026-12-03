import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { UI_UX_DESIGN_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "UI/UX Design Services | Web UI, Mobile Apps, Navigation & CRO - TechForbs",
  description:
    "Conversion-focused UI/UX design by TechForbs: website UI design, mobile app UI/UX, user experience systems, responsive web design, and navigation optimization.",
};

export default function UiUxDesignPage() {
  return <ServicePortalPage config={UI_UX_DESIGN_PORTAL} />;
}
