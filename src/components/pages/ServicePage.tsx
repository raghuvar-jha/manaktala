import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarCheck, Check, Clock3, Layers, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { DoctorsGrid } from "@/components/sections/DoctorsGrid";
import { PageHero } from "@/components/sections/PageHero";
import {
  ServiceEquipment,
  serviceEquipment,
} from "@/components/sections/ServiceEquipment";
import { Button } from "@/components/ui/Button";
import { DevNote, Draft } from "@/components/ui/DraftNotice";
import { FaqList } from "@/components/ui/FaqList";
import { Prose } from "@/components/ui/Prose";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceChips } from "@/components/ui/ServiceChips";
import { cn } from "@/lib/cn";
import { formatHours, telHref } from "@/lib/contact";
import { accents, type Department } from "@/lib/department";
import { icons } from "@/lib/icons";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  medicalProcedureJsonLd,
} from "@/lib/jsonld";
import {
  getDepartment,
  getService,
  getServices,
  getSettings,
  showDrafts,
} from "@/lib/queries";
import { SITE_NAME } from "@/lib/site";
import type { Service } from "@/lib/validators";

const RELATED_LIMIT = 6;

/** For generateStaticParams */
export async function serviceParams(key: Department) {
  return (await getServices(key)).map(({ slug }) => ({ slug }));
}

export async function serviceMetadata(
  key: Department,
  slug: string,
): Promise<Metadata> {
  const [department, service] = await Promise.all([
    getDepartment(key),
    getService(key, slug),
  ]);
  if (!department || !service) return {};
  const path = `/${department.slug}/${service.slug}`;
  const title =
    service.seo?.title ?? `${service.title} in Meerut | ${SITE_NAME}`;
  const description =
    service.seo?.description ??
    `${service.shortDescription} ${department.shortName} at ${SITE_NAME}, Arya Nagar, Meerut.`;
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

/** Other services in the department, featured ones first. */
export function relatedServices(services: Service[], current: string) {
  return services
    .filter(({ slug }) => slug !== current)
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, RELATED_LIMIT);
}

