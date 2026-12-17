import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildPageMetadata({
    title: "Private Portfolio Link Moved | TechForbs",
    description:
      "This private TechForbs portfolio document link is invalid or has been replaced.",
    path: `/profile/${slug}`,
    noIndex: true,
  });
}

export default async function LegacyProfilePdfPage() {
  notFound();
}
