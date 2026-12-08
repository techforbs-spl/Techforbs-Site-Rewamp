import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { DIGITAL_MARKETING_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Marketing Services | SEO & Paid Ads | TechForbs",
  description:
    "ROI-driven digital marketing by TechForbs: SEO, social media marketing, Google Ads, Facebook, Instagram & LinkedIn ads, content marketing, and strategy.",
  path: "/services/digital-marketing",
});

export default function DigitalMarketingPage() {
  return <ServicePortalPage config={DIGITAL_MARKETING_PORTAL} />;
}
