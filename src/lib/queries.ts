import type { Model } from "mongoose";
import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";
import { seedData } from "@/data";
import { connectDb } from "@/lib/db";
import type { Department as DepartmentKey } from "@/lib/department";
import { canShowPhoto } from "@/lib/photos";
import type { BookingOptions } from "@/lib/prefill";
import {
  awardSchema,
  departmentSchema,
  doctorSchema,
  facilitySchema,
  faqSchema,
  photoSchema,
  serviceSchema,
  siteSettingsSchema,
  testimonialSchema,
  type Award,
  type Department,
  type Doctor,
  type Facility,
  type Faq,
  type Photo,
  type Service,
  type SiteSettings,
  type Testimonial,
} from "@/lib/validators";
import {
  AwardModel,
  DepartmentModel,
  DoctorModel,
  FacilityModel,
  FaqModel,
  PhotoModel,
  ServiceModel,
  SiteSettingsModel,
  TestimonialModel,
} from "@/models";

/*
 * Published content for the public site. Each collection is cached for an hour;
 * after an admin edit, revalidate its tag. Without MONGODB_URI the getters serve
 * src/data/*.json, so local development and CI need no database.
 */

const usesDb = () => Boolean(process.env.MONGODB_URI);

/**
 * Copy marked needsReview is served only in development, where pages label it
 * as a draft. Production builds (previews included) never see it.
 */
export const showDrafts = () => process.env.NODE_ENV === "development";

/**
 * Published documents in display order. Parsing with the schema drops _id and
 * other internals, so the result is plain, cacheable and fully typed.
 * `ref` is a reference field to return as a slug.
 */
async function find<T extends z.ZodType>(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- any content model
  model: Model<any>,
  schema: T,
  {
    where = {},
    ref,
    includeUnpublished = false,
  }: { where?: object; ref?: string; includeUnpublished?: boolean } = {},
): Promise<z.infer<T>[]> {
  await connectDb();
  const query = model
    .find(includeUnpublished ? where : { ...where, isPublished: true })
    .sort({ order: 1, createdAt: 1 });
  if (ref) query.populate(ref, "slug");
  const docs: Record<string, unknown>[] = await query.lean();
  return z.array(schema).parse(
    docs.map((doc) => {
      if (!ref) return doc;
      const target = doc[ref] as { slug: string } | null;
      return { ...doc, [ref]: target?.slug ?? null };
    }),
  );
}

const published = <T extends { isPublished: boolean }>(items: T[]) =>
  items.filter((item) => item.isPublished);

/* ---------------------------------- Getters -------------------------------- */

export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("hours");
  cacheTag("settings");
  if (!usesDb()) return seedData.settings;
  await connectDb();
  const doc = await SiteSettingsModel.findOne({ key: "site" }).lean();
  return doc ? siteSettingsSchema.parse(doc) : seedData.settings;
}

export async function getDepartments(): Promise<Department[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("departments");
  if (!usesDb()) return published(seedData.departments);
  return find(DepartmentModel, departmentSchema, { ref: "leadDoctor" });
}

async function getAllServices(): Promise<Service[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("services");
  const services = usesDb()
    ? await find(ServiceModel, serviceSchema)
    : published(seedData.services);
  // Medical copy stays off the live site until a doctor has reviewed it.
  // In development it shows, marked as a draft, so it can be checked.
  return showDrafts()
    ? services
    : services.map((service) =>
        service.needsReview
          ? {
              ...service,
              whoItsFor: undefined,
              whatToExpect: undefined,
              faqs: [],
            }
          : service,
      );
}

async function getAllDoctors(): Promise<Doctor[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("doctors");
  if (!usesDb()) return published(seedData.doctors);
  return find(DoctorModel, doctorSchema);
}

async function getAllFacilities(): Promise<Facility[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("facilities");
  if (!usesDb()) return published(seedData.facilities);
  return find(FacilityModel, facilitySchema);
}

