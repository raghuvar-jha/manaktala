import { expect, test } from "vitest";
import { formatHours, formatTime, telHref } from "@/lib/contact";

test.each([
  ["00:00", "12\u00a0AM"],
  ["09:00", "9\u00a0AM"],
  ["12:05", "12:05\u00a0PM"],
  ["17:30", "5:30\u00a0PM"],
])("formatTime(%s) is %s", (input, expected) => {
  expect(formatTime(input)).toBe(expected);
});

test("formatHours", () => {
  expect(formatHours({ days: "Sat", open: "10:00", close: "17:00" })).toBe(
    "Sat 10\u00a0AM–\u20605\u00a0PM",
  );
});

test("telHref strips spaces", () => {
  expect(telHref("+91 94560 40399")).toBe("tel:+919456040399");
});
