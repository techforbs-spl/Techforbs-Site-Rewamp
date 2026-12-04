import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85, 95],
  },
  async headers() {
    return [
      {
        source: "/Portfolio-Doc/:path*",
        headers: [
          {
            key: "Content-Disposition",
            value: "inline",
          },
        ],
      },
    ];
  },
  // Ensure Netlify compatibility
  output: undefined,
};

export default nextConfig;
