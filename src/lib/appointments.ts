// Server code: imports the database models and the Resend key.
import {
  buildAppointmentEmail,
  type EmailAppointment,
} from "./appointment-email";
import { connectDb } from "./db";
import { sendStaffEmail } from "./email";
import { SITE_URL } from "./site";
import type { appointmentSchema } from "./validators";
import type { z } from "zod";
import { AppointmentModel, DoctorModel, ServiceModel } from "@/models";

type AppointmentData = z.output<typeof appointmentSchema>;

export type SaveResult =
  | { ok: true; appointment: EmailAppointment }
  | { ok: false; field: "doctor" | "service" };

/**
 * Saves a validated request. Doctor and service arrive as slugs and are stored
 * as references; one that isn't published in the chosen department is refused.
 */
export async function saveAppointment(
  data: AppointmentData,
): Promise<SaveResult> {
  await connectDb();
  const { department } = data;
  const [doctor, service] = await Promise.all([
    data.doctor
      ? DoctorModel.findOne({
          slug: data.doctor,
          department,
          isPublished: true,
        })
          .select("name")
          .lean()
      : null,
    data.service
      ? ServiceModel.findOne({
          slug: data.service,
          department,
          isPublished: true,
        })
          .select("title")
          .lean()
      : null,
  ]);
  if (data.doctor && !doctor) return { ok: false, field: "doctor" };
  if (data.service && !service) return { ok: false, field: "service" };

  const saved = await AppointmentModel.create({
    ...data,
    doctor: doctor?._id ?? null,
    service: service?._id ?? null,
  });

  return {
    ok: true,
    appointment: {
      id: saved._id.toString(),
      name: data.name,
      phone: data.phone,
      email: data.email,
      department,
      doctorName: doctor?.name,
      serviceTitle: service?.title,
      preferredDate: data.preferredDate,
      preferredSlot: data.preferredSlot,
      message: data.message,
    },
  };
}

/** Emails the hospital inbox. Failures are logged, never shown to the patient. */
export async function notifyHospital(appointment: EmailAppointment) {
  const { subject, text } = buildAppointmentEmail(
    appointment,
    `${SITE_URL}/admin/appointments/${appointment.id}`,
  );
  await sendStaffEmail(subject, text);
}
