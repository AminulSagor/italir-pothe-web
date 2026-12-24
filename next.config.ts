import type { NextConfig } from "next";

import { PUBLIC_SITE_CONFIG } from "./constant/public-site.constant.ts";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // The app QR code opens /app: phones go straight to their own store,
  // everything else sees the page with both store buttons.
  async redirects() {
    return [
      {
        source: "/app",
        has: [{ type: "header", key: "user-agent", value: ".*Android.*" }],
        destination: PUBLIC_SITE_CONFIG.googlePlayUrl,
        permanent: false,
      },
      {
        source: "/app",
        has: [
          { type: "header", key: "user-agent", value: ".*(?:iPhone|iPad|iPod).*" },
        ],
        destination: PUBLIC_SITE_CONFIG.appStoreUrl,
        permanent: false,
      },
    ];
  },
  experimental: {
    authInterrupts: true,
  },
};

export default nextConfig;
