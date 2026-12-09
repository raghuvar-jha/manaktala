import { createHash } from "node:crypto";

/*
 * Fixed-window rate limit. Uses Upstash Redis over its REST API when
 * UPSTASH_REDIS_REST_URL and _TOKEN are set, so the count is shared by every
 * serverless instance. Otherwise it counts in memory, which is enough for
 * local development but per instance in production.
 */

type Limit = { limit: number; windowSeconds: number };

const memory = new Map<string, { count: number; resetAt: number }>();

export function memoryHit(
  key: string,
  { limit, windowSeconds }: Limit,
  now = Date.now(),
) {
  const entry = memory.get(key);
  if (!entry || entry.resetAt <= now) {
    // Drop expired windows so the map can't grow without bound.
    for (const [k, v] of memory) if (v.resetAt <= now) memory.delete(k);
    memory.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}

async function upstashHit(key: string, { limit, windowSeconds }: Limit) {
  const response = await fetch(
    `${process.env.UPSTASH_REDIS_REST_URL}/pipeline`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, windowSeconds, "NX"],
      ]),
      cache: "no-store",
    },
  );
  if (!response.ok) throw new Error(`Upstash ${response.status}`);
  const [{ result: count }] = (await response.json()) as { result: number }[];
  return count <= limit;
}

/** True if the request may go ahead. */
export async function rateLimit(name: string, id: string, limit: Limit) {
  // Hash the IP so Redis never stores it.
  const key = `rl:${name}:${createHash("sha256").update(id).digest("hex").slice(0, 32)}`;
  if (
    !process.env.UPSTASH_REDIS_REST_URL ||
    !process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    return memoryHit(key, limit);
  }
  try {
    return await upstashHit(key, limit);
  } catch {
    // If Redis is down, keep taking appointments; the honeypot still applies.
    console.error("Rate limiter unavailable, falling back to memory");
    return memoryHit(key, limit);
  }
}

/** The visitor's IP as Vercel reports it. */
export function clientIp(headers: Headers) {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}
