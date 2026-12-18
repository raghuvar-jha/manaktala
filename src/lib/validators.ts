import { z } from "zod";
import {
  BOOKING_WINDOW_DAYS,
  isBookableDate,
  isSunday,
  normalizePhone,
  PHONE_ERROR,
  PHONE_REGEX,
  SUNDAY_ERROR,
} from "./booking";
import { canShowPhoto } from "./photos";

// No server-only imports here: forms use these schemas in the browser too.

/* ---------------------------------- Shared --------------------------------- */

export const departmentKeys = ["eye", "maternity"] as const;

/** lucide-react component names (docs/DESIGN.md §5) */
export const iconNames = [
  "Baby",
  "BedDouble",
  "CircleDot",
  "Droplet",
  "Droplets",
  "Eye",
  "Flower2",
  "Gauge",
  "Glasses",
  "HandHeart",
  "HeartPulse",
  "Microscope",
  "ScanEye",
  "Sparkles",
] as const;

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const department = z.enum(departmentKeys);
const icon = z.enum(iconNames);
/** Path under public/, e.g. "/images/hospital/opd-1.jpg" */
const photoFile = z.string().regex(/^\/images\/hospital\/[a-z0-9-]+\.jpg$/);

/** Forms send "" for an empty optional field. */
const optional = <T extends z.ZodType>(schema: T) =>
  z
    .literal("")
    .transform(() => undefined)
    .or(schema.optional());

const contentFields = {
  isPublished: z.boolean().default(true),
  order: z.number().int().default(0),
};

/* ---------------------------------- Content -------------------------------- */
// The shape of src/data/*.json and of everything lib/queries.ts returns.
// References to other documents are slugs.

export const departmentSchema = z.object({
  key: department,
  name: text,
  slug,
  shortName: text,
  intro: text,
  accent: z.enum(["blue", "rose"]),
  icon,
  heroText: text.optional(),
  leadDoctor: slug.nullable(),
  ...contentFields,
});

export const serviceSchema = z.object({
  department,
  slug,
  title: text,
  icon,
  shortDescription: text,
  details: z.array(text),
  whoItsFor: text.optional(),
  whatToExpect: text.optional(),
  faqs: z.array(z.object({ q: text, a: text })).default([]),
  needsReview: z.boolean().default(false),
  seo: z
    .object({ title: text.optional(), description: text.optional() })
    .optional(),
  featured: z.boolean().default(false),
  ...contentFields,
});

export const doctorSchema = z.object({
  slug,
  name: text,
  department,
  role: text,
  shortBio: text.optional(),
  qualifications: z.array(text).default([]),
  experienceYears: z.number().int().positive().optional(),
  specialities: z.array(text).default([]),
  /** Personal figures. Never show these as hospital totals. */
  stats: z.array(z.object({ label: text, value: text })).default([]),
  photoUrl: text.optional(),
  externalUrl: z.url().optional(),
  opdNote: text.optional(),
  /** Id for the old site's /team/#… links */
  anchorId: text,
  ...contentFields,
});

export const facilityCategories = [
  "patient-area",
  "ward",
  "emergency",
  "service",
  "surgical",
] as const;

export const facilitySchema = z.object({
  title: text,
  slug,
  description: text,
  icon,
  category: z.enum(facilityCategories),
  department: z.enum([...departmentKeys, "both"]),
  /** The Photo's file */
  photo: photoFile.nullable().default(null),
  ...contentFields,
});

export const equipmentSchema = z.object({
  name: text,
  slug,
  /** What it's for, in words a patient understands */
  purpose: text,
  /** The Photo's file */
  photo: photoFile.nullable().default(null),
  /** Slugs of the eye services it supports */
  services: z.array(slug).default([]),
  featured: z.boolean().default(false),
  ...contentFields,
});

export const awardSchema = z.object({
  slug,
  title: text,
  organisation: text.optional(),
  year: z.number().int().optional(),
  description: text.optional(),
  recipient: slug,
  imageUrl: text.optional(),
  ...contentFields,
});

export const testimonialSchema = z
  .object({
    name: text,
    department,
    treatment: text.optional(),
    rating: z.number().int().min(1).max(5),
    quote: text,
    consentOnFile: z.boolean(),
    isPublished: z.boolean().default(false),
    order: contentFields.order,
  })
  .refine((t) => t.consentOnFile || !t.isPublished, {
    path: ["isPublished"],
    message: "Needs the patient's consent on file before publishing",
  });

export const faqSchema = z.object({
  question: text,
  answer: text,
  department: z.enum([...departmentKeys, "general"]),
  needsReview: z.boolean().default(true),
  ...contentFields,
});

