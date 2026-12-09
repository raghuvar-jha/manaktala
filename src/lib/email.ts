// Server code: holds the Resend key.
import { Resend } from "resend";

/**
 * Emails the hospital inbox (APPOINTMENT_NOTIFY_EMAIL, comma-separated).
 * Plain text only. Failures are logged by type, never shown to visitors.
 */
export async function sendStaffEmail(subject: string, text: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.APPOINTMENT_NOTIFY_EMAIL;
  if (!apiKey || !to) {
    console.warn(
      "Staff email skipped: RESEND_API_KEY or APPOINTMENT_NOTIFY_EMAIL is not set",
    );
    return;
  }
  const { error } = await new Resend(apiKey).emails.send({
    from:
      process.env.APPOINTMENT_FROM_EMAIL ??
      "Manaktala Website <onboarding@resend.dev>",
    to: to.split(",").map((address) => address.trim()),
    subject,
    text,
  });
  // Log the error type only: the message could echo personal details.
  if (error) console.error(`Staff email failed: ${error.name}`);
}
