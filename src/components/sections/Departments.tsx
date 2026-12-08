import { Hospital } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { DepartmentPanel } from "@/components/ui/DepartmentPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { icons } from "@/lib/icons";
import { getDepartments, getDoctors, getServices } from "@/lib/queries";

export async function Departments() {
  const [departments, services, doctors] = await Promise.all([
    getDepartments(),
    getServices(),
    getDoctors(),
  ]);
  const eyeDoctors = doctors.filter((d) => d.department === "eye").length;
  const teams = {
    eye: `${eyeDoctors} eye specialists`,
    maternity: "Women's health",
  };

  return (
    <section className="container-page section-y">
      <Reveal>
        <SectionHeading
          tag="Our Departments"
          icon={Hospital}
          title="Specialised care for your eyes and your family"
          lead="Eye care, and maternity and women's health, under one roof."
        />
      </Reveal>
      <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-[26px]">
        {departments.map(({ key, slug, name, intro, icon, leadDoctor }) => (
          <Reveal key={key} className="grid">
            <DepartmentPanel
              department={key}
              icon={icons[icon]}
              name={name}
              intro={intro}
              services={services
                .filter((s) => s.department === key && s.featured)
                .map((s) => ({
                  title: s.title,
                  href: `/${slug}/${s.slug}`,
                  icon: icons[s.icon],
                }))}
              team={teams[key]}
              leadDoctor={doctors.find((d) => d.slug === leadDoctor)?.name}
              href={`/${slug}`}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