export const photoCategories = [
  "hospital",
  "opd",
  "diagnostics",
  "ot",
  "wards",
  "services",
  "team",
] as const;

export const peopleVisibleOptions = [
  "none",
  "doctor",
  "staff",
  "patient",
] as const;

export const photoSchema = z
  .object({
    file: photoFile,
    alt: text,
    caption: text,
    category: z.enum(photoCategories),
    peopleVisible: z.enum(peopleVisibleOptions),
    /** The hospital holds written consent from everyone in the photo. */
    consentConfirmed: z.boolean(),
    /** CSS object-position */
    focalPoint: text.optional(),
    ...contentFields,
  })
  .refine((photo) => canShowPhoto(photo) || !photo.isPublished, {
    path: ["isPublished"],
    message: "A patient photo needs confirmed consent before publishing",
  });

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:mm");

export const siteSettingsSchema = z.object({
  name: text,
  accreditation: text,
  phone: text,
  // Null until the hospital confirms them; the UI hides what's missing.
  whatsapp: text.nullable().default(null),
  email: z.email().nullable().default(null),
  address: z.object({ street: text, city: text, state: text, pincode: text }),
  addressLandmark: text.nullable().default(null),
  mapUrl: z.url().nullable().default(null),
  /** Days not listed are closed. */
  opdHours: z.array(z.object({ days: text, open: time, close: time })),
  socials: z.array(z.object({ name: text, url: z.url() })).default([]),
  stats: z.array(
    z.object({
      /** A number counts up; text such as "NABH" shows as it is. */
      value: z.number().or(text),
      suffix: text.optional(),
      label: text,
      /** Where the count-up animation starts */
      from: z.number().optional(),
    }),
  ),
});

export type Department = z.infer<typeof departmentSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Doctor = z.infer<typeof doctorSchema>;
export type Facility = z.infer<typeof facilitySchema>;
export type Equipment = z.infer<typeof equipmentSchema>;
export type Award = z.infer<typeof awardSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type Photo = z.infer<typeof photoSchema>;
export type SiteSettings = z.infer<typeof siteSettingsSchema>;

/* ----------------------------------- Forms --------------------------------- */

export const phoneSchema = z
  .string()
  .transform(normalizePhone)
  .pipe(z.string().regex(PHONE_REGEX, PHONE_ERROR));

export const appointmentStatuses = [
  "new",
  "contacted",
  "confirmed",
  "completed",
  "cancelled",
  "no-show",
] as const;

export const appointmentSources = [
  "booking-bar",
  "doctor-card",
  "service-page",
  "book-page",
  "contact",
] as const;

export const appointmentSlots = ["morning", "afternoon"] as const;

/**
 * Hidden form field that people never see. Bots fill it in, and the API then
 * pretends to accept the request without saving it.
 */
export const HONEYPOT_FIELD = "website";

const name = z.string().trim().min(2, "Enter your name").max(80);

const consent = z.literal(true, {
  error: "Please agree so we can contact you",
});

/** What visitors may send. Status and notes are set by staff only. */
export const appointmentSchema = z.object({
  name,
  phone: phoneSchema,
  email: optional(z.email("Enter a valid email")),
  department: z.enum(departmentKeys, { error: "Choose Eye Care or Maternity" }),
  /** Doctor slug. Missing means "Any available". */
  doctor: optional(slug),
  /** Service slug */
  service: optional(slug),
  preferredDate: z.iso
    .date("Choose a date")
    .refine((date) => !isSunday(date), { message: SUNDAY_ERROR, abort: true })
    .refine((date) => isBookableDate(date), {
      message: `Choose a date from today up to ${BOOKING_WINDOW_DAYS} days ahead`,
    }),
  preferredSlot: optional(z.enum(appointmentSlots)),
  message: optional(z.string().trim().max(500, "Keep it under 500 characters")),
  consent,
  source: z.enum(appointmentSources),
  utm: z
    .object({
      source: z.string().max(100).optional(),
      medium: z.string().max(100).optional(),
      campaign: z.string().max(100).optional(),
    })
    .optional(),
});

export const feedbackStatuses = ["new", "read", "archived"] as const;

export const feedbackSchema = z.object({
  name,
  phone: optional(phoneSchema),
  email: optional(z.email("Enter a valid email")),
  department: optional(department),
  rating: z.number().int().min(1).max(5).optional(),
  message: z.string().trim().min(1, "Write a short message").max(1000),
  consent,
});

export const adminRoles = ["admin", "staff"] as const;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1).max(72), // bcrypt ignores anything past 72 bytes
});

export type AppointmentInput = z.input<typeof appointmentSchema>;
export type FeedbackInput = z.input<typeof feedbackSchema>;
