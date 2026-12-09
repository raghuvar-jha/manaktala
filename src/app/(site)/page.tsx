import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { AwardsAndFeedback } from "@/components/sections/AwardsAndFeedback";
import { CtaBand } from "@/components/sections/CtaBand";
import { Departments } from "@/components/sections/Departments";
import { DoctorsGrid } from "@/components/sections/DoctorsGrid";
import { Hero } from "@/components/sections/Hero";
import { QuickActions } from "@/components/sections/QuickActions";
import { Stats } from "@/components/sections/Stats";
import { VisitUs } from "@/components/sections/VisitUs";
import { WhyFacilities } from "@/components/sections/WhyFacilities";
import { hospitalJsonLd, physicianJsonLd } from "@/lib/jsonld";
import { getAwards, getDoctors, getSettings } from "@/lib/queries";
import { SITE_NAME } from "@/lib/site";

const title = `Eye & Maternity Hospital in Meerut | ${SITE_NAME}`;
const description =
  "Family-run hospital in Arya Nagar, Meerut, since 2000. Cataract, cornea, LASIK and retina care, plus pregnancy, delivery and gynaecology. Book an appointment.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_IN",
    title,
    description,
  },
};

// The page refreshes hourly. With Cache Components that comes from
// cacheLife("hours") in lib/queries.ts; a `revalidate` export is an error.
export default async function HomePage() {
  const [settings, doctors, awards] = await Promise.all([
    getSettings(),
    getDoctors(),
    getAwards(),
  ]);
  return (
    <>
      <JsonLd
        graph={[
          hospitalJsonLd(settings, doctors),
          ...doctors.map((doctor) => physicianJsonLd(doctor, settings, awards)),
        ]}
      />
      <Hero />
      <QuickActions />
      <Departments />
      <Stats />
      <DoctorsGrid />
      <WhyFacilities />
      <AwardsAndFeedback />
      <VisitUs />
      <CtaBand />
    </>
  );
}
