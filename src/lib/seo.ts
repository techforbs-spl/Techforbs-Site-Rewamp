import type { Metadata } from "next";

export const SITE_NAME = "TechForbs";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://techforbs.vercel.app"
).replace(/\/+$/, "");

export const DEFAULT_TITLE =
  "TechForbs | Shopify Experts & Enterprise Web Development";
export const DEFAULT_DESCRIPTION =
  "TechForbs builds high-converting Shopify stores, custom web apps, WordPress platforms, and AI automation for fast-growing global brands.";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  image?: string;
  noIndex?: boolean;
}

/**
 * Builds consistent Next.js page metadata with canonical URL, Open Graph, and Twitter tags.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  image = "/images/hero/hero-section-image-extended.webp",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
            nocache: true,
          },
        }
      : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type,
      siteName: SITE_NAME,
      title,
      description,
      url: canonicalUrl,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
