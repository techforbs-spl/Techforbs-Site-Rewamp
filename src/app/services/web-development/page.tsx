import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { WEBSITE_DEVELOPMENT_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "Website Development Services | WordPress, PHP, CakePHP, React, Angular & Node - TechForbs",
  description:
    "Full-stack website development by TechForbs: WordPress, custom websites, PHP, CakePHP, React.js, Angular, Node.js, maintenance, and website customization.",
};

export default function WebDevelopmentPage() {
  return <ServicePortalPage config={WEBSITE_DEVELOPMENT_PORTAL} />;
}