async function getAllAwards(): Promise<Award[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("awards");
  if (!usesDb()) return published(seedData.awards);
  return find(AwardModel, awardSchema, { ref: "recipient" });
}

/** Only testimonials with the patient's consent on file. */
export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("testimonials");
  if (!usesDb()) {
    return published(seedData.testimonials).filter((t) => t.consentOnFile);
  }
  return find(TestimonialModel, testimonialSchema, {
    where: { consentOnFile: true },
  });
}

/** Only FAQs a doctor has reviewed, except in development (see showDrafts). */
async function getAllFaqs(): Promise<Faq[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("faqs");
  const reviewed = showDrafts() ? {} : { needsReview: false };
  if (!usesDb()) {
    return published(seedData.faqs).filter(
      (f) => showDrafts() || !f.needsReview,
    );
  }
  return find(FaqModel, faqSchema, { where: reviewed });
}

/** Never includes a patient photo without confirmed consent. */
async function getAllPhotos(): Promise<Photo[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("photos");
  const photos = usesDb()
    ? await find(PhotoModel, photoSchema, {
        where: {
          $or: [
            { peopleVisible: { $ne: "patient" } },
            { consentConfirmed: true },
          ],
        },
        includeUnpublished: true,
      })
    : seedData.photos;
  return photos.filter(canShowPhoto);
}

/* ------------------------- Filters over cached lists ----------------------- */

export async function getDepartment(
  key: DepartmentKey,
): Promise<Department | undefined> {
  return (await getDepartments()).find((item) => item.key === key);
}

export async function getServices(
  department?: DepartmentKey,
): Promise<Service[]> {
  const services = await getAllServices();
  return department
    ? services.filter((service) => service.department === department)
    : services;
}

export async function getService(
  department: DepartmentKey,
  slug: string,
): Promise<Service | undefined> {
  return (await getServices(department)).find((item) => item.slug === slug);
}

export async function getDoctors(
  department?: DepartmentKey,
): Promise<Doctor[]> {
  const doctors = await getAllDoctors();
  return department
    ? doctors.filter((doctor) => doctor.department === department)
    : doctors;
}

export async function getDoctor(slug: string): Promise<Doctor | undefined> {
  return (await getAllDoctors()).find((doctor) => doctor.slug === slug);
}

/** A department's facilities include the shared ones. */
export async function getFacilities(
  department?: DepartmentKey,
): Promise<Facility[]> {
  const facilities = await getAllFacilities();
  return department
    ? facilities.filter((item) =>
        [department, "both"].includes(item.department),
      )
    : facilities;
}

/** All awards, or one doctor's. */
export async function getAwards(doctorSlug?: string): Promise<Award[]> {
  const awards = await getAllAwards();
  return doctorSlug
    ? awards.filter((award) => award.recipient === doctorSlug)
    : awards;
}

export async function getFaqs(department?: Faq["department"]): Promise<Faq[]> {
  const faqs = await getAllFaqs();
  return department
    ? faqs.filter((faq) => faq.department === department)
    : faqs;
}

/**
 * Photos from CONTENT.md §13. `publicOnly: false` adds unpublished ones for the
 * admin area, but still no patient photo without consent.
 */
export async function getPhotos({
  category,
  publicOnly = true,
}: {
  category?: Photo["category"];
  publicOnly?: boolean;
} = {}): Promise<Photo[]> {
  return (await getAllPhotos()).filter(
    (photo) =>
      (!publicOnly || photo.isPublished) &&
      (!category || photo.category === category),
  );
}

/** Just what the booking form needs: names and slugs, nothing else. */
export async function getBookingOptions(): Promise<BookingOptions> {
  const [doctors, services] = await Promise.all([getDoctors(), getServices()]);
  return {
    doctors: doctors.map(({ slug, name, department }) => ({
      slug,
      name,
      department,
    })),
    services: services.map(({ slug, title, department }) => ({
      slug,
      title,
      department,
    })),
  };
}
