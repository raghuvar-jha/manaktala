import Image from "next/image";
import { addressLines } from "@/lib/contact";
import type { Photo, SiteSettings } from "@/lib/validators";

type HeroPhotoProps = { photo: Photo; address: SiteSettings["address"] };

/** The building photo with the address over it. Fills its container. */
export function HeroPhoto({ photo, address }: HeroPhotoProps) {
  const [street, area] = addressLines(address);
  return (
    <>
      {/* `preload` is what `priority` is called from Next.js 16 on. */}
      <Image
        src={photo.file}
        alt={photo.alt}
        fill
        preload
        fetchPriority="high"
        sizes="(min-width: 1024px) 640px, 100vw"
        style={{ objectPosition: photo.focalPoint }}
        className="object-cover photo-tone"
      />
      <div className="absolute inset-0 bg-linear-to-b from-transparent from-55% to-navy-900/55" />
      <p className="absolute bottom-4 left-5 text-white text-shadow-sm lg:bottom-6 lg:left-7">
        <span className="block font-heading text-base font-bold lg:text-lg">
          {street}
        </span>
        <span className="text-[13.5px]">{area}</span>
      </p>
    </>
  );
}
