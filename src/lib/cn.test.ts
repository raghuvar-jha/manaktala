import { expect, test } from "vitest";
import { cn } from "@/lib/cn";

test("drops falsy values and lets later classes win", () => {
  expect(cn("p-2", false, "p-4")).toBe("p-4");
});

test("keeps a type-scale token alongside a text colour", () => {
  expect(cn("text-h2", "text-navy-900")).toBe("text-h2 text-navy-900");
});

test.each([
  ["text-h2", "text-display"],
  ["rounded-card", "rounded-hero"],
  ["shadow-card", "shadow-float"],
])("%s is overridden by %s", (a, b) => {
  expect(cn(a, b)).toBe(b);
});
