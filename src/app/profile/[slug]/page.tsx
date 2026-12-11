import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrivatePdfViewer from "@/components/portfolio/PrivatePdfViewer";
import { readActivePortfolioPdfConfig } from "@/lib/portfolioPdfStore";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const active = await readActivePortfolioPdfConfig();

  if (slug.toLowerCase() !== active.slug) {
    return buildPageMetadata({
      title: "Private Portfolio Link Not Found | TechForbs",
      description:
        "This private TechForbs portfolio document link is invalid or has been replaced.",
      path: `/profile/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${active.displayName} | Private Deck | TechForbs`,
    description:
      "Confidential TechForbs company profile and digital engineering portfolio shared via private link.",
    path: `/profile/${active.slug}`,
    noIndex: true,
  });
}

export default async function PrivatePortfolioPdfPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const active = await readActivePortfolioPdfConfig();

  if (!slug || slug.toLowerCase() !== active.slug) {
    notFound();
  }

  return <PrivatePdfViewer slug={active.slug} displayName={active.displayName} />;
}
