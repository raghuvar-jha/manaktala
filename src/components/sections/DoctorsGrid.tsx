import { Users } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TeamBanner } from "@/components/sections/TeamBanner";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import type { Department } from "@/lib/department";
import { getDepartments, getDoctors } from "@/lib/queries";

type DoctorsGridProps = {
  /** Only this department's doctors, in its colour */
  department?: Department;
  className?: string;
};

/** A swipeable carousel below lg, four columns above. All doctors: team photo first. */
export async function DoctorsGrid({
  department,
  className,
}: DoctorsGridProps = {}) {
  const [doctors, departments] = await Promise.all([
    getDoctors(department),
    getDepartments(),
  ]);
  if (doctors.length === 0) return null;
  const only = department && departments.find(({ key }) => key === department);
  const heading = only
    ? {
        title:
          doctors.length === 1
            ? `Meet ${doctors[0].name}`
            : `Meet our ${only.shortName.toLowerCase()} specialists`,
        lead: `${doctors.length === 1 ? "The doctor" : "The doctors"} in our ${only.name} department.`,
      }
    : {
        title: "Meet our specialists",
        lead: "The doctors in our eye care and maternity departments.",
      };
  return (
    <section className={cn("container-page section-y", className)}>
      <Reveal>
        <SectionHeading
          tag="Our Doctors"
          icon={Users}
          department={department}
          {...heading}
        />
      </Reveal>
      {!department && (
        <Reveal className="mt-10 lg:mt-14">
          <TeamBanner />
        </Reveal>
      )}
      <Reveal className={department ? "mt-10 lg:mt-14" : "mt-7"}>
        {/* Bleeds to the screen edge; the padding keeps card shadows unclipped. */}
        <ul
          className={cn(
            "-mx-(--gutter) -my-6 flex snap-x snap-mandatory scroll-px-(--gutter) [scrollbar-width:none] gap-4 overflow-x-auto px-(--gutter) py-6 lg:mx-0 lg:my-0 lg:gap-[22px] lg:overflow-visible lg:p-0",
            // A department has fewer doctors: centre them instead of a 4-column grid.
            department
              ? "lg:flex-wrap lg:justify-center"
              : "lg:grid lg:grid-cols-4",
          )}
        >
          {doctors.map((doctor) => {
            // Not "department": that would shadow the prop used for the width.
            const own = departments.find(
              ({ key }) => key === doctor.department,
            );
            return (
              <li
                key={doctor.slug}
                className={cn(
                  "flex w-[82%] max-w-[304px] shrink-0 snap-start",
                  department ? "lg:w-[304px]" : "lg:w-auto lg:max-w-none",
                )}
              >
                <DoctorCard
                  department={doctor.department}
                  name={doctor.name}
                  departmentLabel={own?.name ?? ""}
                  role={doctor.role}
                  status={own && `${own.shortName} OPD`}
                  stats={doctor.stats}
                  photoUrl={doctor.photoUrl}
                  profileHref={`/doctors/${doctor.slug}`}
                  bookHref={`/book-appointment?doctor=${doctor.slug}`}
                  className="w-full"
                />
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
