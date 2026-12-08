import {
  ArrowRight,
  BadgeCheck,
  Hospital,
  Microscope,
  ScanEye,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { FacilityTile } from "@/components/ui/FacilityTile";
import { FeatureItem } from "@/components/ui/FeatureItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { icons } from "@/lib/icons";
import { getFacilities } from "@/lib/queries";

// Facts from docs/CONTENT.md §1, §4 and §5
const features = [
  {
    icon: Users,
    title: "Family-run since 2000",
    text: "Founded by Dr. Anil and Dr. Neelam Manaktala.",
  },
  {
    icon: Hospital,
    title: "Two departments",
    text: "Eye care and maternity under one roof.",
  },
  {
    icon: ScanEye,
    title: "Surgery and delivery on site",
    text: "An ophthalmic surgical suite and a labour room.",
  },
  {
    icon: Microscope,
    title: "Eye diagnostics",
    text: "OCT, fundus photography and visual fields.",
  },
];

export async function WhyFacilities() {
  const tiles = (await getFacilities()).slice(0, 3);
  return (
    <section className="bg-sky">
      <div className="container-page grid gap-10 section-y lg:grid-cols-[560fr_656fr] lg:items-center lg:gap-16">
        <Reveal className="grid gap-4 sm:grid-cols-2 sm:grid-rows-2">
          {tiles.map((tile, i) => (
            <FacilityTile
              key={tile.slug}
              department={tile.department === "maternity" ? "maternity" : "eye"}
              icon={icons[tile.icon]}
              title={tile.title}
              subtitle={tile.description}
              imageUrl={tile.imageUrl}
              light={i === 2}
              className={cn(i === 0 && "sm:row-span-2")}
            />
          ))}
        </Reveal>
        <Reveal>
          <SectionHeading
            align="left"
            tag="Why Manaktala"
            icon={BadgeCheck}
            title="Modern facilities, personal attention"
            lead="A family-run hospital with its own ophthalmic surgical suite, labour and delivery room, and eye diagnostics."
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <FeatureItem key={feature.title} {...feature} />
            ))}
          </div>
          <Button
            href="/facilities"
            iconEnd={ArrowRight}
            className="mt-8 w-full sm:w-auto"
          >
            Explore Facilities
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
