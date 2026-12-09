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

const nextConfig: NextConfig = {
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
