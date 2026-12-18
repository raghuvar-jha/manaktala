import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CircleHelp, Hospital, Stethoscope } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PhotoGrid } from "@/components/media/PhotoGrid";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { DoctorsGrid } from "@/components/sections/DoctorsGrid";
import { PageHero } from "@/components/sections/PageHero";
import { Avatar } from "@/components/ui/Avatar";
import { Draft } from "@/components/ui/DraftNotice";
import { FacilityTile } from "@/components/ui/FacilityTile";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceChips } from "@/components/ui/ServiceChips";
import { cn } from "@/lib/cn";
import type { Department } from "@/lib/department";
import { icons } from "@/lib/icons";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  medicalProcedureJsonLd,
} from "@/lib/jsonld";
import { toPhotoItems } from "@/lib/photos";
import {
  getDepartment,
  getDoctors,
  getFacilities,
  getFaqs,
  getPhotos,
  getServices,
  getSettings,
} from "@/lib/queries";
import { SITE_NAME } from "@/lib/site";

// docs/SPEC.md §7: say where, avoid "best".
const titles: Record<Department, string> = {
  eye: "Eye Hospital in Arya Nagar, Meerut | Manaktala",
  maternity: "Maternity Hospital in Arya Nagar, Meerut | Manaktala",
};

export async function departmentMetadata(key: Department): Promise<Metadata> {
  const department = await getDepartment(key);
  if (!department) return {};
  const path = `/${department.slug}`;
  const title = titles[key];
  const description = `${department.intro} ${department.shortName} at ${SITE_NAME}, Arya Nagar, Meerut.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      title,
      description,
    },
  };
}

/** /eye-care and /maternity (DESIGN.md §8) */
export async function DepartmentPage({
  department: key,
}: {
  department: Department;
}) {
  const [department, services, doctors, facilities, faqs, settings, photos] =
    await Promise.all([
      getDepartment(key),
      getServices(key),
      getDoctors(key),
      getFacilities(key),
      getFaqs(key),
      getSettings(),
      getPhotos(),
    ]);
  if (!department) notFound();

  const path = `/${department.slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: department.shortName, href: path },
  ];
  const lead = doctors.find(({ slug }) => slug === department.leadDoctor);
  const facilityCards = toPhotoItems(
    photos,
    facilities.map(({ title, description, photo }) => ({
      title,
      text: description,
      photo,
    })),
  );
  const plainFacilities = facilities.filter(({ photo }) => !photo);
  const reviewedFaqs = faqs.filter((faq) => !faq.needsReview);
  const draftFaqs = faqs.filter((faq) => faq.needsReview);

  return (
    <>
      <JsonLd
        graph={[
          breadcrumbJsonLd(crumbs),
          ...services.map((service) =>
            medicalProcedureJsonLd(service, `${path}/${service.slug}`),
          ),
          ...(reviewedFaqs.length ? [faqPageJsonLd(reviewedFaqs)] : []),
        ]}
      />

      <PageHero
        department={key}
        crumbs={crumbs}
        icon={icons[department.icon]}
        eyebrow={`Department of ${department.name}`}
        title={department.shortName}
        intro={department.heroText ?? department.intro}
        bookHref={`/book-appointment?department=${key}`}
        phone={settings.phone}
      >
        {lead && (
          <div className="flex items-center gap-2.5">
            <Avatar name={lead.name} department={key} />
            <p className="text-[14.5px] leading-snug">
              <span className="block text-muted">Led by</span>
              <span className="font-heading font-bold text-navy-900">
                {lead.name}
              </span>
            </p>
          </div>
        )}
      </PageHero>

      <section className="container-page section-y">
        <Reveal>
          <SectionHeading
            department={key}
            tag="Our Services"
            icon={Stethoscope}
            title={`${department.shortName} services`}
            lead="Choose a service to see the treatments we offer."
          />
        </Reveal>
        <Reveal className="mt-10 lg:mt-14">
          <ServiceChips
            department={key}
            className="lg:grid-cols-3"
            services={services.map((service) => ({
              title: service.title,
              description: service.shortDescription,
              href: `${path}/${service.slug}`,
              icon: icons[service.icon],
            }))}
          />
        </Reveal>
      </section>

      <DoctorsGrid department={key} className="pt-0 md:pt-0" />

      {facilities.length > 0 && (
        <section className="bg-sky">
          <div className="container-page section-y">
            <Reveal>
              <SectionHeading
                department={key}
                tag="Facilities"
                icon={Hospital}
                title={`Facilities for ${department.shortName.toLowerCase()}`}
              />
            </Reveal>
            {facilityCards.length > 0 && (
              <PhotoGrid
                items={facilityCards}
                centered
                className="mt-10 lg:mt-14"
              />
            )}
            {plainFacilities.length > 0 && (
              <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14">
                {plainFacilities.map((facility, index) => (
                  <FacilityTile
                    key={facility.slug}
                    department={key}
                    icon={icons[facility.icon]}
                    title={facility.title}
                    subtitle={facility.description}
                    light={index % 2 === 1}
                  />
                ))}
              </Reveal>
            )}
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="container-page section-y">
          <Reveal>
            <SectionHeading
              department={key}
              tag="FAQs"
              icon={CircleHelp}
              title="Common questions"
            />
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-[820px] gap-6 lg:mt-14">
            {reviewedFaqs.length > 0 && (
              <FaqList department={key} faqs={reviewedFaqs} />
            )}
            {draftFaqs.length > 0 && (
              <Draft draft>
                <FaqList department={key} faqs={draftFaqs} />
              </Draft>
            )}
          </div>
        </section>
      )}

      {/* The band has no top padding of its own; the tinted section above ends flush. */}
      <div
        className={cn(
          faqs.length === 0 && facilities.length > 0 && "pt-14 md:pt-24",
        )}
      >
        <CtaBand department={key} />
      </div>
    </>
  );
}
