import { CalendarCheck, PhoneCall } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import { telHref } from "@/lib/contact";
import { accents, type Department } from "@/lib/department";
import { getSettings } from "@/lib/queries";

type CtaBandProps = {
  /** Sets the colour and pre-selects the department in the booking form. */
  department?: Department;
  /** Defaults to the booking page, pre-filled with the department */
  bookHref?: string;
};

export async function CtaBand({ department, bookHref }: CtaBandProps = {}) {
  const { phone } = await getSettings();
  const accent = accents[department ?? "eye"];
  const href =
    bookHref ??
    (department
      ? `/book-appointment?department=${department}`
      : "/book-appointment");
  return (
    <section className="container-page pb-14 md:pb-24">
      <Reveal>
        <div
          className={cn(
            "relative isolate flex flex-col gap-7 overflow-hidden rounded-band bg-linear-to-r p-6 text-white [--focus-ring:var(--color-white)] sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-12",
            accent.band,
          )}
        >
          {/* Decorative ring */}
          <div
            aria-hidden
            className="absolute -top-20 -right-5 -z-10 size-90 rounded-full border-40 border-white/5"
          />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:gap-[30px]">
            <IconTile
              icon={CalendarCheck}
              tone="glass"
              size="lg"
              className="lg:size-[70px]"
            />
            <div>
              <h2 className="text-white lg:text-[34px]">
                Need to see a specialist?
              </h2>
              <p className="mt-2">
                Request an appointment online, or call our helpline.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button
              href={href}
              variant="white"
              icon={CalendarCheck}
              className={accent.bandButton}
            >
              Book Appointment
            </Button>
            <Button href={telHref(phone)} variant="glass" icon={PhoneCall}>
              {phone}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
