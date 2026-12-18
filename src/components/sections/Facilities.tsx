import { Building2, Images } from "lucide-react";
import { PhotoGrid } from "@/components/media/PhotoGrid";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pickPhotos } from "@/lib/photos";
import { getPhotos } from "@/lib/queries";

// Patient areas: docs/CONTENT.md §5
const areas = [
  {
    file: "reception-registration.jpg",
    title: "Reception & Registration",
    text: "Registration at the front desk",
  },
  {
    file: "opd-waiting-area-2.jpg",
    title: "OPD Waiting Area",
    text: "Seating for patients and families",
  },
  {
    file: "opd-1.jpg",
    title: "Consultation OPDs",
    text: "3 OPD consultation rooms",
  },
  {
    file: "private-ward.jpg",
    title: "Private Ward",
    text: "A separate room for recovery",
  },
  {
    file: "general-ward.jpg",
    title: "General Ward",
    text: "Shared ward with curtained beds",
  },
  {
    file: "emergency-crash-cart.jpg",
    title: "Emergency Care",
    text: "Emergency bed and crash cart",
  },
  {
    file: "pharmacy.jpg",
    title: "Pharmacy",
    text: "Medicines available on site",
  },
  {
    file: "optical-shop.jpg",
    title: "Optical Shop",
    text: "Spectacles and frames on site",
  },
  {
    file: "sample-collection-pathology.jpg",
    title: "Pathology Collection",
    text: "Sample collection for lab tests",
  },
  {
    file: "refraction-room.jpg",
    title: "Refraction Room",
    text: "Testing for your glasses power",
  },
  {
    file: "investigation-room.jpg",
    title: "Investigation Room",
    text: "Eye tests and scans",
  },
  {
    file: "opd-3.jpg",
    title: "Modern Eye Chairs",
    text: "Examination chair in OPD-3",
  },
];

export async function Facilities() {
  const items = pickPhotos(await getPhotos(), areas);
  return (
    <section className="container-page section-y">
      <Reveal>
        <SectionHeading
          tag="Hospital Facilities"
          icon={Building2}
          title="Everything you need, in one place"
          lead="From registration to recovery, pharmacy and spectacles, all inside the hospital."
        />
      </Reveal>
      <PhotoGrid items={items} collapseOnMobile className="mt-10 lg:mt-14" />
      <div className="mt-3 flex justify-center md:mt-9">
        <Button
          href="/gallery"
          variant="outline"
          icon={Images}
          className="w-full md:w-auto"
        >
          View full photo gallery
        </Button>
      </div>
    </section>
  );
}
