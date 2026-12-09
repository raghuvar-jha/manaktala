import { expect, test } from "vitest";
import { maskPhone } from "./booking";
import { parsePrefill, sourceFor, type BookingOptions } from "./prefill";

const options: BookingOptions = {
  doctors: [
    { slug: "dr-karan-bhatia", name: "Dr. Karan Bhatia", department: "eye" },
    {
      slug: "dr-neelam-manaktala",
      name: "Dr. Neelam Manaktala",
      department: "maternity",
    },
  ],
  services: [
    { slug: "cataract-surgery", title: "Cataract Surgery", department: "eye" },
    { slug: "prenatal-care", title: "Prenatal Care", department: "maternity" },
  ],
};

const parse = (query: string) =>
  parsePrefill(new URLSearchParams(query), options);

test.each([
  ["", {}],
  ["department=maternity", { department: "maternity" }],
  ["doctor=dr-karan-bhatia", { department: "eye", doctor: "dr-karan-bhatia" }],
  [
    "service=prenatal-care",
    { department: "maternity", service: "prenatal-care" },
  ],
  // The department wins; a doctor from the other one is dropped.
  ["department=maternity&doctor=dr-karan-bhatia", { department: "maternity" }],
  // Unknown values are ignored.
  ["department=dental&doctor=nobody&service=x", {}],
])("parsePrefill(%j)", (query, expected) => {
  const result = parse(query);
  expect(
    Object.fromEntries(Object.entries(result).filter(([, v]) => v)),
  ).toEqual(expected);
});

test("sourceFor", () => {
  expect(sourceFor({ doctor: "a", service: "b" }, "book-page")).toBe(
    "doctor-card",
  );
  expect(sourceFor({ service: "b" }, "book-page")).toBe("service-page");
  expect(sourceFor({ department: "eye" }, "book-page")).toBe("book-page");
});

test.each([
  ["9876543210", "98xxxxxx10"],
  ["+91 98765 43210", "98xxxxxx10"],
])("maskPhone(%s)", (phone, masked) => {
  expect(maskPhone(phone)).toBe(masked);
});
