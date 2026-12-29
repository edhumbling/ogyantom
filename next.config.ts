import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/prayer-army",
        destination: "/clan",
        permanent: true,
      },
      {
        source: "/prayer-watch",
        destination: "/clan",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
