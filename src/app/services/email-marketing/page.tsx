import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { EMAIL_MARKETING_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Email Marketing Services | Lifecycle Growth | TechForbs",
  description:
    "Lifecycle email marketing by TechForbs: campaign management, automated Klaviyo & HubSpot flows, newsletter design, segmentation, and retention growth.",
  path: "/services/email-marketing",
});

export default function EmailMarketingPage() {
  return <ServicePortalPage config={EMAIL_MARKETING_PORTAL} />;
}
