import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { SiteCmsProvider } from "@/components/cms/SiteCmsContext";
import { compactPortfolioForSsr, compactSiteCmsForSsr } from "@/lib/cmsCompact";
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
  themeColor: "#0077ff",
};

// Primary UI body face (latin-subsetted & self-hosted by next/font with zero waterfall)
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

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
  keywords: [
    "TechForbs",
    "Shopify Experts",
    "Shopify Plus Development",
    "Enterprise Web Development",
    "WordPress Development Agency",
    "AI Automation",
  ],
  robots: {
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
  verification: {
    google: "UzCO-TedbGygvLNVHvFTG0qfO_EdzReKJqVKS_6vBFo",
  },
  other: {
    "msapplication-navbutton-color": "#0077ff",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "TechForbs Services Private Limited",
      alternateName: "TechForbs",
      url: SITE_URL,
      logo: `${SITE_URL}/images/brand/techforbs-logo-white.webp`,
      email: "info@techforbs.com",
      telephone: "+91 971 401 9476",
      address: {
        "@type": "PostalAddress",
        streetAddress: "E-1219, Ganesh Glory 11, S.G. Highway",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        postalCode: "382470",
        addressCountry: "IN",
      },
      sameAs: ["https://in.linkedin.com/company/techforbs"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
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
  const compactCms = compactSiteCmsForSsr(cmsConfig);
  const compactPortfolio = compactPortfolioForSsr(portfolioItems);

  return (
    <html lang="en" suppressHydrationWarning className={`dark ${inter.variable} ${sora.variable}`}>
      <body suppressHydrationWarning className="bg-[#101010] text-white font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        <script
          id="tf-opening-guard"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=document.documentElement;var p=location.pathname||"/";if(p.indexOf("/admin")===0||p.indexOf("/blog-admin")===0||p.indexOf("/profile")===0)return;if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(location.hash||(location.search&&location.search.indexOf("scrollY=")!==-1))return;try{if(sessionStorage.getItem("scrollTarget"))return;}catch(e){}if(p==="/"){r.setAttribute("data-hero-intro","active");window.setTimeout(function(){r.removeAttribute("data-hero-intro");},950);}else{r.classList.add("tf-opening-active");}r.classList.add("tf-opening-lock");var bW=function(e){e.preventDefault();};var bT=function(e){e.preventDefault();};var bK=function(e){var k=e.keyCode;if(k===32||k===33||k===34||k===35||k===36||k===38||k===40)e.preventDefault();};var u=function(){if(!r.classList.contains("tf-opening-lock"))return;r.classList.remove("tf-opening-lock");window.removeEventListener("wheel",bW,true);window.removeEventListener("touchmove",bT,true);window.removeEventListener("keydown",bK,true);};window.addEventListener("wheel",bW,{passive:false,capture:true});window.addEventListener("touchmove",bT,{passive:false,capture:true});window.addEventListener("keydown",bK,{passive:false,capture:true});window.addEventListener("pageshow",function(ev){if(ev&&ev.persisted){u();r.classList.remove("tf-opening-active");r.removeAttribute("data-hero-intro");}});window.__tfUnlockOpeningScroll=u;window.setTimeout(u,700);window.setTimeout(function(){r.classList.remove("tf-opening-active");},1000);}catch(e){}})();`,
          }}
        />
        <div className="tf-site-layer">
          <SiteCmsProvider initialCms={compactCms} initialPortfolio={compactPortfolio}>
            {children}
          </SiteCmsProvider>
        </div>
        {GA_MEASUREMENT_ID ? (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
            />
            <script
              id="tf-ga4-init"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(GA_MEASUREMENT_ID).replace(/</g, "\\u003c")});`,
              }}
            />
            <GoogleAnalytics measurementId={GA_MEASUREMENT_ID} />
          </>
        ) : null}
      </body>
    </html>
  );
}
