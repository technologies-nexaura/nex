import type { NextConfig } from "next";

const config: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] },
  async redirects() {
    return [
      { source: "/portfolio/:path*", destination: "/en/projects/:path*", permanent: true },
      { source: "/:locale(en|de)/portfolio/:path*", destination: "/:locale/projects/:path*", permanent: true },
    ];
  },
};

export default config;
