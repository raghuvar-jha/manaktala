import { appIcon } from "@/lib/og";

/** Served at /icon/32, /icon/192 and /icon/512; the manifest uses the last two. */
export function generateImageMetadata() {
  return [32, 192, 512].map((size) => ({
    id: String(size),
    size: { width: size, height: size },
    contentType: "image/png",
  }));
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  return appIcon(Number(await id));
}
