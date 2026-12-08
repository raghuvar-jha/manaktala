import { Users } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDepartments, getDoctors } from "@/lib/queries";

/** A swipeable carousel below lg, four columns above. */
export async function DoctorsGrid() {
  const [doctors, departments] = await Promise.all([
    getDoctors(),
    getDepartments(),
  ]);
  return (
    <section className="container-page section-y">
      <Reveal>
        <SectionHeading
          tag="Our Doctors"
          icon={Users}
          title="Meet our specialists"
          lead="The doctors in our eye care and maternity departments."
        />
      </Reveal>
      <Reveal className="mt-10 lg:mt-14">
        {/* Bleeds to the screen edge; the padding keeps card shadows unclipped. */}
        <ul className="-mx-(--gutter) -my-6 flex snap-x snap-mandatory scroll-px-(--gutter) [scrollbar-width:none] gap-4 overflow-x-auto px-(--gutter) py-6 lg:mx-0 lg:my-0 lg:grid lg:grid-cols-4 lg:gap-[22px] lg:overflow-visible lg:p-0">
          {doctors.map((doctor) => {
            const department = departments.find(
              ({ key }) => key === doctor.department,
            );
            return (
              <li
                key={doctor.slug}
                className="flex w-[82%] max-w-[304px] shrink-0 snap-start lg:w-auto lg:max-w-none"
              >
                <DoctorCard
                  department={doctor.department}
                  name={doctor.name}
                  departmentLabel={department?.name ?? ""}
                  role={doctor.role}
                  status={department && `${department.shortName} OPD`}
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
