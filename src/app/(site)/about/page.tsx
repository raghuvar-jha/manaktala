import type { Metadata } from "next";
import { HeartHandshake, Hospital, Target } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { Departments } from "@/components/sections/Departments";
import { Stats } from "@/components/sections/Stats";
import { TeamBanner } from "@/components/sections/TeamBanner";
import { BuildingPhoto } from "@/components/media/BuildingPhoto";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { IconTile } from "@/components/ui/IconTile";
import { crumbsTo, PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getDepartments, getDoctors } from "@/lib/queries";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${SITE_NAME} is a family-run eye and maternity hospital in Arya Nagar, Meerut, established in 2000 by Dr. Anil Manaktala and Dr. Neelam Manaktala.`,
  alternates: { canonical: "/about" },
};

const crumbs = crumbsTo("About", "/about");

// Founders and roles from docs/CONTENT.md §1 and §3
const FOUNDER_ROLES = ["Founder", "Co-founder"];

export default async function AboutPage() {
  const [doctors, departments] = await Promise.all([
    getDoctors(),
    getDepartments(),
  ]);
  const founders = doctors.filter(({ role }) => FOUNDER_ROLES.includes(role));
  const team = doctors.filter(({ role }) => !FOUNDER_ROLES.includes(role));

  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd(crumbs)]} />
      <PageHeader
        crumbs={crumbs}
        tag="About Us"
        icon={Hospital}
        title="A family-run hospital in Meerut since 2000"
        lead="Eye care and maternity care under one roof in Arya Nagar, Meerut."
      />

      <section className="container-page grid gap-10 section-y lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
        <Reveal className="grid max-w-[68ch] content-start gap-4 text-[16px] lg:text-[17px]">
          <h2 className="text-h3">Our story</h2>
          <p>
            {SITE_NAME} was established in 2000 by{" "}
            {founders.map(({ name }) => name).join(" and ")}.
          </p>
          <p>
            The hospital has two departments:{" "}
            {departments
              .map(
                ({ name, shortName }) => `${name} (${shortName.toLowerCase()})`,
              )
              .join(" and ")}
            .
          </p>
          {team.length > 0 && (
            <p>
              Today the team also includes{" "}
              {team.map(({ name }) => name).join(" and ")}.
            </p>
          )}
          <BuildingPhoto
            sizes="(min-width: 1024px) 680px, 100vw"
            className="mt-4 aspect-4/3 rounded-booking"
          />
        </Reveal>
        <Reveal>
          <div className="rounded-panel border border-blue-100 bg-linear-to-br from-blue-50 to-sky p-6 md:p-8">
            <IconTile icon={Target} tone="eye-solid" />
            <h2 className="mt-5 text-h3">Our mission</h2>
            {/* CONTENT.md §1, in our own words */}
            <p className="mt-3 text-[16px]">
              To protect and improve our patients&apos; health with good medical
              care, given with compassion and built around each patient.
            </p>
          </div>
        </Reveal>
      </section>

      <Stats />

      {founders.length > 0 && (
        <section className="container-page section-y">
          <Reveal>
            <SectionHeading
              tag="Founders"
              icon={HeartHandshake}
              title="The founders"
            />
          </Reveal>
          <Reveal className="mx-auto mt-10 grid max-w-[640px] gap-5 sm:grid-cols-2 lg:mt-14">
            {founders.map((doctor) => {
              const department = departments.find(
                ({ key }) => key === doctor.department,
              );
              return (
                <DoctorCard
                  key={doctor.slug}
                  department={doctor.department}
                  name={doctor.name}
                  departmentLabel={department?.name ?? ""}
                  role={doctor.role}
                  photoUrl={doctor.photoUrl}
                  profileHref={`/doctors/${doctor.slug}`}
                  bookHref={`/book-appointment?doctor=${doctor.slug}`}
                />
              );
            })}
          </Reveal>
        </section>
      )}

      <div className="container-page empty:hidden">
        <Reveal>
          <TeamBanner heading="h2" />
        </Reveal>
      </div>

      <Departments />
      <CtaBand />
    </>
  );
}
