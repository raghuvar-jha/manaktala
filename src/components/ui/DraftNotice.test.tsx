import { afterEach, expect, test, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { DevNote, Draft } from "./DraftNotice";

afterEach(() => vi.unstubAllEnvs());

const render = (env: string, draft: boolean) => {
  vi.stubEnv("NODE_ENV", env);
  return renderToStaticMarkup(<Draft draft={draft}>What to expect</Draft>);
};

test("a draft is labelled in development", () => {
  const html = render("development", true);
  expect(html).toContain("DRAFT, needs doctor review");
  expect(html).toContain("What to expect");
});

test("a draft is never rendered in production", () => {
  expect(render("production", true)).toBe("");
  expect(renderToStaticMarkup(<DevNote>TODO</DevNote>)).toBe("");
});

test("reviewed copy renders everywhere, unlabelled", () => {
  expect(render("production", false)).toBe("<div>What to expect</div>");
});
