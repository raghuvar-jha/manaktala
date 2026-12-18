import { readdirSync } from "node:fs";
import { describe, expect, test, vi } from "vitest";
import { seedData } from "@/data";
import { canShowPhoto, pickPhotos } from "@/lib/photos";
import { getPhotos } from "@/lib/queries";
import { photoSchema } from "@/lib/validators";

vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));

const name = (file: string) => file.split("/").at(-1);
const PATIENT_PHOTOS = [
  "auto-refractometer-keratometer.jpg",
  "entrance.jpg",
  "opd-examination.jpg",
  "opd-waiting-area-1.jpg",
  "slit-lamp-imaging.jpg",
];

describe("photo library", () => {
  test("public/ has every photo except patients without consent", () => {
    const allowed = seedData.photos.filter(canShowPhoto);
    expect(readdirSync("public/images/hospital").sort()).toEqual(
      [
        ...allowed.map((p) => name(p.file)),
        // Manufacturer images: not in the library
        "indirect-ophthalmoscope-retinoscope.jpg",
        "rebound-tonometer.jpg",
      ].sort(),
    );
  });

  test("marks the patient photos listed in CONTENT.md §13", () => {
    const patients = seedData.photos.filter(
      (p) => p.peopleVisible === "patient",
    );
    expect(patients.map((p) => name(p.file)).sort()).toEqual(PATIENT_PHOTOS);
  });

  test("the schema refuses to publish a patient photo without consent", () => {
    const photo = {
      ...seedData.photos[0],
      peopleVisible: "patient",
      consentConfirmed: false,
      isPublished: true,
    };
    expect(photoSchema.safeParse(photo).success).toBe(false);
    expect(
      photoSchema.safeParse({ ...photo, consentConfirmed: true }).success,
    ).toBe(true);
  });

  test.each([true, false])(
    "getPhotos({ publicOnly: %s }) has no patient without consent",
    async (publicOnly) => {
      const photos = await getPhotos({ publicOnly });
      expect(photos.length).toBeGreaterThan(0);
      expect(
        photos.filter(
          (p) => p.peopleVisible === "patient" && !p.consentConfirmed,
        ),
      ).toEqual([]);
    },
  );

  test("a section drops the card of a photo it can't show", async () => {
    const items = [
      { file: "opd-1.jpg", title: "OPD" },
      { file: "slit-lamp-imaging.jpg", title: "Slit lamp" },
    ];
    expect(
      pickPhotos(await getPhotos(), items).map(({ title }) => title),
    ).toEqual(["OPD"]);
  });
});
