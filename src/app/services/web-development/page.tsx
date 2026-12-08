import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { WEBSITE_DEVELOPMENT_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Development Services | React, PHP & WP | TechForbs",
  description:
    "Full-stack website development by TechForbs: WordPress, custom websites, PHP, CakePHP, React.js, Angular, Node.js, maintenance, and website customization.",
  path: "/services/web-development",
});

export default function WebDevelopmentPage() {
  return <ServicePortalPage config={WEBSITE_DEVELOPMENT_PORTAL} />;
}
