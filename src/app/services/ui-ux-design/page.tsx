import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { UI_UX_DESIGN_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "UI/UX Design Services | Web & Mobile Apps | TechForbs",
  description:
    "Conversion-focused UI/UX design by TechForbs: web & mobile interfaces, user experience systems, responsive wireframes, and navigation optimization.",
  path: "/services/ui-ux-design",
});

export default function UiUxDesignPage() {
  return <ServicePortalPage config={UI_UX_DESIGN_PORTAL} />;
}
