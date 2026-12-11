import type { NextConfig } from "next";

/**
 * Security headers applied to every route.
 * CSP is intentionally not set here yet: it will be added in Phase 9
 * once all third-party origins (maps embed, analytics, etc.) are known.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  reactStrictMode: true,

  images: {
    // WebP: broad support and fast to encode on first request.
    formats: ["image/webp"],
    // Required since Next.js 16: explicit allowlist of quality values.
    qualities: [60, 75, 85],
    // Photography is self-hosted in /public/images. To load a client's CDN
    // instead, add it here, e.g. { protocol: "https", hostname: "cdn.example.com" }.
    remotePatterns: [],
    // Largest rendered width is a full-bleed hero; 2560 covers 1440px @2x displays.
    deviceSizes: [640, 750, 828, 1080, 1280, 1600, 1920, 2560],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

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
