import { expect, test, vi } from "vitest";

vi.mock("@/models", () => ({ FeedbackModel: {} }));
const { buildFeedbackEmail } = await import("./feedback");

test("the feedback email is only a link to the admin", () => {
  const { subject, text } = buildFeedbackEmail("abc123");
  expect(subject).toBe("New feedback from the website");
  expect(text).toMatch(/\/admin\/feedback\/abc123$/);
});
