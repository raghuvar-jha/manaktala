import { describe, expect, test } from "vitest";
import { seedData } from "@/data";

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
