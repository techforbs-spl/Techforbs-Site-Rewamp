import type { NextConfig } from "next";

const isStaticExport = process.env.BUILD_STATIC === "1";
const isStandalone = !isStaticExport && process.env.BUILD_STANDALONE === "1";

const nextConfig: NextConfig = {
  serverExternalPackages: ["mysql2"],
  images: {
    qualities: [75, 85, 95],
    ...(isStaticExport || isStandalone ? { unoptimized: true } : {}),
  },
  ...(isStaticExport ? { trailingSlash: true } : {}),
  // Standard build on Vercel/Netlify; static HTML export (`out/`) when BUILD_STATIC=1; standalone server when BUILD_STANDALONE=1
  output: isStaticExport ? "export" : isStandalone ? "standalone" : undefined,
};

export default nextConfig;
