import { expect, test } from "vitest";
import {
  buildAppointmentEmail,
  type EmailAppointment,
} from "./appointment-email";

const base: EmailAppointment = {
  id: "abc123",
  name: "Test Patient",
  phone: "9876543210",
  department: "eye",
  preferredDate: "2026-12-12",
  serviceTitle: "Cataract Surgery",
  message: "Blurry vision in my left eye",
};
const ADMIN = "https://example.test/admin/appointments/abc123";

test("an eye request includes the message, service and admin link", () => {
  const { subject, text } = buildAppointmentEmail(base, ADMIN);
  expect(subject).toMatch(
    /^New appointment request: Eye Care · Sat, 12 Dec,? 2026$/,
  );
  expect(text).toContain("Name: Test Patient");
  expect(text).toContain("Phone: +91 9876543210");
  expect(text).toContain("Doctor: Any available");
  expect(text).toContain("Service: Cataract Surgery");
  expect(text).toContain("Blurry vision in my left eye");
  expect(text).toContain(ADMIN);
  expect(text).not.toMatch(/confirmed/i);
});

test("a maternity request leaves out the message and service", () => {
  const { text } = buildAppointmentEmail(
    {
      ...base,
      department: "maternity",
      serviceTitle: "High-risk pregnancy",
      message: "Private details",
      doctorName: "Dr. Neelam Manaktala",
    },
    ADMIN,
  );
  expect(text).not.toContain("Private details");
  expect(text).not.toContain("High-risk pregnancy");
  expect(text).toContain("Doctor: Dr. Neelam Manaktala");
  expect(text).toContain("Read it in the admin");
  expect(text).toContain(ADMIN);
});

test("empty optional fields are left out", () => {
  const { text } = buildAppointmentEmail(
    { ...base, message: undefined, serviceTitle: undefined },
    ADMIN,
  );
  expect(text).not.toMatch(/Email:|Service:|Message|Preferred time:/);
});
