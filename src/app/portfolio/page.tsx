import type { Metadata } from "next";
import { PortfolioPageView } from "@/components";
import { buildPageMetadata } from "@/lib/seo";
import { readPortfolioShowcase } from "@/lib/portfolioStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Client Portfolio | TechForbs",
  description:
    "Explore flagship digital commerce, healthcare, fintech, and enterprise engineering engagements built by TechForbs.",
  path: "/portfolio",
  noIndex: true,
});

export default async function PortfolioPage() {
  const { items } = await readPortfolioShowcase();
  return <PortfolioPageView items={items} />;
}
