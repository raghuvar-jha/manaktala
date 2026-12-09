import { expect, test } from "vitest";
import { toBlocks } from "./blocks";

test("splits paragraphs and lists", () => {
  expect(
    toBlocks("First line\ncontinues.\n\n- one\n- two\n\n<b>Not HTML</b>"),
  ).toEqual([
    { type: "p", text: "First line continues." },
    { type: "ul", items: ["one", "two"] },
    { type: "p", text: "<b>Not HTML</b>" },
  ]);
});

test("ignores empty input", () => {
  expect(toBlocks("  \n\n ")).toEqual([]);
});
