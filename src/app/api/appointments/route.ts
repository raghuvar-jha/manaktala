import { after } from "next/server";
import { z } from "zod";
import { notifyHospital, saveAppointment } from "@/lib/appointments";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { caughtInHoneypot, json, logFailure, readBody } from "@/lib/api";
import { appointmentSchema } from "@/lib/validators";

/** Zod → honeypot → rate limit → save → email (docs/SPEC.md §5). */
export async function POST(request: Request) {
  const read = await readBody(request);
  if ("error" in read) return read.error;
  const { body } = read;

  const parsed = appointmentSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      {
        error: "Please check the highlighted fields.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      400,
    );
  }

  // A bot filled in the hidden field: look successful, save nothing.
  if (caughtInHoneypot(body)) return json({ ok: true }, 201);

  const allowed = await rateLimit("appointments", clientIp(request.headers), {
    limit: 5,
    windowSeconds: 600,
  });
  if (!allowed) {
    return json(
      {
        error:
          "Too many requests. Please call us or try again in a few minutes.",
      },
      429,
    );
  }

  if (!process.env.MONGODB_URI) {
    console.error("Appointment not saved: MONGODB_URI is not set");
    return json({ error: "Online booking is unavailable right now." }, 503);
  }

  try {
    const result = await saveAppointment(parsed.data);
    if (!result.ok) {
      const message =
        result.field === "doctor"
          ? "Choose a doctor from the list"
          : "Choose a service from the list";
      return json(
        {
          error: "Please check the highlighted fields.",
          fieldErrors: { [result.field]: [message] },
        },
        400,
      );
    }
    // Send after the response, so the patient isn't kept waiting.
    after(() =>
      notifyHospital(result.appointment).catch(() =>
        console.error("Appointment email failed"),
      ),
    );
    return json({ ok: true }, 201);
  } catch (error) {
    // Never return or log the database error itself: it can include the data.
    logFailure("Appointment save failed", error);
    return json({ error: "Something went wrong on our side." }, 500);
  }
}
