import type { Metadata } from "next";
import { Microscope } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { DevNote } from "@/components/ui/DraftNotice";
import { FacilityTile } from "@/components/ui/FacilityTile";
import { crumbsTo, PageHeader } from "@/components/ui/PageHeader";
import { cn } from "@/lib/cn";
import { accents } from "@/lib/department";
import { icons } from "@/lib/icons";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getDepartments, getFacilities } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "An operation theatre, eye diagnostics, wards, a pharmacy, an optical shop and a labour and delivery room at Manaktala Eye & Maternity Home, Meerut.",
  alternates: { canonical: "/facilities" },
};

const crumbs = crumbsTo("Facilities", "/facilities");

export default async function FacilitiesPage() {
  const [facilities, departments] = await Promise.all([
    getFacilities(),
    getDepartments(),
  ]);
  const groups = [
    ...departments.map(({ key, shortName }) => ({
      key,
      label: shortName,
      department: key,
      items: facilities.filter((f) => f.department === key),
    })),
    {
      key: "both",
      label: "Shared",
      department: "eye" as const,
      items: facilities.filter((f) => f.department === "both"),
    },
  ].filter(({ items }) => items.length > 0);

  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd(crumbs)]} />
      <PageHeader
        crumbs={crumbs}
        tag="Facilities"
        icon={Microscope}
        title="Our facilities"
        lead="Eye surgery and diagnostics, and a labour and delivery room, on site."
      />
      <div className="container-page grid gap-14 section-y md:gap-20">
        {groups.length === 0 && (
          <DevNote>TODO(content): no facilities published</DevNote>
        )}
        {groups.map(({ key, label, department, items }) => (
          <section key={key} aria-labelledby={`facilities-${key}`}>
            <h2
              id={`facilities-${key}`}
              className={cn("text-label uppercase", accents[department].label)}
            >
              {label}
            </h2>
            <Reveal className="mt-4 grid gap-4 sm:grid-cols-2">
              {items.map((facility, index) => (
                <FacilityTile
                  key={facility.slug}
                  department={department}
                  icon={icons[facility.icon]}
                  title={facility.title}
                  subtitle={facility.description}
                  imageUrl={facility.photo ?? undefined}
                  light={index % 2 === 1}
                />
              ))}
            </Reveal>
          </section>
        ))}
        {facilities.some((f) => !f.photo) && (
          <DevNote>TODO(content): facility photos (CONTENT.md §5)</DevNote>
        )}
      </div>
      <CtaBand />
    </>
  );
}
