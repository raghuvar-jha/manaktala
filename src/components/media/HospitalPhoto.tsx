import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Photo } from "@/lib/validators";

type HospitalPhotoProps = { photo: Photo; sizes: string; className?: string };

/** Fills a relative container that has a fixed aspect ratio. Lazy-loaded. */
export function HospitalPhoto({ photo, sizes, className }: HospitalPhotoProps) {
  return (
    <Image
      src={photo.file}
      alt={photo.alt}
      fill
      sizes={sizes}
      style={{ objectPosition: photo.focalPoint }}
      className={cn("object-cover photo-tone", className)}
    />
  );
}
