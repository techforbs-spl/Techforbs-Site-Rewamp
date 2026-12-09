import type { Metadata } from "next";
import { PortfolioPageView } from "@/components";
import { buildPageMetadata } from "@/lib/seo";
import { readPortfolioShowcase } from "@/lib/portfolioStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio & Case Studies | TechForbs",
  description:
    "Explore flagship digital commerce, healthcare, fintech, and enterprise engineering case studies built by TechForbs.",
  path: "/portfolio",
  keywords: [
    "TechForbs Portfolio",
    "Shopify Case Studies",
    "Web Development Portfolio",
    "Enterprise Case Studies",
  ],
});

export default async function PortfolioPage() {
  const { items } = await readPortfolioShowcase();
  const visibleItems = items.filter((item) => item.visible !== false);
  return <PortfolioPageView items={visibleItems} />;
}