/** /eye-care/[slug] and /maternity/[slug] (DESIGN.md §8) */
export async function ServicePage({
  department: key,
  slug,
}: {
  department: Department;
  slug: string;
}) {
  const [department, service, services, settings, { cards, others }] =
    await Promise.all([
      getDepartment(key),
      getService(key, slug),
      getServices(key),
      getSettings(),
      serviceEquipment(slug),
    ]);
  if (!department || !service) notFound();

  const accent = accents[key];
  const departmentPath = `/${department.slug}`;
  const path = `${departmentPath}/${service.slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: department.shortName, href: departmentPath },
    { label: service.title, href: path },
  ];
  const bookHref = `/book-appointment?department=${key}&service=${service.slug}`;
  const related = relatedServices(services, service.slug);
  const draft = service.needsReview;
  const hasEquipment = cards.length + others.length > 0;
  // Draft copy only arrives in development (lib/queries.ts).
  const hasCopy = Boolean(
    service.details.length ||
    service.whoItsFor ||
    service.whatToExpect ||
    service.faqs.length,
  );

  return (
    <>
      <JsonLd
        graph={[
          breadcrumbJsonLd(crumbs),
          medicalProcedureJsonLd(service, path),
          ...(service.faqs.length && !draft
            ? [
                faqPageJsonLd(
                  service.faqs.map(({ q, a }) => ({ question: q, answer: a })),
                ),
              ]
            : []),
        ]}
      />

      <PageHero
        department={key}
        crumbs={crumbs}
        icon={icons[service.icon]}
        eyebrow={department.name}
        title={service.title}
        intro={service.shortDescription}
        bookHref={bookHref}
        phone={settings.phone}
      />

      {(hasCopy || showDrafts()) && (
        <div className="container-page grid gap-10 section-y lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <div className="grid content-start gap-12">
            {service.details.length > 0 ? (
              <section aria-labelledby="treatments">
                <h2 id="treatments" className="text-h3">
                  What we offer
                </h2>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {service.details.map((detail) => (
                    <li
                      key={detail}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[14.5px] leading-snug font-semibold text-navy-900"
                    >
                      <Check
                        aria-hidden
                        className={cn("size-4 shrink-0", accent.icon)}
                      />
                      {detail}
                    </li>
                  ))}
                </ul>
              </section>
            ) : (
              <DevNote>
                TODO(content): no treatments for {service.title} in CONTENT.md
              </DevNote>
            )}

            {service.whoItsFor && (
              <Draft draft={draft}>
                <section aria-labelledby="who">
                  <h2 id="who" className="text-h3">
                    Who it&apos;s for
                  </h2>
                  <Prose text={service.whoItsFor} className="mt-4" />
                </section>
              </Draft>
            )}

            {!service.whatToExpect && (
              <DevNote>
                TODO(content): who it&apos;s for and what to expect, for doctor
                review
              </DevNote>
            )}

            {service.whatToExpect && (
              <Draft draft={draft}>
                <section aria-labelledby="expect">
                  <h2 id="expect" className="text-h3">
                    What to expect
                  </h2>
                  <Prose text={service.whatToExpect} className="mt-4" />
                </section>
              </Draft>
            )}

            {service.faqs.length > 0 && (
              <Draft draft={draft}>
                <section aria-labelledby="questions">
                  <h2 id="questions" className="text-h3">
                    Common questions
                  </h2>
                  <FaqList
                    department={key}
                    faqs={service.faqs.map(({ q, a }) => ({
                      question: q,
                      answer: a,
                    }))}
                    className="mt-5"
                  />
                </section>
              </Draft>
            )}
          </div>

          {/* Phones have the hero buttons and the MobileCtaBar instead. */}
          <aside
            aria-labelledby="book-service"
            className="hidden lg:sticky lg:top-28 lg:block lg:self-start"
          >
            <div
              className={cn(
                "rounded-card border bg-linear-to-br p-6",
                accent.panel,
              )}
            >
              <h2 id="book-service" className="text-card-title">
                Book {service.title}
              </h2>
              <p className="mt-2 text-[15px]">
                Send a request and our team will call you to confirm a time.
              </p>
              <Button
                href={bookHref}
                variant={accent.button}
                icon={CalendarCheck}
                className="mt-5 w-full"
              >
                Book Appointment
              </Button>
              <Button
                href={telHref(settings.phone)}
                variant="outline"
                icon={Phone}
                className="mt-2.5 w-full"
              >
                {settings.phone}
              </Button>
              <div className="mt-5 flex gap-3 text-[14.5px]">
                <Clock3
                  aria-hidden
                  className={cn("size-5 shrink-0", accent.icon)}
                />
                <p>
                  <span className="sr-only">OPD hours: </span>
                  {settings.opdHours.map((hours) => (
                    <span key={hours.days} className="block">
                      {formatHours(hours)}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}

      {hasEquipment && (
        <ServiceEquipment department={key} cards={cards} others={others} />
      )}

      <DoctorsGrid
        department={key}
        className={cn(hasCopy && !hasEquipment && "pt-0 md:pt-0")}
      />

      {related.length > 0 && (
        <section className="bg-sky">
          <div className="container-page section-y">
            <Reveal>
              <SectionHeading
                department={key}
                tag="Related Services"
                icon={Layers}
                title={`More ${department.shortName.toLowerCase()} services`}
              />
            </Reveal>
            <Reveal className="mt-10 lg:mt-14">
              <ServiceChips
                department={key}
                className="lg:grid-cols-3"
                services={related.map((item) => ({
                  title: item.title,
                  description: item.shortDescription,
                  href: `${departmentPath}/${item.slug}`,
                  icon: icons[item.icon],
                }))}
              />
            </Reveal>
          </div>
        </section>
      )}

      {/* The band has no top padding of its own; the tinted section above ends flush. */}
      <div className={cn(related.length > 0 && "pt-14 md:pt-24")}>
        <CtaBand department={key} bookHref={bookHref} />
      </div>
    </>
  );
}
