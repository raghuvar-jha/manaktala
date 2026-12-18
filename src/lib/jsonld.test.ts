import { expect, test } from "vitest";
import { seedData } from "@/data";
import { expandDays, hospitalJsonLd, physicianJsonLd } from "@/lib/jsonld";

const { settings, doctors, awards } = seedData;

test("expandDays", () => {
  expect(expandDays("Mon–Fri")).toEqual([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ]);
  expect(expandDays("Sat")).toEqual(["Saturday"]);
  expect(() => expandDays("Weekdays")).toThrow();
});

test("hospital hours match the OPD timings", () => {
  const { openingHoursSpecification: hours } = hospitalJsonLd(
    settings,
    doctors,
  );
  expect(hours.map(({ opens, closes }) => [opens, closes])).toEqual([
    ["09:00", "17:00"],
    ["10:00", "17:00"],
  ]);
  expect(JSON.stringify(hours)).not.toContain("Sunday");
});

test("the hospital entry has the building photo and its accreditation", () => {
  const { image, description } = hospitalJsonLd(settings, doctors);
  expect(seedData.photos.map(({ file }) => file)).toContain(
    new URL(image).pathname,
  );
  expect(description).toContain("NABH");
});

test("every doctor the hospital lists has a Physician entry", () => {
  const ids = doctors.map((d) => physicianJsonLd(d, settings, awards)["@id"]);
  const { employee } = hospitalJsonLd(settings, doctors);
  expect(employee.map((e) => e["@id"])).toEqual(ids);
});

test("awards go to the doctor who won them, never the hospital", () => {
  const withAwards = doctors.filter(
    (d) => physicianJsonLd(d, settings, awards).award,
  );
  expect(withAwards.map((d) => d.slug)).toEqual(["dr-karan-bhatia"]);
  expect(hospitalJsonLd(settings, doctors)).not.toHaveProperty("award");
});
