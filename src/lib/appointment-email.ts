import type { Department } from "./department";

export type EmailAppointment = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  department: Department;
  doctorName?: string;
  serviceTitle?: string;
  preferredDate: string;
  preferredSlot?: "morning" | "afternoon";
  message?: string;
};

const departmentNames: Record<Department, string> = {
  eye: "Eye Care",
  maternity: "Maternity",
};

/** "2026-12-12" → "Sat, 12 Dec 2026" */
export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

/**
 * The notification for the hospital inbox. Plain text, so nothing a visitor
 * types can inject HTML. Maternity requests are sensitive health data: their
 * service and message stay out of the email, and staff read them in the admin.
 */
export function buildAppointmentEmail(
  appointment: EmailAppointment,
  adminUrl: string,
) {
  const maternity = appointment.department === "maternity";
  const rows: [string, string | undefined][] = [
    ["Name", appointment.name],
    ["Phone", `+91 ${appointment.phone}`],
    ["Email", appointment.email],
    ["Department", departmentNames[appointment.department]],
    ["Doctor", appointment.doctorName ?? "Any available"],
    ["Service", maternity ? undefined : appointment.serviceTitle],
    ["Preferred date", formatDate(appointment.preferredDate)],
    ["Preferred time", appointment.preferredSlot],
  ];
  const lines = rows
    .filter((row): row is [string, string] => Boolean(row[1]))
    .map(([label, value]) => `${label}: ${value}`);

  if (appointment.message) {
    lines.push(
      "",
      maternity
        ? "The patient left a message. Read it in the admin (link below)."
        : `Message:\n${appointment.message}`,
    );
  }

  return {
    subject: `New appointment request: ${departmentNames[appointment.department]} · ${formatDate(appointment.preferredDate)}`,
    text: [
      "A new appointment request came in through the website.",
      "Call the patient to confirm a time.",
      "",
      ...lines,
      "",
      `Open in admin: ${adminUrl}`,
    ].join("\n"),
  };
}
