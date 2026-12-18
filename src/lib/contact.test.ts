import { expect, test } from "vitest";
import { seedData } from "@/data";
import {
  addressLines,
  formatHours,
  formatTime,
  fullAddress,
  telHref,
} from "@/lib/contact";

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

test("the address reads the same everywhere", () => {
  const { address } = seedData.settings;
  expect(fullAddress(address)).toBe(
    "110 Arya Nagar, Sardhana Road, Kanker Khera, Meerut 250001",
  );
  expect(addressLines(address)).toEqual([
    "110 Arya Nagar, Sardhana Road",
    "Kanker Khera, Meerut",
  ]);
});

test("telHref strips spaces", () => {
  expect(telHref("+91 94560 40399")).toBe("tel:+919456040399");
});
