import type { NextConfig } from "next";

const isStaticExport = process.env.BUILD_STATIC === "1";
const isStandalone = !isStaticExport && process.env.BUILD_STANDALONE === "1";
const isVercelProduction = process.env.VERCEL_ENV === "production";
const vercelRedirectHost = isVercelProduction
  ? ".*\\.vercel\\.app"
  : "techforbs\\.vercel\\.app";

const nextConfig: NextConfig = {
  htmlLimitedBots: /.*/,
  serverExternalPackages: ["mysql2"],
  images: {
    qualities: [75, 85, 95],
    ...(isStaticExport || isStandalone ? { unoptimized: true } : {}),
  },
  ...(isStaticExport ? { trailingSlash: true } : {}),
  // Standard build on Vercel/Netlify; static HTML export (`out/`) when BUILD_STATIC=1; standalone server when BUILD_STANDALONE=1
  output: isStaticExport ? "export" : isStandalone ? "standalone" : undefined,
  ...(!isStaticExport
    ? {
        outputFileTracingIncludes: {
          "/api/portfolio-pdf": ["./private-assets/**/*"],
          "/profile/[slug]": ["./private-assets/**/*"],
        },
        async redirects() {
          const r301 = (source: string, destination: string) => ({
            source,
            destination,
            statusCode: 301 as const,
          });
          return [
            // Permanently consolidate Vercel default/deployment domains -> primary production domain
            {
              source: "/:path((?!_next/|api/|robots[.]txt$).*)",
              has: [{ type: "host", value: vercelRedirectHost }],
              destination: "https://www.techforbs.com/:path",
              statusCode: 301 as const,
            },

            // Legacy Portfolio & Project Pages (Google index + old links)
            r301("/our-projects", "/portfolio"),
            r301("/our-projects/:path*", "/portfolio"),
            r301("/projects", "/portfolio"),
            r301("/projects/:path*", "/portfolio"),
            r301("/work", "/portfolio"),
            r301("/case-studies", "/portfolio"),
            r301("/case-studies/:slug", "/portfolio/:slug"),
            r301("/portfolio/01-allmax", "/portfolio/allmax-nutrition"),
            r301("/portfolio/02-adeeva", "/portfolio/adeeva-nutritionals"),
            r301("/portfolio/03-kilongwan", "/portfolio/kilongwan"),
            r301("/portfolio/04-gima", "/portfolio/gima-academy"),
            r301("/portfolio/05-bodhi-health", "/portfolio/bodhi-health"),
            r301("/portfolio/06-finarkein", "/portfolio/finarkein"),
            r301("/portfolio/07-hype-distribution", "/portfolio/structural-acrylic-systems"),
            r301("/portfolio/hype-distribution", "/portfolio/structural-acrylic-systems"),
            r301("/portfolio/08-digicio", "/portfolio/digicio"),
            r301("/portfolio/09-bridge-studio", "/portfolio/bridge-studio"),
            r301("/portfolio/10-rejuvenate", "/portfolio/rejuvenate-digital"),

            // Legacy Company, Contact & Legal Pages (Google Sitelinks & site:techforbs.com)
            r301("/about-us", "/about"),
            r301("/about-techforbs", "/about"),
            r301("/our-company", "/about"),
            r301("/company", "/about"),
            r301("/who-we-are", "/about"),
            r301("/team", "/#team-section"),
            r301("/our-team", "/#team-section"),
            r301("/contact-us", "/#contact-section"),
            r301("/contact", "/#contact-section"),
            r301("/get-in-touch", "/#contact-section"),
            r301("/inquiry", "/#contact-section"),
            r301("/request-a-quote", "/#contact-section"),
            r301("/privacy-policy", "/privacy"),
            r301("/refund-policy", "/privacy"),
            r301("/cancellation-policy", "/privacy"),
            r301("/terms-and-conditions", "/terms"),
            r301("/terms-of-use", "/terms"),
            r301("/terms-of-service", "/terms"),

            // Legacy Root Service Pages -> /services/*
            r301("/our-services", "/services/web-development"),
            r301("/services", "/services/web-development"),
            r301("/all-services", "/services/web-development"),
            r301("/website-development", "/services/web-development"),
            r301("/web-development", "/services/web-development"),
            r301("/custom-web-development", "/services/web-development"),
            r301("/web-design", "/services/web-design"),
            r301("/website-design", "/services/web-design"),
            r301("/web-design-services", "/services/web-design"),
            r301("/uiux-design", "/services/ui-ux-design"),
            r301("/ui-ux-design", "/services/ui-ux-design"),
            r301("/ui-ux", "/services/ui-ux-design"),
            r301("/ui-ux-design-services", "/services/ui-ux-design"),
            r301("/it-consultation", "/services/it-consultation"),
            r301("/it-consulting", "/services/it-consultation"),
            r301("/consultation", "/services/it-consultation"),
            r301("/mobile-app-development", "/services/mobile-development"),
            r301("/mobile-development", "/services/mobile-development"),
            r301("/app-development", "/services/mobile-development"),
            r301("/digital-marketing", "/services/digital-marketing"),
            r301("/digital-marketing-services", "/services/digital-marketing"),
            r301("/seo", "/services/digital-marketing"),
            r301("/seo-services", "/services/digital-marketing"),
            r301("/search-engine-optimization", "/services/digital-marketing"),
            r301("/website-optimization", "/services/website-optimization"),
            r301("/web-optimization", "/services/website-optimization"),
            r301("/speed-optimization", "/services/website-optimization"),
            r301("/ecommerce-development", "/services/ecommerce-development"),
            r301("/e-commerce-development", "/services/ecommerce-development"),
            r301("/ecommerce-solutions", "/services/ecommerce-development"),
            r301("/email-marketing", "/services/email-marketing"),
            r301("/ai-automation", "/services/ai-automation"),
            r301("/ai-and-automation", "/services/ai-automation"),
            r301("/api-integrations", "/services/api-integrations"),
            r301("/api-integration", "/services/api-integrations"),
            r301("/custom-software", "/services/custom-software"),
            r301("/custom-software-development", "/services/custom-software"),
            r301("/custom-web-application", "/services/custom-software"),
            r301("/dedicated-team", "/services/dedicated-team"),
            r301("/dedicated-development-team", "/services/dedicated-team"),
            r301("/dedicated-developers", "/services/dedicated-team"),
            r301("/shopify-services", "/services/shopify-services"),
            r301("/wordpress-services", "/services/wordpress-services"),
            r301("/wordpress-plugin-development", "/services/wordpress-services"),

            // Legacy Root Technology & Hire Pages
            r301("/technologies", "/technologies/shopify"),
            r301("/technology", "/technologies/shopify"),
            r301("/shopify", "/technologies/shopify"),
            r301("/shopify-development", "/technologies/shopify"),
            r301("/shopify-development-agency", "/technologies/shopify"),
            r301("/shopify-plus", "/technologies/shopify"),
            r301("/wordpress", "/technologies/wordpress"),
            r301("/wordpress-development", "/technologies/wordpress"),
            r301("/wordpress-development-agency", "/technologies/wordpress-development-agency"),
            r301("/woocommerce", "/technologies/woocommerce"),
            r301("/woocommerce-development", "/technologies/woocommerce"),
            r301("/php", "/technologies/php"),
            r301("/php-development", "/technologies/php"),
            r301("/react", "/technologies/react"),
            r301("/reactjs", "/technologies/react"),
            r301("/react-development", "/technologies/react"),
            r301("/reactjs-development", "/technologies/react"),
            r301("/node-js", "/technologies/node-js"),
            r301("/nodejs", "/technologies/node-js"),
            r301("/nodejs-development", "/technologies/node-js"),
            r301("/node-js-development", "/technologies/node-js"),
            r301("/laravel", "/technologies/laravel"),
            r301("/laravel-development", "/technologies/laravel"),
            r301("/drupal", "/technologies/drupal"),
            r301("/drupal-development", "/technologies/drupal"),
            r301("/hire-developers", "/hire-shopify-developers"),
            r301("/hire-uiux-designers", "/hire-ui-ux-designers"),
            r301("/hire-nodejs-developers", "/hire-node-js-developers"),
            r301("/hire-reactjs-developers", "/hire-react-developers"),

            // Legacy WordPress Root Blog Post URLs & Categories/Tags/Feeds
            r301("/integrating-ai-vr", "/blog/integrating-ai-vr"),
            r301("/cloud-computings-impact", "/blog/cloud-computings-impact"),
            r301("/vertical-artificial-intelligence", "/blog/vertical-artificial-intelligence"),
            r301("/how-to-maintain-code", "/blog/how-to-maintain-code"),
            r301("/code-maintability", "/blog/how-to-maintain-code"),
            r301("/code-maintainability", "/blog/how-to-maintain-code"),
            r301("/seo-optimize-site-for-search-engines", "/blog/seo-optimize-site-for-search-engines"),
            r301("/seo-search-engine-optimization", "/blog/seo-optimize-site-for-search-engines"),
            r301("/popular-programming-languages", "/blog/popular-programming-languages"),
            r301("/which-programming-language-is-best-2023", "/blog/popular-programming-languages"),
            r301("/category/:cat/integrating-ai-vr", "/blog/integrating-ai-vr"),
            r301("/category/:cat/cloud-computings-impact", "/blog/cloud-computings-impact"),
            r301("/category/:cat/vertical-artificial-intelligence", "/blog/vertical-artificial-intelligence"),
            r301("/category/:cat/how-to-maintain-code", "/blog/how-to-maintain-code"),
            r301("/category/:cat/seo-optimize-site-for-search-engines", "/blog/seo-optimize-site-for-search-engines"),
            r301("/category/:cat/popular-programming-languages", "/blog/popular-programming-languages"),
            r301("/category/:path*", "/blog"),
            r301("/blog/category/:path*", "/blog"),
            r301("/tag/:path*", "/blog"),
            r301("/blog/tag/:path*", "/blog"),
            r301("/author/:path*", "/blog"),
            r301("/blogs", "/blog"),
            r301("/blogs/:slug*", "/blog/:slug*"),
            r301("/articles", "/blog"),
            r301("/articles/:path*", "/blog"),
            r301("/news", "/blog"),
            r301("/insights", "/blog"),
            r301("/feed", "/blog"),
            r301("/comments/feed", "/blog"),
          ];
        },
        async headers() {
          const noIndexHeaders = [
            {
              key: "X-Robots-Tag",
              value: "noindex, nofollow, noarchive",
            },
          ];
          return [
            // Never allow any *.vercel.app hostname (preview or alias) to be indexed by search engines
            {
              source: "/:path*",
              has: [{ type: "host", value: ".*\\.vercel\\.app" }],
              headers: [
                {
                  key: "X-Robots-Tag",
                  value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
                },
              ],
            },
            { source: "/profile/:path*", headers: noIndexHeaders },
            { source: "/admin", headers: noIndexHeaders },
            { source: "/admin/:path*", headers: noIndexHeaders },
            { source: "/blog-admin", headers: noIndexHeaders },
            { source: "/blog-admin/:path*", headers: noIndexHeaders },
            { source: "/api/portfolio-pdf", headers: noIndexHeaders },
            { source: "/:path(.*\\.pdf)", headers: noIndexHeaders },
          ];
        },
      }
    : {}),
};

export default nextConfig;
