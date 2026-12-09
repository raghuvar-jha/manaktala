import { after } from "next/server";
import { z } from "zod";
import { caughtInHoneypot, json, logFailure, readBody } from "@/lib/api";
import { notifyFeedback, saveFeedback } from "@/lib/feedback";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { feedbackSchema } from "@/lib/validators";

/** Zod → honeypot → rate limit → save → email a link to staff. */
export async function POST(request: Request) {
  const read = await readBody(request);
  if ("error" in read) return read.error;
  const { body } = read;

  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      {
        error: "Please check the highlighted fields.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      400,
    );
  }

  if (caughtInHoneypot(body)) return json({ ok: true }, 201);

  const allowed = await rateLimit("feedback", clientIp(request.headers), {
    limit: 5,
    windowSeconds: 600,
  });
  if (!allowed) {
    return json({ error: "Too many messages. Please try again later." }, 429);
  }

  if (!process.env.MONGODB_URI) {
    console.error("Feedback not saved: MONGODB_URI is not set");
    return json({ error: "Feedback is unavailable right now." }, 503);
  }

  try {
    const id = await saveFeedback(parsed.data);
    after(() =>
      notifyFeedback(id).catch((error) =>
        logFailure("Feedback email failed", error),
      ),
    );
    return json({ ok: true }, 201);
  } catch (error) {
    logFailure("Feedback save failed", error);
    return json({ error: "Something went wrong on our side." }, 500);
  }
}
