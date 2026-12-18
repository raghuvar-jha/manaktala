import { Microscope } from "lucide-react";
import { PhotoGrid } from "@/components/media/PhotoGrid";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Department } from "@/lib/department";
import { pickPhotos, toPhotoItems, type PhotoItem } from "@/lib/photos";
import { getEquipment, getPhotos } from "@/lib/queries";
import type { Equipment } from "@/lib/validators";

// Surgery photos and the page each belongs on: docs/CONTENT.md §13
const surgery: Record<string, { file: string; title: string; text: string }> = {
  "cataract-surgery": {
    file: "cataract-surgery.jpg",
    title: "Cataract Surgery",
    text: "Under the operating microscope, shown live on a screen",
  },
  "cornea-clinic": {
    file: "corneal-transplant-surgery.jpg",
    title: "Corneal Transplantation",
    text: "Under the operating microscope, shown live on a screen",
  },
};

/** One service's photo cards, and its equipment that has no photo to show. */
export async function serviceEquipment(slug: string) {
  const [photos, equipment] = await Promise.all([
    getPhotos(),
    getEquipment(slug),
  ]);
  return {
    cards: [
      ...pickPhotos(photos, surgery[slug] ? [surgery[slug]] : []),
      ...toPhotoItems(
        photos,
        equipment.map(({ name, purpose, photo }) => ({
          title: name,
          text: purpose,
          photo,
        })),
      ),
    ],
    others: equipment.filter(({ photo }) => !photo),
  };
}

type ServiceEquipmentProps = {
  department: Department;
  cards: PhotoItem[];
  others: Equipment[];
};

/** Equipment used for a service (DESIGN.md §8) */
export function ServiceEquipment({
  department,
  cards,
  others,
}: ServiceEquipmentProps) {
  return (
    <section className="bg-sky">
      <div className="container-page section-y">
        <Reveal>
          <SectionHeading
            department={department}
            tag="Equipment"
            icon={Microscope}
            title="Equipment we use"
          />
        </Reveal>
        {cards.length > 0 && (
          <PhotoGrid items={cards} centered className="mt-10 lg:mt-14" />
        )}
        {others.length > 0 && (
          <Reveal className="mt-7">
            <ul className="mx-auto grid max-w-[820px] gap-3">
              {others.map(({ slug, name, purpose }) => (
                <li
                  key={slug}
                  className="rounded-card border border-line bg-white px-5 py-4"
                >
                  <h3 className="text-base">{name}</h3>
                  <p className="mt-0.5 text-sm text-muted">{purpose}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
