import type { Metadata } from "next";
import { PortfolioPageView } from "@/components";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Client Portfolio | TechForbs",
  description:
    "Explore ten flagship digital commerce, healthcare, fintech, and enterprise engineering engagements built by TechForbs.",
  path: "/portfolio",
  noIndex: true,
});

export default function PortfolioPage() {
  return <PortfolioPageView />;
}
