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
  /** On a navy section */
  onDark?: boolean;
  className?: string;
};

export function SectionHeading({
  tag,
  icon,
  title,
  lead,
  align = "center",
  department,
  onDark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" && "mx-auto max-w-[680px] text-center",
        className,
      )}
    >
      <Tag
        icon={icon}
        department={department}
        className={cn(onDark && "bg-white/10 text-blue-100")}
      >
        {tag}
      </Tag>
      <h2 className={cn("mt-5", onDark && "text-white")}>{title}</h2>
      {lead && (
        <p
          className={cn(
            "mt-3 md:text-[16.5px]",
            onDark ? "text-white/70" : "text-muted",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
