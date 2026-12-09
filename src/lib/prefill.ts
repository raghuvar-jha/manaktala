import type { Department } from "./department";
import type { appointmentSources } from "./validators";

export type BookingDoctor = {
  slug: string;
  name: string;
  department: Department;
};
export type BookingService = {
  slug: string;
  title: string;
  department: Department;
};
export type BookingOptions = {
  doctors: BookingDoctor[];
  services: BookingService[];
};

export type Prefill = {
  department?: Department;
  doctor?: string;
  service?: string;
};

type Source = (typeof appointmentSources)[number];

/**
 * Reads ?department=, ?doctor= and ?service= from a Book link. Unknown values
 * are dropped. A doctor or service also sets the department, and one that
 * doesn't belong to the chosen department is dropped.
 */
export function parsePrefill(
  params: Pick<URLSearchParams, "get">,
  { doctors, services }: BookingOptions,
): Prefill {
  const doctor = doctors.find((item) => item.slug === params.get("doctor"));
  const service = services.find((item) => item.slug === params.get("service"));
  const asked = params.get("department");
  const department =
    asked === "eye" || asked === "maternity"
      ? asked
      : (doctor?.department ?? service?.department);

  return {
    department,
    doctor: doctor?.department === department ? doctor?.slug : undefined,
    service: service?.department === department ? service?.slug : undefined,
  };
}

/** Where a request came from, for the admin's reports. */
export function sourceFor(prefill: Prefill, fallback: Source): Source {
  if (prefill.doctor) return "doctor-card";
  if (prefill.service) return "service-page";
  return fallback;
}
