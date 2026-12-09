import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { accents, type Department } from "@/lib/department";

export type ServiceLink = {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Shown under the title when given */
  description?: string;
};

type ServiceChipsProps = {
  department: Department;
  services: ServiceLink[];
  className?: string;
};

/** Links to service pages: white chips with the department's icon colour. */
export function ServiceChips({
  department,
  services,
  className,
}: ServiceChipsProps) {
  const accent = accents[department];
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-2", className)}>
      {services.map(({ title, href, icon: Icon, description }) => (
        <li key={href}>
          <Link
            href={href}
            className={cn(
              "group flex h-full min-h-[52px] items-center gap-3 rounded-tile border border-line bg-white px-4 py-2 text-navy-900 transition-colors",
              description && "items-start py-4",
              accent.chipHover,
            )}
          >
            <Icon
              aria-hidden
              className={cn(
                "size-5 shrink-0",
                description && "mt-0.5",
                accent.icon,
              )}
            />
            <span className="min-w-0 flex-1">
              <span className="block text-[14.5px] leading-snug font-semibold">
                {title}
              </span>
              {description && (
                <span className="mt-1 block text-[13.5px] leading-snug text-muted">
                  {description}
                </span>
              )}
            </span>
            {description && (
              <ArrowRight
                aria-hidden
                className={cn("mt-0.5 size-4 shrink-0", accent.icon)}
              />
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
