import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortfolioCaseStudyView from "@/components/portfolio/PortfolioCaseStudyView";
import { getPortfolioCaseStudy } from "@/data/portfolioCaseStudies";
import {
  readPortfolioCaseStudyById,
  readPortfolioShowcase,
} from "@/lib/portfolioStore";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [{ items }, storedStudy] = await Promise.all([
    readPortfolioShowcase(),
    readPortfolioCaseStudyById(slug),
  ]);
  const resolved = getPortfolioCaseStudy(slug, items, storedStudy);

  if (!resolved) {
    return buildPageMetadata({
      title: "Case Study Not Found | TechForbs",
      description: "Explore TechForbs client case studies and digital solutions.",
      path: "/portfolio",
    });
  }

  return buildPageMetadata({
    title: `${resolved.study.brand} Case Study | TechForbs`,
    description: resolved.study.aboutHeading,
    path: `/portfolio/${resolved.study.id}`,
    keywords: [resolved.study.brand, resolved.study.industry, ...resolved.study.tags],
    image: resolved.study.heroImage,
  });
}

export default async function PortfolioCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ items }, storedStudy] = await Promise.all([
    readPortfolioShowcase(),
    readPortfolioCaseStudyById(slug),
  ]);
  const resolved = getPortfolioCaseStudy(slug, items, storedStudy);

  if (!resolved) {
    notFound();
  }

  return (
    <PortfolioCaseStudyView
      study={resolved.study}
      moreCases={resolved.moreCases.filter((item) => item.visible !== false)}
    />
  );
}
