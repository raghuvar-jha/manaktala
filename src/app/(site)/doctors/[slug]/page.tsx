import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Award,
  CalendarCheck,
  Clock3,
  ExternalLink,
  GraduationCap,
  Phone,
  Stethoscope,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DevNote } from "@/components/ui/DraftNotice";
import { IconTile } from "@/components/ui/IconTile";
import { ServiceChips } from "@/components/ui/ServiceChips";
import { cn } from "@/lib/cn";
import { formatHours, telHref } from "@/lib/contact";
import { accents } from "@/lib/department";
import { icons } from "@/lib/icons";
import { breadcrumbJsonLd, physicianJsonLd } from "@/lib/jsonld";
import {
  getAwards,
  getDepartment,
  getDoctor,
  getDoctors,
  getServices,
  getSettings,
} from "@/lib/queries";
import { SITE_NAME } from "@/lib/site";

export async function generateStaticParams() {
  return (await getDoctors()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/doctors/[slug]">): Promise<Metadata> {
  const doctor = await getDoctor((await params).slug);
  if (!doctor) return {};
  const department = await getDepartment(doctor.department);
  const path = `/doctors/${doctor.slug}`;
  return {
    title: `${doctor.name}, ${department?.name ?? doctor.role}`,
    description:
      doctor.shortBio ??
      `${doctor.name}, ${doctor.role.toLowerCase()}, ${department?.name} at ${SITE_NAME}, Arya Nagar, Meerut.`,
    alternates: { canonical: path },
    openGraph: { type: "profile", url: path, title: doctor.name },
  };
}

/** DESIGN.md §8. Facts appear only when the data has them. */
export default async function DoctorPage({
  params,
}: PageProps<"/doctors/[slug]">) {
  const doctor = await getDoctor((await params).slug);
  if (!doctor) notFound();
  const [department, services, awards, settings] = await Promise.all([
    getDepartment(doctor.department),
    getServices(doctor.department),
    getAwards(doctor.slug),
    getSettings(),
  ]);

  const accent = accents[doctor.department];
  const path = `/doctors/${doctor.slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Doctors", href: "/doctors" },
    { label: doctor.name, href: path },
  ];
  const bookHref = `/book-appointment?doctor=${doctor.slug}`;
  const externalHost = doctor.externalUrl && new URL(doctor.externalUrl).host;

  return (
    <>
      <JsonLd
        graph={[
          breadcrumbJsonLd(crumbs),
          physicianJsonLd(doctor, settings, awards),
        ]}
      />

      <section className={cn("border-b bg-linear-to-br", accent.panel)}>
        <div className="container-page pt-6 pb-10 md:pt-8 md:pb-16">
          <Breadcrumbs crumbs={crumbs} />
          <div className="mt-6 grid gap-8 md:mt-10 md:grid-cols-[300px_minmax(0,1fr)] md:items-center lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-14">
            <div
              className={cn(
                "relative mx-auto flex aspect-4/5 w-full max-w-[300px] items-end justify-center overflow-hidden rounded-panel md:max-w-none",
                doctor.photoUrl
                  ? "border border-line bg-white shadow-card"
                  : cn("bg-linear-to-b", accent.photo),
              )}
            >
              {doctor.photoUrl ? (
                <Image
                  src={doctor.photoUrl}
                  alt={doctor.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 360px, 300px"
                  className="object-cover object-top"
                />
              ) : (
                // TODO(content): portrait from the hospital (CONTENT.md §12)
                <svg
                  aria-hidden
                  viewBox="0 0 182 184"
                  className="w-3/4 fill-white/80"
                >
                  <circle cx="91" cy="42" r="42" />
                  <path d="M0 184C0 130 40 87 91 87s91 43 91 97Z" />
                </svg>
              )}
            </div>
            <div>
              <p className={cn("text-label uppercase", accent.label)}>
                {department?.name}
              </p>
              <h1 className="mt-2 text-display">{doctor.name}</h1>
              <p className="mt-2 font-heading text-[17px] font-semibold text-navy-900">
                {doctor.role}
              </p>
              {doctor.shortBio && (
                <p className="mt-4 max-w-[600px] text-ink/85 lg:text-[17px]">
                  {doctor.shortBio}
                </p>
              )}
              {doctor.experienceYears && doctor.stats.length === 0 && (
                <p className="mt-3 text-[15px]">
                  {doctor.experienceYears}+ years&apos; experience
                </p>
              )}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  href={bookHref}
                  variant={accent.button}
                  icon={CalendarCheck}
                >
                  Book Appointment
                </Button>
                <Button
                  href={telHref(settings.phone)}
                  variant="outline"
                  icon={Phone}
                >
                  {settings.phone}
                </Button>
                {doctor.externalUrl && (
                  <Button
                    href={doctor.externalUrl}
                    target="_blank"
                    rel="noopener"
                    variant="outline"
                    iconEnd={ExternalLink}
                  >
                    {externalHost}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-6 section-y lg:grid-cols-2">
        {doctor.stats.length > 0 && (
          <Card className="p-5 md:p-7 lg:col-span-2">
            <h2 className="text-card-title">Experience</h2>
            <p className="mt-1 text-sm text-muted">
              {doctor.name}&apos;s own figures
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
              {doctor.stats.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-col-reverse justify-end rounded-tile bg-sky p-4"
                >
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd
                    className={cn(
                      "font-heading text-[26px] font-extrabold",
                      accent.label,
                    )}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        )}

        {doctor.qualifications.length > 0 ? (
          <Card className="p-5 md:p-7">
            <div className="flex items-center gap-3">
              <IconTile
                icon={GraduationCap}
                tone={doctor.department}
                size="sm"
              />
              <h2 className="text-card-title">Qualifications</h2>
            </div>
            <ul className="mt-4 grid list-disc gap-1.5 pl-5">
              {doctor.qualifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ) : (
          <div className="empty:hidden lg:col-span-2">
            <DevNote>
              TODO(content): qualifications for {doctor.name} (CONTENT.md §3)
            </DevNote>
          </div>
        )}

        <Card className="p-5 md:p-7">
          <div className="flex items-center gap-3">
            <IconTile icon={Clock3} tone={doctor.department} size="sm" />
            <h2 className="text-card-title">OPD timings</h2>
          </div>
          {doctor.opdNote && <p className="mt-4">{doctor.opdNote}</p>}
          <dl className="mt-4 grid gap-1.5 text-[15px]">
            {settings.opdHours.map((hours) => (
              <div key={hours.days}>
                <dt className="sr-only">{hours.days}</dt>
                <dd>{formatHours(hours)}</dd>
              </div>
            ))}
            <div>
              <dt className="sr-only">Sun</dt>
              <dd className="text-muted">Sunday closed</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm text-muted">
            Hospital OPD hours. Call to check when {doctor.name} is available.
          </p>
        </Card>

        {doctor.specialities.length > 0 && (
          <Card className="p-5 md:p-7">
            <div className="flex items-center gap-3">
              <IconTile icon={Stethoscope} tone={doctor.department} size="sm" />
              <h2 className="text-card-title">Specialities</h2>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {doctor.specialities.map((item) => (
                <li
                  key={item}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[14px] font-semibold",
                    accent.pill,
                  )}
                >
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {awards.length > 0 && (
          <Card className="p-5 md:p-7">
            <div className="flex items-center gap-3">
              <IconTile icon={Award} tone="award" size="sm" />
              <h2 className="text-card-title">Awards</h2>
            </div>
            <ul className="mt-4 grid gap-3">
              {awards.map((award) => (
                <li key={award.slug}>
                  <p className="font-semibold text-navy-900">{award.title}</p>
                  {award.description && (
                    <p className="text-sm text-muted">{award.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      {department && services.length > 0 && (
        <section className="bg-sky">
          <div className="container-page section-y">
            <h2 className="text-h3">{department.shortName} services</h2>
            <ServiceChips
              department={doctor.department}
              className="mt-6 lg:grid-cols-3"
              services={services.map((service) => ({
                title: service.title,
                href: `/${department.slug}/${service.slug}`,
                icon: icons[service.icon],
              }))}
            />
          </div>
        </section>
      )}

      <div className="pt-14 md:pt-24">
        <CtaBand department={doctor.department} bookHref={bookHref} />
      </div>
    </>
  );
}
