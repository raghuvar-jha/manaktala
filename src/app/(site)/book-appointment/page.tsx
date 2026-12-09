import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock3, MapPin, Phone } from "lucide-react";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { BookingPageForm } from "@/components/forms/BookingPageForm";
import { Button } from "@/components/ui/Button";
import { formatHours, fullAddress, telHref } from "@/lib/contact";
import { getBookingOptions, getSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request an appointment with the eye care or maternity department at Manaktala Eye & Maternity Home, Arya Nagar, Meerut. Our team calls you to confirm.",
  alternates: { canonical: "/book-appointment" },
};

export default async function BookAppointmentPage() {
  const [settings, options] = await Promise.all([
    getSettings(),
    getBookingOptions(),
  ]);
  const contact = {
    phone: settings.phone,
    whatsapp: settings.whatsapp,
    opdHours: settings.opdHours,
  };

  return (
    <div className="container-page section-y">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
        <div>
          <h1>Book an appointment</h1>
          <p className="mt-3 max-w-[560px] text-ink/85">
            Send a request and our team will call you during OPD hours to
            confirm a time.
          </p>
          <div className="mt-8 rounded-card border border-line bg-white p-5 shadow-card md:p-8">
            <Suspense
              fallback={
                <AppointmentForm
                  variant="page"
                  source="book-page"
                  options={options}
                  contact={contact}
                />
              }
            >
              <BookingPageForm options={options} contact={contact} />
            </Suspense>
          </div>
        </div>

        <aside
          aria-labelledby="call-instead"
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <div className="rounded-card border border-line bg-sky p-6">
            <h2 id="call-instead" className="text-card-title">
              Prefer to call?
            </h2>
            <Button
              href={telHref(settings.phone)}
              icon={Phone}
              className="mt-4 w-full"
            >
              {settings.phone}
            </Button>
            <dl className="mt-6 grid gap-4 text-[15px]">
              <div className="flex gap-3">
                <dt>
                  <Clock3 aria-hidden className="size-5 text-blue-500" />
                  <span className="sr-only">OPD hours</span>
                </dt>
                <dd>
                  {settings.opdHours.map((hours) => (
                    <span key={hours.days} className="block">
                      {formatHours(hours)}
                    </span>
                  ))}
                  <span className="block text-muted">Closed on Sundays</span>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt>
                  <MapPin aria-hidden className="size-5 text-blue-500" />
                  <span className="sr-only">Address</span>
                </dt>
                <dd>{fullAddress(settings.address)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
