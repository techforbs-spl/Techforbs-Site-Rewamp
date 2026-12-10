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
    <html lang="en" suppressHydrationWarning className={`dark ${sora.variable}`}>
      <body suppressHydrationWarning className="bg-[#101010] text-white font-sans antialiased">
        <script
          id="tf-opening-guard"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=document.documentElement;var p=location.pathname||"/";if(p.indexOf("/admin")===0)return;if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(location.hash||(location.search&&location.search.indexOf("scrollY=")!==-1))return;try{if(sessionStorage.getItem("scrollTarget"))return;}catch(e){}r.classList.add("tf-opening-active","tf-opening-lock");var bW=function(e){e.preventDefault();};var bT=function(e){e.preventDefault();};var bK=function(e){var k=e.keyCode;if(k===32||k===33||k===34||k===35||k===36||k===38||k===40)e.preventDefault();};var u=function(){if(!r.classList.contains("tf-opening-lock"))return;r.classList.remove("tf-opening-lock");window.removeEventListener("wheel",bW,true);window.removeEventListener("touchmove",bT,true);window.removeEventListener("keydown",bK,true);};window.addEventListener("wheel",bW,{passive:false,capture:true});window.addEventListener("touchmove",bT,{passive:false,capture:true});window.addEventListener("keydown",bK,{passive:false,capture:true});window.addEventListener("pageshow",function(ev){if(ev&&ev.persisted){u();r.classList.remove("tf-opening-active");}});window.__tfUnlockOpeningScroll=u;window.setTimeout(u,920);window.setTimeout(function(){r.classList.remove("tf-opening-active");},1100);}catch(e){}})();`,
          }}
        />
        <div className="tf-site-layer">
          <SiteCmsProvider initialCms={cmsConfig} initialPortfolio={portfolioItems}>
            {children}
          </SiteCmsProvider>
        </div>
        {GA_MEASUREMENT_ID ? <GoogleAnalytics measurementId={GA_MEASUREMENT_ID} /> : null}
      </body>
    </html>
  );
}
