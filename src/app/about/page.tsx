import type { Metadata } from "next";
import { AboutPageView } from "@/components";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About TechForbs | Web, eCommerce & Custom IT Solutions",
  description:
    "Learn how TechForbs delivers scalable web, Shopify, WordPress, WooCommerce, React, PHP, and UI/UX solutions for startups and global enterprises.",
  path: "/about",
  keywords: [
    "About TechForbs",
    "IT Solutions Company",
    "Shopify Experts",
    "WordPress Development Agency",
    "TechForbs Philosophy",
  ],
});

export default function AboutPage() {
  return <AboutPageView />;
}
