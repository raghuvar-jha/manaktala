import type { ReactNode } from "react";
import { CalendarCheck, Phone, type LucideIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import { telHref } from "@/lib/contact";
import { accents, type Department } from "@/lib/department";
import type { Crumb } from "@/lib/jsonld";

type PageHeroProps = {
  department: Department;
  crumbs: Crumb[];
  icon: LucideIcon;
  /** Small label above the title, e.g. "Department of Ophthalmology" */
  eyebrow: string;
  title: string;
  intro: string;
  /** Pre-filled booking link */
  bookHref: string;
  phone: string;
  /** Extra line under the buttons, e.g. the lead doctor */
  children?: ReactNode;
};

/** Department-tinted header for department and service pages (DESIGN.md §8). */
export function PageHero({
  department,
  crumbs,
  icon: Icon,
  eyebrow,
  title,
  intro,
  bookHref,
  phone,
  children,
}: PageHeroProps) {
  const accent = accents[department];
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b bg-linear-to-br",
        accent.panel,
      )}
    >
      {/* Large faint icon, decoration only */}
      <Icon
        aria-hidden
        strokeWidth={1}
        className={cn(
          "absolute top-1/2 -right-16 -z-10 hidden size-[420px] -translate-y-1/2 opacity-10 lg:block",
          accent.icon,
        )}
      />
      <div className="container-page pt-6 pb-10 md:pt-8 md:pb-16 lg:pb-20">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mt-6 flex items-center gap-3.5 md:mt-10">
          <IconTile icon={Icon} tone={`${department}-solid`} />
          <p className={cn("text-label uppercase", accent.label)}>{eyebrow}</p>
        </div>
        <h1 className="mt-4 max-w-[760px] text-display">{title}</h1>
        <p className="mt-4 max-w-[640px] text-ink/85 lg:text-[17.5px]">
          {intro}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button href={bookHref} variant={accent.button} icon={CalendarCheck}>
            Book Appointment
          </Button>
          <Button href={telHref(phone)} variant="outline" icon={Phone}>
            {phone}
          </Button>
        </div>
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
