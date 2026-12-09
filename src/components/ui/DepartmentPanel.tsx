import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { accents, type Department } from "@/lib/department";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { IconTile } from "./IconTile";
import { ServiceChips, type ServiceLink } from "./ServiceChips";

type DepartmentPanelProps = {
  department: Department;
  icon: LucideIcon;
  name: string;
  intro: string;
  services: ServiceLink[];
  leadDoctor?: string;
  team: string;
  href: string;
  className?: string;
};

export function DepartmentPanel({
  department,
  icon,
  name,
  intro,
  services,
  leadDoctor,
  team,
  href,
  className,
}: DepartmentPanelProps) {
  const accent = accents[department];
  return (
    <article
      className={cn(
        "flex flex-col rounded-panel border bg-linear-to-br p-5 sm:p-8 lg:p-10",
        accent.panel,
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <IconTile icon={icon} tone={`${department}-solid`} size="lg" />
        <div className="min-w-0">
          <p className={cn("text-label uppercase", accent.label)}>
            Department of
          </p>
          <h3 className="mt-1 lg:text-[30px]">{name}</h3>
        </div>
      </div>
      <p className="mt-6 text-[15px]">{intro}</p>
      <ServiceChips
        department={department}
        services={services}
        className="mt-6"
      />
      <div className="mt-auto flex flex-col gap-4 pt-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        {leadDoctor && (
          <div className="flex items-center gap-2.5">
            <Avatar name={leadDoctor} department={department} />
            <div>
              <p className="font-heading text-[14.5px] leading-snug font-bold text-navy-900">
                {team}
              </p>
              <p className="text-[13.5px] leading-snug text-muted">
                Led by {leadDoctor}
              </p>
            </div>
          </div>
        )}
        <Button
          href={href}
          variant={accent.button}
          iconEnd={ArrowRight}
          aria-label={`View Department: ${name}`}
        >
          View Department
        </Button>
      </div>
    </article>
  );
}
