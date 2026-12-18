import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { seedData } from "@/data";
import nextConfig from "../../next.config";

const redirects = await nextConfig.redirects!();

/** "/team/ → /doctors" lines from docs/SPEC.md §3, without trailing slashes */
const spec = [
  ...readFileSync("docs/SPEC.md", "utf8").matchAll(
    /^(\/[\w-]+)\/?\s+→ (\/[\w/-]+)/gm,
  ),
].map(([, source, destination]) => ({ source, destination }));

test("every old URL in SPEC.md §3 has a 301", () => {
  expect(spec.length).toBeGreaterThan(15);
  // /maternity and /awards kept their address.
  const moved = spec.filter((r) => r.source !== r.destination);
  for (const rule of moved) {
    expect(redirects).toContainEqual({ ...rule, statusCode: 301 });
  }
  expect(redirects).toHaveLength(moved.length);
});

test("service redirects point at published services", () => {
  const services = seedData.services
    .filter((s) => s.isPublished)
    .map((s) => s.slug);
  for (const { destination } of redirects) {
    const slug = destination.match(/^\/eye-care\/(.+)/)?.[1];
    if (slug) expect(services).toContain(slug);
  }
});
