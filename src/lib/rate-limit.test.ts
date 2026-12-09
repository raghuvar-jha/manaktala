import { expect, test } from "vitest";
import { memoryHit } from "./rate-limit";

test("memoryHit allows the limit, then blocks until the window ends", () => {
  const limit = { limit: 5, windowSeconds: 600 };
  const now = 1_000_000;
  const hits = Array.from({ length: 6 }, () =>
    memoryHit("test-key", limit, now),
  );
  expect(hits).toEqual([true, true, true, true, true, false]);
  expect(memoryHit("other-key", limit, now)).toBe(true);
  expect(memoryHit("test-key", limit, now + 600_000)).toBe(true);
});
