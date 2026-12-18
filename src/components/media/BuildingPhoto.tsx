import { cn } from "@/lib/cn";
import { pickPhotos } from "@/lib/photos";
import { getPhotos } from "@/lib/queries";
import { HospitalPhoto } from "./HospitalPhoto";

type BuildingPhotoProps = {
  sizes: string;
  /** Sets the size: an aspect ratio or a height */
  className?: string;
};

/** The hospital building with its caption (CONTENT.md §13: Contact, About). */
export async function BuildingPhoto({ sizes, className }: BuildingPhotoProps) {
  const [building] = pickPhotos(await getPhotos({ category: "hospital" }), [
    { file: "building-exterior.jpg" },
  ]);
  if (!building) return null;
  return (
    <figure className={cn("relative overflow-hidden bg-blue-50", className)}>
      <HospitalPhoto photo={building.photo} sizes={sizes} />
      <figcaption className="absolute bottom-3 left-3 rounded-button bg-white/92 px-3.5 py-2 font-heading text-[14.5px] leading-snug font-bold text-navy-900">
        {building.photo.caption}
      </figcaption>
    </figure>
  );
}
