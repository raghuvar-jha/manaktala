import { HONEYPOT_FIELD } from "./validators";

// Shared by the public POST routes.

export const MAX_BODY_BYTES = 10_000;

export const json = (body: object, status = 200) =>
  Response.json(body, { status });

/** The parsed JSON body, or a ready error response. */
export async function readBody(
  request: Request,
): Promise<{ body: unknown } | { error: Response }> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    return { error: json({ error: "Request too large" }, 413) };
  }
  try {
    return { body: await request.json() };
  } catch {
    return { error: json({ error: "Invalid request" }, 400) };
  }
}

/** True if a bot filled in the hidden field. */
export function caughtInHoneypot(body: unknown) {
  const trap = (body as Record<string, unknown> | null)?.[HONEYPOT_FIELD];
  return trap !== undefined && trap !== "";
}

/** Logs an error's type only: messages can echo personal data. */
export const logFailure = (what: string, error: unknown) =>
  console.error(`${what}: ${error instanceof Error ? error.name : "unknown"}`);
