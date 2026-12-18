import { ogAlt, ogImage, ogSize } from "@/lib/og";

export const alt = ogAlt("Eye Care");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Eye Care", "eye");
}
