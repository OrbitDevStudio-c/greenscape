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
    // Serve AVIF where supported, WebP as fallback.
    formats: ["image/avif", "image/webp"],
    // Required since Next.js 16: explicit allowlist of quality values.
    qualities: [60, 75, 85],
    // Remote photography source (Unsplash License – free for commercial use).
    // Replace or extend when the client supplies their own photography.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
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
