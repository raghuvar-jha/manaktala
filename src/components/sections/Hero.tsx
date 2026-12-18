import { CalendarCheck, ShieldCheck, Stethoscope } from "lucide-react";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { FloatingCards } from "@/components/hero/FloatingCards";
import { HeroIntro } from "@/components/hero/HeroIntro";
import { HeroPhoto } from "@/components/hero/HeroPhoto";
import { NabhBadge } from "@/components/hero/NabhBadge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import {
  getBookingOptions,
  getDoctors,
  getPhotos,
  getSettings,
} from "@/lib/queries";
import { pickPhotos } from "@/lib/photos";

export async function Hero() {
  const [doctors, { address, phone, whatsapp, opdHours }, options, photos] =
    await Promise.all([
      getDoctors(),
      getSettings(),
      getBookingOptions(),
      getPhotos({ category: "hospital" }),
    ]);
  const [building] = pickPhotos(photos, [{ file: "building-exterior.jpg" }]);
  return (
    <HeroIntro>
      <section className="overflow-x-clip bg-linear-to-b from-sky to-white">
        {/* One column in source order, then text and CTAs beside the panel. */}
        <div className="container-page grid gap-y-9 pt-8 pb-10 md:pt-12 lg:grid-cols-[1.05fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:pt-14 lg:pb-[120px] xl:grid-cols-[minmax(0,1fr)_634px] xl:gap-x-12">
          <div>
            <div data-hero="text" className="flex flex-wrap gap-2.5">
              <NabhBadge />
              <Tag icon={ShieldCheck}>Trusted in Meerut since 2000</Tag>
            </div>
            <h1
              data-hero="text"
              className="mt-5 text-display xl:max-w-[510px] xl:text-wrap"
            >
              Expert <span className="text-blue-500">Eye Care</span> &{" "}
              <span className="text-rose-500">Maternity</span> under one roof
            </h1>
            <p
              data-hero="text"
              className="mt-5 max-w-[510px] text-ink/85 lg:text-[17.5px]"
            >
              Manaktala Eye & Maternity Home is a NABH accredited, family-run
              centre that brings eye specialists and maternity care together,
              for your vision and your growing family.
            </p>
          </div>

          <div className="relative w-full max-w-[680px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-5 lg:mb-0">
            <div
              data-hero="panel"
              className="relative aspect-4/3 overflow-hidden rounded-band bg-blue-50 shadow-float lg:aspect-[634/560] lg:rounded-hero"
            >
              {building && (
                <HeroPhoto photo={building.photo} address={address} />
              )}
            </div>
            <FloatingCards />
          </div>

          <div>
            <div data-hero="text" className="flex flex-col gap-3 sm:flex-row">
              <Button href="/book-appointment" icon={CalendarCheck}>
                Book Appointment
              </Button>
              <Button href="/doctors" variant="outline" icon={Stethoscope}>
                Find a Doctor
              </Button>
            </div>
            <div
              data-hero="text"
              className="mt-7 flex items-center gap-4 lg:mt-9"
            >
              <div className="flex -space-x-1 pl-0.5">
                {doctors.map(({ slug, name, department }) => (
                  <Avatar
                    key={slug}
                    name={name}
                    department={department}
                    className="size-[38px] text-xs ring-3 ring-white"
                  />
                ))}
              </div>
              <div className="leading-snug">
                <p className="font-heading text-[15.5px] font-bold text-navy-900">
                  {doctors.length} specialist doctors
                </p>
                <p className="text-[13.5px] text-muted">
                  Eye care and maternity
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Straddles the hero's bottom edge on desktop. */}
      <div data-hero="bar" className="relative container-page lg:-mt-[49px]">
        <AppointmentForm
          variant="bar"
          source="booking-bar"
          options={options}
          contact={{ phone, whatsapp, opdHours }}
        />
      </div>
    </HeroIntro>
  );
}
