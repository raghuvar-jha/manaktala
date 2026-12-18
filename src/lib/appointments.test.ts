import { beforeEach, expect, test, vi } from "vitest";

const findDoctor = vi.fn();
const findService = vi.fn();
const create = vi.fn();
const sendStaffEmail = vi.fn();

const query = (find: typeof findDoctor) => ({
  findOne: (filter: unknown) => ({
    select: () => ({ lean: () => find(filter) }),
  }),
});

vi.mock("./db", () => ({ connectDb: vi.fn() }));
vi.mock("./email", () => ({ sendStaffEmail }));
vi.mock("@/models", () => ({
  DoctorModel: query(findDoctor),
  ServiceModel: query(findService),
  AppointmentModel: { create },
}));

const { notifyHospital, saveAppointment } = await import("./appointments");

const request = {
  name: "Test Patient",
  phone: "9876543210",
  department: "maternity" as const,
  preferredDate: "2026-12-09",
  message: "private note",
  consent: true as const,
  source: "book-page" as const,
};

beforeEach(() => {
  vi.resetAllMocks();
  create.mockResolvedValue({ _id: "appointment-1" });
});

test("saves 'Any available' as null, without looking anything up", async () => {
  expect((await saveAppointment(request)).ok).toBe(true);
  expect(findDoctor).not.toHaveBeenCalled();
  expect(create).toHaveBeenCalledWith(
    expect.objectContaining({ ...request, doctor: null, service: null }),
  );
});

test("stores references and only accepts the chosen department", async () => {
  findDoctor.mockResolvedValue({ _id: "doctor-1", name: "Dr. Test" });
  findService.mockResolvedValue({ _id: "service-1", title: "Delivery" });
  await saveAppointment({ ...request, doctor: "dr-test", service: "delivery" });
  expect(findDoctor).toHaveBeenCalledWith({
    slug: "dr-test",
    department: "maternity",
    isPublished: true,
  });
  expect(findService).toHaveBeenCalledWith({
    slug: "delivery",
    department: "maternity",
    isPublished: true,
  });
  expect(create).toHaveBeenCalledWith(
    expect.objectContaining({ doctor: "doctor-1", service: "service-1" }),
  );
});

test.each(["doctor", "service"] as const)(
  "refuses an unknown %s and saves nothing",
  async (field) => {
    findDoctor.mockResolvedValue(null);
    findService.mockResolvedValue(null);
    expect(await saveAppointment({ ...request, [field]: "nobody" })).toEqual({
      ok: false,
      field,
    });
    expect(create).not.toHaveBeenCalled();
  },
);

test("the maternity email links to the admin and leaves the message out", async () => {
  const result = await saveAppointment(request);
  if (!result.ok) throw new Error("expected a saved appointment");
  await notifyHospital(result.appointment);
  const [subject, text] = sendStaffEmail.mock.calls[0];
  expect(text).toContain("/admin/appointments/appointment-1");
  expect(subject + text).not.toContain("private note");
});
