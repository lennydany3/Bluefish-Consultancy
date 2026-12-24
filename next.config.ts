import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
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
  async redirects() {
    return [
      // One canonical host: www -> bare domain, keeping the path.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.bluefishconsultancy.com" }],
        destination: "https://bluefishconsultancy.com/:path*",
        permanent: true,
      },
      // Old URLs from the previous site.
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/services", destination: "/our-services", permanent: true },
    ];
  },
};

export default nextConfig;
