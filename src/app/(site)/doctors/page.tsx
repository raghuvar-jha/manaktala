import type { Metadata } from "next";
import { Users } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { TeamBanner } from "@/components/sections/TeamBanner";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { crumbsTo, PageHeader } from "@/components/ui/PageHeader";
import { cn } from "@/lib/cn";
import { accents } from "@/lib/department";
import { breadcrumbJsonLd, physicianJsonLd } from "@/lib/jsonld";
import {
  getAwards,
  getDepartments,
  getDoctors,
  getSettings,
} from "@/lib/queries";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the eye specialists and the obstetrician & gynaecologist at Manaktala Eye & Maternity Home, Arya Nagar, Meerut.",
  alternates: { canonical: "/doctors" },
};

const crumbs = crumbsTo("Doctors", "/doctors");

/** Each card keeps the old /team/ page's anchor (#Dr-Anil…) as its id. */
export default async function DoctorsPage() {
  const [doctors, departments, settings, awards] = await Promise.all([
    getDoctors(),
    getDepartments(),
    getSettings(),
    getAwards(),
  ]);
  return (
    <>
      <JsonLd
        graph={[
          breadcrumbJsonLd(crumbs),
          ...doctors.map((doctor) => physicianJsonLd(doctor, settings, awards)),
        ]}
      />
      <PageHeader
        crumbs={crumbs}
        tag="Our Doctors"
        icon={Users}
        title="Meet our specialists"
        lead="The doctors in our eye care and maternity departments."
      />
      <div className="container-page pt-14 empty:hidden md:pt-20">
        <TeamBanner heading="h2" showLink={false} />
      </div>
      {departments.map((department) => {
        const team = doctors.filter((d) => d.department === department.key);
        if (team.length === 0) return null;
        return (
          <section
            key={department.key}
            aria-labelledby={`team-${department.key}`}
            className="container-page pt-14 md:pt-20"
          >
            <p
              className={cn(
                "text-label uppercase",
                accents[department.key].label,
              )}
            >
              {department.shortName}
            </p>
            <h2 id={`team-${department.key}`} className="mt-2 text-h3">
              {department.name}
            </h2>
            <Reveal className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[22px]">
              {team.map((doctor) => (
                <DoctorCard
                  key={doctor.slug}
                  id={doctor.anchorId}
                  department={doctor.department}
                  name={doctor.name}
                  departmentLabel={department.name}
                  role={doctor.role}
                  status={`${department.shortName} OPD`}
                  stats={doctor.stats}
                  photoUrl={doctor.photoUrl}
                  profileHref={`/doctors/${doctor.slug}`}
                  bookHref={`/book-appointment?doctor=${doctor.slug}`}
                />
              ))}
            </Reveal>
          </section>
        );
      })}
      <div className="pt-14 md:pt-24">
        <CtaBand />
      </div>
    </>
  );
}
