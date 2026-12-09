import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { SiteCmsProvider } from "@/components/cms/SiteCmsContext";
import { getCachedSiteCmsConfig } from "@/lib/cmsStore";
import { getCachedPortfolioShowcase } from "@/lib/portfolioStore";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";
import "@/styles/webflow.css";
import "@/styles/techforbs-theme.css";
import "@/styles/embedded-styles.css";

const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "G-KLGJT163XV";

export const viewport: Viewport = {
  themeColor: "#00beff",
};

// Display face for the hero headline.
const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: "/images/hero/hero-section-image-extended.webp",
        alt: DEFAULT_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/hero/hero-section-image-extended.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [{ config: cmsConfig }, { items: portfolioItems }] = await Promise.all([
    getCachedSiteCmsConfig(),
    getCachedPortfolioShowcase(),
  ]);

  return (
    <html lang="en" className={`dark ${sora.variable}`}>
      <body suppressHydrationWarning className="bg-[#101010] text-white font-sans antialiased">
        <SiteCmsProvider initialCms={cmsConfig} initialPortfolio={portfolioItems}>
          {children}
        </SiteCmsProvider>
        {GA_MEASUREMENT_ID ? <GoogleAnalytics measurementId={GA_MEASUREMENT_ID} /> : null}
      </body>
    </html>
  );
}
