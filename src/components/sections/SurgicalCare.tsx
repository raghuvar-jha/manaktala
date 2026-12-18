import { ScanEye } from "lucide-react";
import { HospitalPhoto } from "@/components/media/HospitalPhoto";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { pickPhotos } from "@/lib/photos";
import { getPhotos } from "@/lib/queries";

const tiles = [
  {
    file: "operation-theatre.jpg",
    title: "Operation Theatre",
    className: "lg:row-span-2",
  },
  { file: "cataract-surgery.jpg", title: "Cataract Surgery" },
  { file: "corneal-transplant-surgery.jpg", title: "Corneal Transplantation" },
  {
    file: "surgery-recording-system.jpg",
    title: "Surgery Recording System",
    className: "lg:col-span-2",
  },
];

export async function SurgicalCare() {
  const items = pickPhotos(await getPhotos({ category: "ot" }), tiles);
  return (
    <section className="bg-navy-900">
      <div className="container-page section-y">
        <Reveal>
          <SectionHeading
            onDark
            tag="Surgical Care"
            icon={ScanEye}
            title="Operation theatre built for precision eye surgery"
            lead="Cataract and corneal transplant surgeries are performed under the operating microscope, with live video and a surgery recording system."
            className="max-w-[780px]"
          />
        </Reveal>
        <Reveal stagger className="mt-10 lg:mt-14">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:grid-rows-[280px_280px] lg:gap-[18px]">
            {items.map(({ photo, title, className }) => (
              <li
                key={photo.file}
                data-reveal
                className={cn(
                  "relative aspect-16/10 overflow-hidden rounded-booking bg-navy-700 lg:aspect-auto",
                  className,
                )}
              >
                <HospitalPhoto
                  photo={photo}
                  sizes="(min-width: 1024px) 760px, (min-width: 640px) 50vw, 100vw"
                />
                <h3 className="absolute bottom-3 left-3 rounded-button bg-white/92 px-3.5 py-2 text-[14.5px] leading-snug lg:bottom-4 lg:left-4">
                  {title}
                </h3>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
