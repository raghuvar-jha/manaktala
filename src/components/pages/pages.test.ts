import { describe, expect, test, vi } from "vitest";
import { seedData } from "@/data";

// The page modules import server-only helpers; only the pure parts are tested.
vi.mock("next/cache", () => ({ cacheLife: () => {}, cacheTag: () => {} }));

const { relatedServices } = await import("./ServicePage");
const { serviceEquipment } =
  await import("@/components/sections/ServiceEquipment");
const { breadcrumbJsonLd, faqPageJsonLd } = await import("@/lib/jsonld");

describe("serviceEquipment", () => {
  // DESIGN.md §8: each service page shows its matching equipment photo.
  test.each([
    ["cataract-surgery", "iol-master-700.jpg"],
    ["cataract-surgery", "cataract-surgery.jpg"],
    ["cornea-clinic", "corneal-transplant-surgery.jpg"],
    ["keratoconus", "corneal-topography-aberrometry.jpg"],
    ["lasik-refractive", "corneal-topography-aberrometry.jpg"],
    ["glaucoma", "visual-field-perimeter.jpg"],
    ["squint", "synoptophore.jpg"],
  ])("%s shows %s", async (slug, file) => {
    const { cards } = await serviceEquipment(slug);
    expect(cards.map(({ photo }) => photo.file)).toContain(
      `/images/hospital/${file}`,
    );
  });

  test("lists equipment whose photo can't be shown by name", async () => {
    const { cards, others } = await serviceEquipment("refraction");
    expect(cards).toEqual([]);
    expect(others.map(({ slug }) => slug)).toContain(
      "auto-refractometer-keratometer-lensometer",
    );
  });

  test("is empty for maternity services", async () => {
    expect(await serviceEquipment("delivery")).toEqual({
      cards: [],
      others: [],
    });
  });
});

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
