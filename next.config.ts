import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export', // 👈 replaces `next export`
  trailingSlash: true,
  images: {
    unoptimized: true, // must be set when using static export
    domains: [
      'via.placeholder.com',
      // If you are using the other assets, make sure to include them too:
      'site-assets.plasmic.app',
      'pub-9ba39fa3c4764cd0bb3a9579562941d6.r2.dev',
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
