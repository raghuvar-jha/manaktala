import { SITE_NAME, SITE_URL } from "./site";
import type { Award, Doctor, Service, SiteSettings } from "./validators";

// Structured data for search engines (docs/SPEC.md §7). Facts only: no ratings,
// and Dr. Karan's personal figures never appear on the hospital.

const HOSPITAL_ID = `${SITE_URL}/#hospital`;

const specialties: Record<Doctor["department"], string[]> = {
  eye: ["Ophthalmology"],
  maternity: ["Obstetrics", "Gynecology"],
};

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FULL_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/** "Mon–Fri" → Monday to Friday, "Sat" → Saturday */
export function expandDays(days: string) {
  const [first, last = first] = days.split(/[–-]/).map((day) => day.trim());
  const start = WEEK.indexOf(first);
  const end = WEEK.indexOf(last);
  if (start < 0 || end < start) {
    throw new Error(`Can't read the OPD days "${days}"`);
  }
  return FULL_NAMES.slice(start, end + 1);
}

const postalAddress = (address: SiteSettings["address"]) => ({
  "@type": "PostalAddress",
  streetAddress: address.street,
  addressLocality: address.city,
  addressRegion: address.state,
  postalCode: address.pincode,
  addressCountry: "IN",
});

const physicianId = (slug: string) => `${SITE_URL}/doctors/${slug}#physician`;

export function hospitalJsonLd(settings: SiteSettings, doctors: Doctor[]) {
  return {
    "@type": ["Hospital", "MedicalClinic"],
    "@id": HOSPITAL_ID,
    name: SITE_NAME,
    // The NABH certificate number is unknown, so there's no hasCredential yet.
    description: `${settings.accreditation}. Family-run eye and maternity centre in Arya Nagar, Meerut.`,
    image: `${SITE_URL}/images/hospital/building-exterior.jpg`,
    url: SITE_URL,
    telephone: settings.phone,
    email: settings.email ?? undefined,
    foundingDate: "2000",
    address: postalAddress(settings.address),
    hasMap: settings.mapUrl ?? undefined,
    medicalSpecialty: [...specialties.eye, ...specialties.maternity],
    openingHoursSpecification: settings.opdHours.map(
      ({ days, open, close }) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: expandDays(days),
        opens: open,
        closes: close,
      }),
    ),
    employee: doctors.map(({ slug }) => ({ "@id": physicianId(slug) })),
  };
}

export function physicianJsonLd(
  doctor: Doctor,
  settings: SiteSettings,
  awards: Award[],
) {
  const won = awards.filter(({ recipient }) => recipient === doctor.slug);
  return {
    "@type": "Physician",
    "@id": physicianId(doctor.slug),
    name: doctor.name,
    url: `${SITE_URL}/doctors/${doctor.slug}`,
    description: doctor.shortBio,
    image: doctor.photoUrl && new URL(doctor.photoUrl, SITE_URL).href,
    sameAs: doctor.externalUrl,
    medicalSpecialty: specialties[doctor.department],
    telephone: settings.phone,
    address: postalAddress(settings.address),
    hospitalAffiliation: { "@id": HOSPITAL_ID },
    award: won.length ? won.map(({ title }) => title) : undefined,
  };
}

export type Crumb = { label: string; href: string };

/** Paths are site-relative, e.g. "/eye-care". */
export const breadcrumbJsonLd = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map(({ label, href }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: label,
    item: new URL(href, SITE_URL).href,
  })),
});

export const medicalProcedureJsonLd = (service: Service, path: string) => ({
  "@type": "MedicalProcedure",
  "@id": `${SITE_URL}${path}#procedure`,
  name: service.title,
  description: service.shortDescription,
  url: `${SITE_URL}${path}`,
});

/** Only for reviewed FAQs: drafts must never reach search engines. */
export const faqPageJsonLd = (
  faqs: { question: string; answer: string }[],
) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});
