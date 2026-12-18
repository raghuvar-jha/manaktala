import type { Metadata } from "next";
import { Building2, Images } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PhotoGrid } from "@/components/media/PhotoGrid";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { Diagnostics } from "@/components/sections/Diagnostics";
import { SurgicalCare } from "@/components/sections/SurgicalCare";
import { Button } from "@/components/ui/Button";
import { DevNote } from "@/components/ui/DraftNotice";
import { FacilityTile } from "@/components/ui/FacilityTile";
import { crumbsTo, PageHeader } from "@/components/ui/PageHeader";
import { icons } from "@/lib/icons";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { toPhotoItems } from "@/lib/photos";
import { getFacilities, getPhotos } from "@/lib/queries";
import type { Facility } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Eye diagnostics, an operation theatre, wards, emergency set-up, a pharmacy, an optical shop and sample collection at Manaktala Eye & Maternity Home, Meerut.",
  alternates: { canonical: "/facilities" },
};

const crumbs = crumbsTo("Facilities", "/facilities");

// DESIGN.md §8. Surgical facilities have their own section above these.
const groups: {
  id: string;
  title: string;
  categories: Facility["category"][];
}[] = [
  {
    id: "wards",
    title: "Wards & emergency",
    categories: ["ward", "emergency"],
  },
  { id: "services", title: "Patient services", categories: ["service"] },
  { id: "areas", title: "Patient areas", categories: ["patient-area"] },
];

/** The Diagnostics section already shows this facility's equipment. */
const SHOWN_ABOVE = "eye-diagnostics";

export default async function FacilitiesPage() {
  const [facilities, photos] = await Promise.all([
    getFacilities(),
    getPhotos(),
  ]);

  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd(crumbs)]} />
      <PageHeader
        crumbs={crumbs}
        tag="Facilities"
        icon={Building2}
        title="Our facilities"
        lead="Diagnostics, surgery, wards, pharmacy and spectacles, all inside the hospital."
      />
      <Diagnostics />
      <SurgicalCare />
      <div className="container-page grid gap-14 section-y md:gap-20">
        {groups.map(({ id, title, categories }) => {
          const items = facilities.filter(
            ({ category, slug }) =>
              categories.includes(category) && slug !== SHOWN_ABOVE,
          );
          if (items.length === 0) return null;
          const cards = toPhotoItems(
            photos,
            items.map(({ title, description, photo }) => ({
              title,
              text: description,
              photo,
            })),
          );
          const plain = items.filter(({ photo }) => !photo);
          return (
            <section key={id} aria-labelledby={`facilities-${id}`}>
              <h2 id={`facilities-${id}`}>{title}</h2>
              {cards.length > 0 && <PhotoGrid items={cards} className="mt-6" />}
              {plain.length > 0 && (
                <Reveal className="mt-5 grid gap-4 sm:grid-cols-2">
                  {plain.map((facility, index) => (
                    <FacilityTile
                      key={facility.slug}
                      department={
                        facility.department === "maternity"
                          ? "maternity"
                          : "eye"
                      }
                      icon={icons[facility.icon]}
                      title={facility.title}
                      subtitle={facility.description}
                      light={index % 2 === 1}
                    />
                  ))}
                </Reveal>
              )}
            </section>
          );
        })}
        {facilities.some((f) => !f.photo) && (
          <DevNote>
            TODO(content): maternity facility photos (CONTENT.md §5)
          </DevNote>
        )}
        <div className="flex justify-center">
          <Button
            href="/gallery"
            variant="outline"
            icon={Images}
            className="w-full md:w-auto"
          >
            View full photo gallery
          </Button>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
