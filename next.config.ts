import type { NextConfig } from "next";

const staticAssetCacheHeader = {
  key: "Cache-Control",
  value: "public, max-age=86400, stale-while-revalidate=604800",
};

// Site-wide security headers. The CSP is limited to directives that cannot
// break Next.js inline scripts or Vercel Analytics: it blocks framing,
// plugins, <base> hijacking, and cross-site form posts.
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const noindexHeader = {
  key: "X-Robots-Tag",
  value: "noindex",
};

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      {
        source: "/donate/success",
        destination: "/donate",
        permanent: true,
      },
      {
        source: "/donate/cancel",
        destination: "/donate",
        permanent: true,
      },
      {
        source: "/cycle-based-strength-training",
        destination: "/cycle-aware-training",
        permanent: true,
      },
      {
        source: "/blog/bad-warm-up-before-lifting",
        destination: "/blog/warm-up-protocol-for-strength-training",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/blog/:slug/opengraph-image",
        headers: [noindexHeader],
      },
      {
        source: "/app-screenshots/:path*",
        headers: [staticAssetCacheHeader],
      },
      {
        source: "/lifestyle-videos/:path*",
        headers: [staticAssetCacheHeader],
      },
      {
        source: "/workout-plans/(.*\\.pdf)",
        headers: [staticAssetCacheHeader, noindexHeader],
      },
      {
        source: "/workout-plans/(.*\\.png)",
        headers: [staticAssetCacheHeader],
      },
      {
        source: "/Logo.jpeg",
        headers: [staticAssetCacheHeader],
      },
      {
        source: "/og-image.:ext(svg|png)",
        headers: [staticAssetCacheHeader],
      },
    ];
  },
};

export default nextConfig;
