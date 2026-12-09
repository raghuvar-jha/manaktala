import { afterEach, beforeEach, expect, test, vi } from "vitest";

const saveAppointment = vi.fn();
const notifyHospital = vi.fn();
const rateLimit = vi.fn();
const after = vi.fn();

vi.mock("@/lib/appointments", () => ({ saveAppointment, notifyHospital }));
vi.mock("@/lib/rate-limit", () => ({ rateLimit, clientIp: () => "1.2.3.4" }));
vi.mock("next/server", () => ({ after }));

const { POST } = await import("./route");

const valid = {
  name: "Test Patient",
  phone: "98765 43210",
  department: "maternity",
  preferredDate: "2026-12-09",
  consent: true,
  source: "book-page",
  message: "x",
  website: "",
};

const post = (body: unknown) =>
  POST(
    new Request("http://localhost/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

beforeEach(() => {
  vi.useFakeTimers({ now: new Date("2026-12-08T06:00:00Z"), toFake: ["Date"] });
  vi.stubEnv("MONGODB_URI", "mongodb://test");
  vi.spyOn(console, "error").mockImplementation(() => {});
  rateLimit.mockResolvedValue(true);
  saveAppointment.mockResolvedValue({ ok: true, appointment: { id: "1" } });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

test("saves a valid request and emails after responding", async () => {
  const response = await post(valid);
  expect(response.status).toBe(201);
  expect(saveAppointment).toHaveBeenCalledWith(
    expect.objectContaining({ phone: "9876543210", department: "maternity" }),
  );
  expect(saveAppointment.mock.calls[0][0]).not.toHaveProperty("website");
  expect(after).toHaveBeenCalledOnce();
});

test("rejects invalid input with field errors", async () => {
  const response = await post({
    ...valid,
    phone: "123",
    preferredDate: "2026-12-13",
  });
  expect(response.status).toBe(400);
  const body = await response.json();
  expect(body.fieldErrors.phone).toBeDefined();
  expect(body.fieldErrors.preferredDate[0]).toMatch(/Sundays/);
  expect(saveAppointment).not.toHaveBeenCalled();
});

test("rejects a body that isn't JSON", async () => {
  expect((await post("not json")).status).toBe(400);
});

test("pretends to accept a filled honeypot but saves nothing", async () => {
  const response = await post({ ...valid, website: "spam.example" });
  expect(response.status).toBe(201);
  expect(saveAppointment).not.toHaveBeenCalled();
});

test("returns 429 when rate limited", async () => {
  rateLimit.mockResolvedValue(false);
  expect((await post(valid)).status).toBe(429);
  expect(saveAppointment).not.toHaveBeenCalled();
});

test("reports an unknown doctor as a field error", async () => {
  saveAppointment.mockResolvedValue({ ok: false, field: "doctor" });
  const response = await post({ ...valid, doctor: "dr-nobody" });
  expect(response.status).toBe(400);
  expect((await response.json()).fieldErrors.doctor).toBeDefined();
});

test("hides database errors", async () => {
  saveAppointment.mockRejectedValue(
    new Error("E11000 duplicate key { phone: 9876543210 }"),
  );
  const response = await post(valid);
  expect(response.status).toBe(500);
  expect(JSON.stringify(await response.json())).not.toContain("9876543210");
  expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain(
    "9876543210",
  );
});
