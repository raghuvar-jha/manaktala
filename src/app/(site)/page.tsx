import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { AwardsAndFeedback } from "@/components/sections/AwardsAndFeedback";
import { CtaBand } from "@/components/sections/CtaBand";
import { Departments } from "@/components/sections/Departments";
import { Diagnostics } from "@/components/sections/Diagnostics";
import { DoctorsGrid } from "@/components/sections/DoctorsGrid";
import { Facilities } from "@/components/sections/Facilities";
import { Hero } from "@/components/sections/Hero";
import { QuickActions } from "@/components/sections/QuickActions";
import { Stats } from "@/components/sections/Stats";
import { SurgicalCare } from "@/components/sections/SurgicalCare";
import { VisitUs } from "@/components/sections/VisitUs";
import { hospitalJsonLd, physicianJsonLd } from "@/lib/jsonld";
import { getAwards, getDoctors, getSettings } from "@/lib/queries";
import { SITE_NAME } from "@/lib/site";

const title = `Eye Care & Maternity in Meerut | ${SITE_NAME}`;
const description =
  "NABH accredited, family-run eye and maternity centre in Arya Nagar, Meerut, since 2000. Cataract, cornea, LASIK and retina care, plus pregnancy and gynaecology.";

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
      <Diagnostics />
      <SurgicalCare />
      <Facilities />
      <AwardsAndFeedback />
      <VisitUs />
      <CtaBand />
    </>
  );
}
