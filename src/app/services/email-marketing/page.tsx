import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { EMAIL_MARKETING_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "Email Marketing Services | Campaigns, Automation, Newsletters & Retention - TechForbs",
  description:
    "Lifecycle email marketing by TechForbs: campaign management, automated Klaviyo/HubSpot flows, newsletter design, segmentation strategy, retention, and optimization.",
};

export default function EmailMarketingPage() {
  return <ServicePortalPage config={EMAIL_MARKETING_PORTAL} />;
}
