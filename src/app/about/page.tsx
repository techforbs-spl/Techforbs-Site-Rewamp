import type { Metadata } from "next";
import { AboutPageView } from "@/components";

export const metadata: Metadata = {
  title: "About TechForbs | Web, eCommerce & Custom IT Solutions",
  description:
    "TechForbs specializes in web and E-commerce solutions, web optimization, Shopify, WordPress, WooCommerce, PHP, React JS, and UI/UX design for startups and established businesses.",
  keywords: [
    "About TechForbs",
    "IT Solutions Company",
    "Shopify Experts",
    "WordPress Development Agency",
    "TechForbs Philosophy",
  ],
};

export default function AboutPage() {
  return <AboutPageView />;
}
