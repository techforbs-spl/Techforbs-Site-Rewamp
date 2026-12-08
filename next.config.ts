import type { NextConfig } from "next";

const isStandalone = process.env.BUILD_STANDALONE === "1";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
    ...(isStandalone ? { unoptimized: true } : {}),
  },
  // Standard build on Vercel/Netlify; standalone server bundle when BUILD_STANDALONE=1
  output: isStandalone ? "standalone" : undefined,
};

export default nextConfig;
