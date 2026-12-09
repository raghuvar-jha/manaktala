// Server code: imports the database model.
import type { z } from "zod";
import { connectDb } from "./db";
import { sendStaffEmail } from "./email";
import { SITE_URL } from "./site";
import type { feedbackSchema } from "./validators";
import { FeedbackModel } from "@/models";

type FeedbackData = z.output<typeof feedbackSchema>;

/**
 * Saves feedback. Consent is checked by the schema; the model has no consent
 * field, so Mongoose's strict mode leaves it out.
 */
export async function saveFeedback(data: FeedbackData) {
  await connectDb();
  const saved = await FeedbackModel.create(data);
  return saved._id.toString();
}

/**
 * Tells staff that feedback arrived. Only a link: the message can mention
 * health details, so it stays in the admin (CLAUDE.md rule 11).
 */
export function buildFeedbackEmail(id: string) {
  return {
    subject: "New feedback from the website",
    text: [
      "Someone left feedback through the website.",
      "",
      `Read it in the admin: ${SITE_URL}/admin/feedback/${id}`,
    ].join("\n"),
  };
}

export async function notifyFeedback(id: string) {
  const { subject, text } = buildFeedbackEmail(id);
  await sendStaffEmail(subject, text);
}
