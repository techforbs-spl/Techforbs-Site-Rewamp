import type { NextConfig } from "next";

const isStaticExport = process.env.BUILD_STATIC === "1";
const isStandalone = !isStaticExport && process.env.BUILD_STANDALONE === "1";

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
          "/[slug]": ["./private-assets/**/*"],
          "/profile/[slug]": ["./private-assets/**/*"],
        },
        async headers() {
          const noIndexHeaders = [
            {
              key: "X-Robots-Tag",
              value: "noindex, nofollow, noarchive",
            },
          ];
          return [
            { source: "/portfolio.pdf", headers: noIndexHeaders },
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
