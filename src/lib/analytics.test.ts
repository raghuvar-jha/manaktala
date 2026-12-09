import { expect, test } from "vitest";
import { linkEvent } from "./analytics";

test.each([
  ["tel:+919456040399", "call_click"],
  ["https://wa.me/919456040399", "whatsapp_click"],
  ["https://www.google.com/maps/dir/?api=1&destination=x", "directions_click"],
  ["https://maps.app.goo.gl/abc", "directions_click"],
  ["https://example.com/", undefined],
  ["/book-appointment", undefined],
])("linkEvent(%s) is %s", (href, event) => {
  expect(linkEvent(href)).toBe(event);
});
