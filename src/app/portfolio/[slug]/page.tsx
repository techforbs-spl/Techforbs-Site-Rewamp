import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import PortfolioCaseStudyView from "@/components/portfolio/PortfolioCaseStudyView";
import { getPortfolioCaseStudy } from "@/data/portfolioCaseStudies";
import { resolveCanonicalPortfolioSlug } from "@/data/siteData";
import {
  readPortfolioCaseStudyById,
  readPortfolioShowcase,
} from "@/lib/portfolioStore";
import { buildPageMetadata, getCaseStudySeoMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = resolveCanonicalPortfolioSlug(slug);
  const [{ items }, storedStudy] = await Promise.all([
    readPortfolioShowcase(),
    readPortfolioCaseStudyById(canonicalSlug),
  ]);
  const resolved = getPortfolioCaseStudy(canonicalSlug, items, storedStudy);

  if (!resolved) {
    return buildPageMetadata({
      title: "Portfolio Case Study Not Found | TechForbs",
      description:
        "The requested portfolio case study could not be found. Browse verified Shopify, WordPress, and custom web projects by TechForbs.",
      path: "/portfolio",
      noIndex: true,
    });
  }

  const seoMeta = getCaseStudySeoMeta(resolved.study);

  return buildPageMetadata({
    title: seoMeta.title,
    description: seoMeta.description,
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
  const canonicalSlug = resolveCanonicalPortfolioSlug(slug);
  if (canonicalSlug !== slug) {
    permanentRedirect(`/portfolio/${canonicalSlug}`);
  }

  const [{ items }, storedStudy] = await Promise.all([
    readPortfolioShowcase(),
    readPortfolioCaseStudyById(canonicalSlug),
  ]);
  const resolved = getPortfolioCaseStudy(canonicalSlug, items, storedStudy);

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
