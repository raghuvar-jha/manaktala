import { describe, expect, test, vi } from "vitest";
import { seedData } from "@/data";
import { getEquipment, getFacilities } from "@/lib/queries";

vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));

const { departments, services, doctors, awards, settings } = seedData;
const doctorSlugs = doctors.map((doctor) => doctor.slug);

describe("seed data", () => {
  test("has the expected content", () => {
    expect(departments.map((d) => d.key)).toEqual(["eye", "maternity"]);
    expect(services).toHaveLength(17);
    expect(doctors.map((d) => d.anchorId)).toEqual([
      "Dr-Anil",
      "Dr-Neelam",
      "Dr-Karan",
      "Dr-Ruchita",
    ]);
    expect(settings.stats.map((s) => `${s.value}${s.suffix ?? ""}`)).toEqual([
      "2000",
      "25+",
      "4",
      "NABH",
    ]);
  });

  test("references point at real doctors", () => {
    for (const { recipient } of awards)
      expect(doctorSlugs).toContain(recipient);
    for (const { leadDoctor } of departments) {
      expect(doctorSlugs).toContain(leadDoctor);
    }
  });

  test("facilities and equipment point at real photos and services", () => {
    const files = seedData.photos.map(({ file }) => file);
    const eyeServices = services
      .filter((s) => s.department === "eye")
      .map((s) => s.slug);
    for (const { photo } of [...seedData.facilities, ...seedData.equipment]) {
      if (photo) expect(files).toContain(photo);
    }
    for (const item of seedData.equipment) {
      expect(eyeServices).toEqual(expect.arrayContaining(item.services));
    }
  });

  test("equipment stays listed without a photo that lacks consent", async () => {
    const refractometer = (await getEquipment("refraction")).find(({ slug }) =>
      slug.startsWith("auto-refractometer"),
    );
    expect(refractometer).toMatchObject({ photo: null });
  });

  test("maternity shows no facility photos yet (CONTENT.md §5)", async () => {
    const facilities = await getFacilities("maternity");
    expect(facilities.length).toBeGreaterThan(0);
    expect(facilities.every(({ photo }) => photo === null)).toBe(true);
  });

  test("only Dr. Karan has personal stats, and they aren't hospital totals", () => {
    expect(doctors.filter((d) => d.stats.length).map((d) => d.slug)).toEqual([
      "dr-karan-bhatia",
    ]);
    expect(JSON.stringify(settings)).not.toMatch(/45,?000|30,?000|1,?500/);
  });

  test("makes no superlative or guarantee claims (CLAUDE.md rule 8)", () => {
    expect(JSON.stringify(seedData)).not.toMatch(
      /\bbest\b|painless|guarantee|100%/i,
    );
  });
});
