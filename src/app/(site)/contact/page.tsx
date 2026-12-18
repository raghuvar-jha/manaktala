import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { BuildingPhoto } from "@/components/media/BuildingPhoto";
import { VisitUs } from "@/components/sections/VisitUs";
import { Card } from "@/components/ui/Card";
import { crumbsTo, PageHeader } from "@/components/ui/PageHeader";
import { fullAddress } from "@/lib/contact";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getBookingOptions, getSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Address, phone, OPD timings and map for Manaktala Eye & Maternity Home in Arya Nagar, Meerut.",
  alternates: { canonical: "/contact" },
};

const crumbs = crumbsTo("Contact", "/contact");

export default async function ContactPage() {
  const [settings, options] = await Promise.all([
    getSettings(),
    getBookingOptions(),
  ]);
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd(crumbs)]} />
      <PageHeader
        crumbs={crumbs}
        tag="Contact"
        icon={MapPin}
        title="Contact us"
        lead={fullAddress(settings.address)}
      />
      <div className="pt-14 md:pt-24">
        <VisitUs
          photo={
            <BuildingPhoto
              sizes="(min-width: 1024px) 686px, 100vw"
              className="aspect-16/10 shrink-0"
            />
          }
        />
      </div>
      <section
        aria-labelledby="contact-form"
        className="container-page pb-14 md:pb-24"
      >
        <Card className="mx-auto max-w-[880px] p-5 md:p-8">
          <h2 id="contact-form" className="text-h3">
            Request an appointment
          </h2>
          <p className="mt-2 mb-6 text-muted">
            Send a request and our team will call you during OPD hours to
            confirm a time.
          </p>
          <AppointmentForm
            variant="page"
            source="contact"
            options={options}
            contact={{
              phone: settings.phone,
              whatsapp: settings.whatsapp,
              opdHours: settings.opdHours,
            }}
          />
        </Card>
      </section>
    </>
  );
}
