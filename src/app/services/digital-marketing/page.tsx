import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { DIGITAL_MARKETING_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "Digital Marketing Services | SEO, Google Ads, Meta & LinkedIn Growth - TechForbs",
  description:
    "ROI-driven digital marketing by TechForbs: SEO, social media marketing, Google Ads, Facebook, Instagram & LinkedIn ads, content marketing, and strategy.",
};

export default function DigitalMarketingPage() {
  return <ServicePortalPage config={DIGITAL_MARKETING_PORTAL} />;
}
