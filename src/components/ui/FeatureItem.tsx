import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Department } from "@/lib/department";
import { IconTile } from "./IconTile";

type FeatureItemProps = {
  icon: LucideIcon;
  title: string;
  text: string;
  department?: Department;
  className?: string;
};

export function FeatureItem({
  icon,
  title,
  text,
  department = "eye",
  className,
}: FeatureItemProps) {
  return (
    <div className={cn("flex gap-3.5", className)}>
      <IconTile icon={icon} tone={department} size="sm" />
      <div>
        <h3 className="text-base">{title}</h3>
        <p className="text-[13.5px] leading-[1.45] text-muted">{text}</p>
      </div>
    </div>
  );
}
