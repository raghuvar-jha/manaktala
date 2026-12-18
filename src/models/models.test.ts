import { Types } from "mongoose";
import { expect, test } from "vitest";
import { seedData } from "@/data";
import * as models from "@/models";

// validateSync() needs no database connection.
const id = new Types.ObjectId();

test.each([
  [
    "departments",
    seedData.departments.map(
      (d) => new models.DepartmentModel({ ...d, leadDoctor: id }),
    ),
  ],
  ["services", seedData.services.map((d) => new models.ServiceModel(d))],
  ["doctors", seedData.doctors.map((d) => new models.DoctorModel(d))],
  [
    "facilities",
    seedData.facilities.map(
      (d) => new models.FacilityModel({ ...d, photo: id }),
    ),
  ],
  [
    "equipment",
    seedData.equipment.map(
      (d) => new models.EquipmentModel({ ...d, photo: id }),
    ),
  ],
  [
    "awards",
    seedData.awards.map((d) => new models.AwardModel({ ...d, recipient: id })),
  ],
  ["photos", seedData.photos.map((d) => new models.PhotoModel(d))],
  ["settings", [new models.SiteSettingsModel(seedData.settings)]],
])("seed %s pass Mongoose validation", (_, docs) => {
  expect(docs.length).toBeGreaterThan(0);
  for (const doc of docs) expect(doc.validateSync()).toBeUndefined();
});

test("saving a patient photo without consent unpublishes it", async () => {
  const patient = seedData.photos.find((p) => p.peopleVisible === "patient");
  const photo = new models.PhotoModel({ ...patient, isPublished: true });
  await photo.validate();
  expect(photo.isPublished).toBe(false);

  photo.set({ consentConfirmed: true, isPublished: true });
  await photo.validate();
  expect(photo.isPublished).toBe(true);
});

test("an appointment needs consent and starts as new", () => {
  const appointment = {
    name: "Test Patient",
    phone: "9876543210",
    department: "eye",
    preferredDate: "2026-12-09",
    source: "book-page",
  };
  const refused = new models.AppointmentModel({
    ...appointment,
    consent: false,
  });
  expect(refused.validateSync()?.errors).toHaveProperty("consent");

  const agreed = new models.AppointmentModel({ ...appointment, consent: true });
  expect(agreed.validateSync()).toBeUndefined();
  expect(agreed.status).toBe("new");
});
