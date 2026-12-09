import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/cn";
import type { Department } from "@/lib/department";
import type { Crumb } from "@/lib/jsonld";
import { Tag } from "./Tag";

type PageHeaderProps = {
  crumbs: Crumb[];
  tag?: string;
  icon?: LucideIcon;
  title: string;
  lead?: string;
  department?: Department;
  children?: ReactNode;
  className?: string;
};

/** Header for pages outside a department: breadcrumbs, tag, h1, lead. */
export function PageHeader({
  crumbs,
  tag,
  icon,
  title,
  lead,
  department,
  children,
  className,
}: PageHeaderProps) {
  return (
    <section className={cn("border-b border-line bg-sky", className)}>
      <div className="container-page pt-6 pb-10 md:pt-8 md:pb-14">
        <Breadcrumbs crumbs={crumbs} />
        {tag && (
          <Tag icon={icon} department={department} className="mt-6 md:mt-10">
            {tag}
          </Tag>
        )}
        <h1 className={cn("max-w-[760px] text-display", tag ? "mt-4" : "mt-6")}>
          {title}
        </h1>
        {lead && (
          <p className="mt-4 max-w-[640px] text-ink/85 lg:text-[17.5px]">
            {lead}
          </p>
        )}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}

/** Breadcrumb trail from the home page to a top-level page. */
export const crumbsTo = (label: string, href: string): Crumb[] => [
  { label: "Home", href: "/" },
  { label, href },
];
