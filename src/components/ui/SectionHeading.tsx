import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Department } from "@/lib/department";
import { Tag } from "./Tag";

type SectionHeadingProps = {
  tag: string;
  icon?: LucideIcon;
  title: string;
  lead?: string;
  align?: "center" | "left";
  department?: Department;
  className?: string;
};

export function SectionHeading({
  tag,
  icon,
  title,
  lead,
  align = "center",
  department,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" && "mx-auto max-w-[680px] text-center",
        className,
      )}
    >
      <Tag icon={icon} department={department}>
        {tag}
      </Tag>
      <h2 className="mt-5">{title}</h2>
      {lead && <p className="mt-3 text-muted md:text-[16.5px]">{lead}</p>}
    </div>
  );
}
