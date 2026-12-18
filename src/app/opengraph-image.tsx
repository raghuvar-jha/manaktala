import { ogAlt, ogImage, ogSize } from "@/lib/og";

const title = "Eye Care & Maternity under one roof";

export const alt = ogAlt(title);
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage(title);
}
