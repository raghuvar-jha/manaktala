import type { NextConfig } from "next";

// Old WordPress URLs (docs/SPEC.md §3). Next strips the trailing slash first,
// so sources are written without one. Browsers keep #anchors across redirects,
// so /team/#Dr-Anil lands on the matching card on /doctors.
const oldUrls: Record<string, string> = {
  "/about-us": "/about",
  "/team": "/doctors",
  "/services": "/eye-care",
  "/services-2": "/maternity",
  "/cataract-surgery": "/eye-care/cataract-surgery",
  "/cornea-clinic": "/eye-care/cornea-clinic",
  "/keratoconus": "/eye-care/keratoconus",
  "/lasik-refractive": "/eye-care/lasik-refractive",
  "/diabetic-eye-care": "/eye-care/diabetic-retinopathy",
  "/glaucoma-diagnose-management": "/eye-care/glaucoma",
  "/refraction": "/eye-care/refraction",
  "/photo-gallery": "/gallery",
  "/faqs-feedback": "/faqs",
  "/contact-us": "/contact",
  "/appointment": "/book-appointment",
  "/happy-patients": "/awards",
};

const isDev = process.env.NODE_ENV === "development";

// Pages are static, so scripts can't carry a per-request nonce: Next's inline
// scripts need 'unsafe-inline'. Google hosts: Analytics and the map embed.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""} https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com`,
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Only on Vercel: it would break http:// testing from a phone.
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    // Browsers ask for this even when the page links its own icons.
    return [{ source: "/favicon.ico", destination: "/icon/32" }];
  },
  async redirects() {
    return Object.entries(oldUrls).map(([source, destination]) => ({
      source,
      destination,
      // SPEC asks for 301; `permanent: true` would send 308.
      statusCode: 301 as const,
    }));
  },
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
};

export default nextConfig;
