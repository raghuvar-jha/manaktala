import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { isBookableDate, todayInIndia } from "@/lib/booking";
import {
  appointmentSchema,
  phoneSchema,
  testimonialSchema,
} from "@/lib/validators";

const valid = {
  name: "Test Patient",
  phone: "9876543210",
  department: "eye",
  preferredDate: "2026-12-09",
  consent: true,
  source: "book-page",
};

beforeEach(() => {
  // 00:30 on Tue 8 Dec in India, still 7 Dec in UTC
  vi.useFakeTimers({ now: new Date("2026-12-07T19:00:00Z") });
});
afterEach(() => {
  vi.useRealTimers();
});

test("todayInIndia uses Indian time", () => {
  expect(todayInIndia()).toBe("2026-12-08");
});

test.each([
  ["2026-12-07", false], // yesterday
  ["2026-12-08", true], // today
  ["2026-12-12", true], // Saturday
  ["2026-12-13", false], // Sunday
  ["2027-02-06", true], // day 60
  ["2027-02-08", false], // day 62
])("isBookableDate(%s) is %s", (date, expected) => {
  expect(isBookableDate(date)).toBe(expected);
});

test.each(["9876543210", "+91 98765 43210", "098765-43210", "919876543210"])(
  "phone %s is normalised",
  (phone) => {
    expect(phoneSchema.parse(phone)).toBe("9876543210");
  },
);

test.each(["12345", "5876543210", "98765432101", "abc", ""])(
  "phone %j is rejected",
  (phone) => {
    expect(phoneSchema.safeParse(phone).success).toBe(false);
  },
);

describe("appointmentSchema", () => {
  test("treats empty optional fields as missing", () => {
    const parsed = appointmentSchema.parse({
      ...valid,
      email: "",
      doctor: "",
      message: "",
      preferredSlot: "",
    });
    expect(parsed.email).toBeUndefined();
    expect(parsed.doctor).toBeUndefined();
    expect(parsed.message).toBeUndefined();
    expect(parsed.preferredSlot).toBeUndefined();
  });

  test("drops fields visitors may not set", () => {
    const parsed = appointmentSchema.parse({
      ...valid,
      status: "confirmed",
      notes: "x",
    });
    expect(parsed).not.toHaveProperty("status");
    expect(parsed).not.toHaveProperty("notes");
  });

  test.each([
    ["no consent", { consent: false }],
    ["a Sunday", { preferredDate: "2026-12-13" }],
    ["an impossible date", { preferredDate: "2026-12-32" }],
    ["a long message", { message: "x".repeat(501) }],
    ["an object as doctor", { doctor: { $ne: null } }],
  ])("rejects %s", (_, change) => {
    expect(appointmentSchema.safeParse({ ...valid, ...change }).success).toBe(
      false,
    );
  });
});

test("a testimonial can't be published without consent", () => {
  const testimonial = {
    name: "A",
    department: "eye",
    rating: 5,
    quote: "B",
    isPublished: true,
  };
  const check = (consentOnFile: boolean) =>
    testimonialSchema.safeParse({ ...testimonial, consentOnFile }).success;
  expect(check(false)).toBe(false);
  expect(check(true)).toBe(true);
});
