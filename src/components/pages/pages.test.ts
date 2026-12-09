import { describe, expect, test, vi } from "vitest";
import { seedData } from "@/data";

// The page modules import server-only helpers; only the pure parts are tested.
vi.mock("next/cache", () => ({ cacheLife: () => {}, cacheTag: () => {} }));

const { relatedServices } = await import("./ServicePage");
const { breadcrumbJsonLd, faqPageJsonLd } = await import("@/lib/jsonld");

describe("relatedServices", () => {
  const eye = seedData.services.filter((s) => s.department === "eye");

  test("leaves out the current service and puts featured ones first", () => {
    const related = relatedServices(eye, "cataract-surgery");
    expect(related.map((s) => s.slug)).not.toContain("cataract-surgery");
    expect(related.length).toBeLessThanOrEqual(6);
    const firstPlain = related.findIndex((s) => !s.featured);
    if (firstPlain >= 0) {
      expect(related.slice(firstPlain).every((s) => !s.featured)).toBe(true);
    }
  });

  test("stays inside the department", () => {
    expect(
      relatedServices(eye, "glaucoma").every((s) => s.department === "eye"),
    ).toBe(true);
  });
});

test("breadcrumbJsonLd numbers absolute URLs from 1", () => {
  const ld = breadcrumbJsonLd([
    { label: "Home", href: "/" },
    { label: "Eye Care", href: "/eye-care" },
  ]);
  expect(ld.itemListElement[1]).toMatchObject({
    position: 2,
    name: "Eye Care",
    item: expect.stringMatching(/^https?:\/\/.+\/eye-care$/),
  });
});

test("faqPageJsonLd", () => {
  expect(faqPageJsonLd([{ question: "Q", answer: "A" }]).mainEntity[0]).toEqual(
    {
      "@type": "Question",
      name: "Q",
      acceptedAnswer: { "@type": "Answer", text: "A" },
    },
  );
});
