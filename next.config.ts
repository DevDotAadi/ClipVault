import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/services/ugc",
        destination: "/services/clipping-ugc",
        permanent: true,
      },
      {
        source: "/services/distribution",
        destination: "/services/clipping-ugc",
        permanent: true,
      },
      {
        source: "/services/founder-content",
        destination: "/services/founder-media",
        permanent: true,
      },
    ];
  },
  images: {
    qualities: [95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "pbs.twimg.com",
      },
      {
        protocol: "https",
        hostname: "dms.licdn.com",
      },
      {
        protocol: "https",
        hostname: "media.licdn.com",
      },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
