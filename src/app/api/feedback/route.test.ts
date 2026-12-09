import { afterEach, beforeEach, expect, test, vi } from "vitest";

const saveFeedback = vi.fn();
const notifyFeedback = vi.fn();
const rateLimit = vi.fn();
const after = vi.fn();

vi.mock("@/lib/feedback", () => ({ saveFeedback, notifyFeedback }));
vi.mock("@/lib/rate-limit", () => ({ rateLimit, clientIp: () => "1.2.3.4" }));
vi.mock("next/server", () => ({ after }));

const { POST } = await import("./route");

const valid = {
  name: "Test Patient",
  department: "maternity",
  rating: 5,
  message: "Thank you",
  consent: true,
  website: "",
};

const post = (body: unknown) =>
  POST(
    new Request("http://localhost/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );

beforeEach(() => {
  vi.stubEnv("MONGODB_URI", "mongodb://test");
  vi.spyOn(console, "error").mockImplementation(() => {});
  rateLimit.mockResolvedValue(true);
  saveFeedback.mockResolvedValue("abc");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

test("saves valid feedback and notifies after responding", async () => {
  expect((await post(valid)).status).toBe(201);
  expect(saveFeedback).toHaveBeenCalledWith(
    expect.objectContaining({ message: "Thank you", rating: 5 }),
  );
  expect(after).toHaveBeenCalledOnce();
});

test.each([
  ["no consent", { consent: false }],
  ["an empty message", { message: " " }],
  ["a rating of 6", { rating: 6 }],
  ["a bad phone", { phone: "123" }],
])("rejects %s", async (_, change) => {
  expect((await post({ ...valid, ...change })).status).toBe(400);
  expect(saveFeedback).not.toHaveBeenCalled();
});

test("honeypot: pretends to accept, saves nothing", async () => {
  expect((await post({ ...valid, website: "x" })).status).toBe(201);
  expect(saveFeedback).not.toHaveBeenCalled();
});

test("rate limited", async () => {
  rateLimit.mockResolvedValue(false);
  expect((await post(valid)).status).toBe(429);
});

test("hides database errors", async () => {
  saveFeedback.mockRejectedValue(new Error("secret Thank you"));
  const response = await post(valid);
  expect(response.status).toBe(500);
  expect(JSON.stringify(await response.json())).not.toContain("secret");
});
