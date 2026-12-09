import type { MetadataRoute } from "next";
import { getDepartments, getDoctors, getServices } from "@/lib/queries";
import { SITE_URL } from "@/lib/site";

const STATIC_PAGES = [
  "",
  "/about",
  "/doctors",
  "/facilities",
  "/gallery",
  "/awards",
  "/faqs",
  "/contact",
  "/book-appointment",
  "/privacy-policy",
  "/disclaimer",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [departments, services, doctors] = await Promise.all([
    getDepartments(),
    getServices(),
    getDoctors(),
  ]);
  const departmentSlug = Object.fromEntries(
    departments.map(({ key, slug }) => [key, slug]),
  );
  return [
    ...STATIC_PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...doctors.map(({ slug }) => ({ url: `${SITE_URL}/doctors/${slug}` })),
    ...departments.map(({ slug }) => ({ url: `${SITE_URL}/${slug}` })),
    ...services
      .filter(({ department }) => departmentSlug[department])
      .map(({ department, slug }) => ({
        url: `${SITE_URL}/${departmentSlug[department]}/${slug}`,
      })),
  ];
}
