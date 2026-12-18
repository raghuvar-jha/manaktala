import { ogAlt, ogImage, ogSize } from "@/lib/og";

export const alt = ogAlt("Maternity");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Maternity", "maternity");
}
