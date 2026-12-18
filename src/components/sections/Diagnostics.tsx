import { Microscope } from "lucide-react";
import { PhotoGrid } from "@/components/media/PhotoGrid";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pickPhotos } from "@/lib/photos";
import { getPhotos } from "@/lib/queries";

// Equipment and what it's for: docs/CONTENT.md §5
const equipment = [
  {
    file: "iol-master-700.jpg",
    title: "IOL Master 700",
    text: "Measures the eye for the right lens power",
  },
  {
    file: "oct-fundus-photo.jpg",
    title: "OCT & Fundus Photo",
    text: "Retina and optic nerve imaging",
  },
  {
    file: "corneal-topography-aberrometry.jpg",
    title: "Corneal Topography",
    text: "With aberrometry, for cornea & LASIK",
  },
  {
    file: "visual-field-perimeter.jpg",
    title: "Visual Field Perimeter",
    text: "Side vision test, used in glaucoma",
  },
  {
    file: "yag-laser.jpg",
    title: "YAG Laser",
    text: "Laser treatment in the OPD",
  },
  {
    // slit-lamp-imaging.jpg shows a patient, so this is the slit lamp in OPD-2.
    file: "opd-2.jpg",
    title: "Slit Lamp with Imaging",
    text: "Detailed, recorded eye examination",
  },
  {
    file: "a-scan.jpg",
    title: "A-Scan Ultrasound",
    text: "Eye length measurement",
  },
  {
    file: "synoptophore.jpg",
    title: "Synoptophore",
    text: "Squint and binocular vision assessment",
  },
];

const alsoAvailable = [
  "Auto-Refractometer",
  "Auto-Keratometer",
  "Lensometer",
  "Rebound Tonometer",
  "Indirect Ophthalmoscope",
  "Retinoscope",
];

export async function Diagnostics() {
  const items = pickPhotos(await getPhotos(), equipment);
  return (
    <section className="bg-sky">
      <div className="container-page section-y">
        <Reveal>
          <SectionHeading
            tag="Advanced Diagnostics"
            icon={Microscope}
            title="Modern eye diagnostics under one roof"
            lead="Tests and scans for cataract, cornea, retina and glaucoma care, done on site."
          />
        </Reveal>
        <PhotoGrid items={items} className="mt-10 lg:mt-14" />
        <Reveal className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <h3
            id="also-available"
            className="w-full text-center font-sans text-[15px] font-semibold lg:w-auto"
          >
            Also available:
          </h3>
          <ul
            aria-labelledby="also-available"
            className="flex flex-wrap justify-center gap-2.5"
          >
            {alsoAvailable.map((name) => (
              <li
                key={name}
                className="rounded-full border border-line bg-white px-3.5 py-2 text-[13.5px] leading-snug font-medium"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
