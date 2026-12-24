import type { Metadata } from "next";

export const SITE_NAME = "TechForbs";
const RAW_ENV_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "")
  .trim()
  .replace(/\/+$/, "");

export const SITE_URL =
  !RAW_ENV_SITE_URL || RAW_ENV_SITE_URL.includes(".vercel.app")
    ? "https://www.techforbs.com"
    : RAW_ENV_SITE_URL;

export const DEFAULT_TITLE =
  "TechForbs | Shopify Experts & Enterprise Web Development";
export const DEFAULT_DESCRIPTION =
  "TechForbs builds high-converting Shopify stores, custom web apps, WordPress platforms, and AI automation for fast-growing global brands.";

interface PortfolioCaseStudySeoOverride {
  title: string;
  description: string;
}

export const DEFAULT_KEYWORDS = [
  "TechForbs",
  "Shopify Experts",
  "Enterprise Web Development",
  "WordPress Development Agency",
  "Custom Software Development",
  "AI Automation",
];

function buildFallbackKeywords(title: string): string[] {
  const cleanedTitle = title
    .replace(/\s*\|\s*TechForbs.*$/i, "")
    .split(/[|:,—-]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 2 && part.length <= 45);
  return Array.from(new Set([...cleanedTitle, ...DEFAULT_KEYWORDS])).slice(0, 8);
}

const PORTFOLIO_SEO_OVERRIDES: Record<string, PortfolioCaseStudySeoOverride> = {
  "allmax-nutrition": {
    title: "ALLMAX Nutrition Shopify Plus Case Study | TechForbs",
    description:
      "TechForbs scaled ALLMAX Nutrition's Shopify Plus storefront for 70+ sports supplements alongside Maxopolis, a custom Next.js athlete community.",
  },
  "adeeva-nutritionals": {
    title: "Adëeva Nutritionals Storefront Case Study | TechForbs",
    description:
      "TechForbs engineered Adëeva Nutritionals' North American Shopify D2C storefront and practitioner-gated wholesale portal led by Dr. James Meschino.",
  },
  kilongwan: {
    title: "Kilon'Gwan Apparel Shopify Case Study | TechForbs",
    description:
      "Kilon'Gwan partnered with TechForbs to launch a high-speed international Shopify storefront for breathable modal essentials and mobile shopping.",
  },
  "gima-academy": {
    title: "GIMA Medical Education Portal Case Study | TechForbs",
    description:
      "TechForbs engineered Global Integrative Medicine Academy's WordPress and WooCommerce LMS portal for regulated clinical nutrition certification.",
  },
  "bodhi-health": {
    title: "BODHI Health eCommerce Case Study | TechForbs",
    description:
      "TechForbs built Bodhi Health Inc.'s science-led Shopify flagship in Ontario, spotlighting fast-absorbing Sublingual Curcumin strip technology.",
  },
  finarkein: {
    title: "Finarkein Fintech AI Platform Case Study | TechForbs",
    description:
      "TechForbs partnered with Finarkein to showcase autonomous BFSI data analytics serving SBI Cards, Hero FinCorp, Aditya Birla Capital, and UTI.",
  },
  "structural-acrylic-systems": {
    title: "Structural Acrylic Systems Case Study | TechForbs",
    description:
      "TechForbs engineered Structural Acrylic Systems' digital flagship showcasing monolithic acrylic pool panels, FEA load modeling, and global marine installations.",
  },
  digicio: {
    title: "Digicio Enterprise Tech Partner Study | TechForbs",
    description:
      "TechForbs collaborates with Canadian technology partner Digicio on cloud infrastructure, cybersecurity, AI analytics, WordPress, and Shopify builds.",
  },
  "bridge-studio": {
    title: "BRIDGE STUDIO Architecture Case Study | TechForbs",
    description:
      "TechForbs designed and developed Bridge Studio's bespoke digital architecture portfolio in Ahmedabad to showcase spatial and commercial projects.",
  },
  "peddlers-30a": {
    title: "Peddlers 30A Coastal Commerce Case Study | TechForbs",
    description:
      "TechForbs crafted Peddlers 30A's scenic Florida digital flagship unifying bike rentals, live music event discovery, and pavilion retail commerce.",
  },
};

export function clampSeoText(raw: string, maxLen: number): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, Math.max(0, maxLen - 3)).trimEnd();
  const lastSpace = sliced.lastIndexOf(" ");
  const trimmed = lastSpace > Math.floor(maxLen * 0.55) ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.replace(/[.,;:!?-]+$/, "")}...`;
}

/**
 * Resolves SEO-compliant title (30–60 chars) and meta description (<=155 chars)
 * for any portfolio case study (including live MySQL / Admin-created projects).
 */
export function getCaseStudySeoMeta(study: {
  id: string;
  brand: string;
  aboutHeading: string;
  seoTitle?: string;
  seoDescription?: string;
}): { title: string; description: string } {
  const override = PORTFOLIO_SEO_OVERRIDES[study.id];
  const explicitTitle = study.seoTitle?.trim();
  const explicitDesc = study.seoDescription?.trim();

  let title = explicitTitle || override?.title || `${study.brand.trim()} Case Study | TechForbs`;
  if (title.length < 30) {
    title = `${study.brand.trim()} Client Case Study | TechForbs`;
  }
  if (title.length > 60) {
    const suffix = " Case Study | TechForbs";
    const budget = 60 - suffix.length;
    const rawBrand = study.brand.trim();
    const cut = rawBrand.slice(0, budget).trimEnd();
    const sp = cut.lastIndexOf(" ");
    const shortBrand = sp > 8 ? cut.slice(0, sp) : cut;
    title = `${shortBrand}${suffix}`;
  }

  const description = clampSeoText(
    explicitDesc || override?.description || study.aboutHeading,
    154
  );

  return { title, description };
}

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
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
  imageAlt,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;

  const resolvedKeywords = !noIndex
    ? keywords?.length
      ? keywords
      : buildFallbackKeywords(title)
    : undefined;

  return {
    title,
    description,
    ...(resolvedKeywords?.length ? { keywords: resolvedKeywords } : {}),
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          noarchive: true,
          nosnippet: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      siteName: SITE_NAME,
      title,
      description,
      url: canonicalUrl,
      images: [{ url: image, alt: imageAlt || title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
