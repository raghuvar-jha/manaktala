import { z } from "zod";
import {
  awardSchema,
  departmentSchema,
  doctorSchema,
  equipmentSchema,
  facilitySchema,
  faqSchema,
  photoSchema,
  serviceSchema,
  siteSettingsSchema,
  testimonialSchema,
} from "@/lib/validators";
import awards from "./awards.json";
import departments from "./departments.json";
import doctors from "./doctors.json";
import equipment from "./equipment.json";
import facilities from "./facilities.json";
import faqs from "./faqs.json";
import photos from "./photos.json";
import services from "./services.json";
import settings from "./settings.json";
import testimonials from "./testimonials.json";

/** Validates a JSON file. Position in the file sets the display order. */
function list<T extends z.ZodObject>(schema: T, items: object[]) {
  // strict() turns a misspelt field into an error instead of dropping it.
  const ordered = items.map((item, index) => ({ order: index + 1, ...item }));
  return z.array(schema.strict()).parse(ordered) as z.infer<T>[];
}

/** Seed content. Every fact comes from docs/CONTENT.md. */
export const seedData = {
  departments: list(departmentSchema, departments),
  services: list(serviceSchema, services),
  doctors: list(doctorSchema, doctors),
  facilities: list(facilitySchema, facilities),
  equipment: list(equipmentSchema, equipment),
  awards: list(awardSchema, awards),
  testimonials: list(testimonialSchema, testimonials),
  faqs: list(faqSchema, faqs),
  photos: list(photoSchema, photos),
  settings: siteSettingsSchema.strict().parse(settings),
};
