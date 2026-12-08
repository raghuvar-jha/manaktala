import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { accents, type Department } from "@/lib/department";

type TagProps = {
  icon?: LucideIcon;
  department?: Department;
  children: ReactNode;
  className?: string;
};

export function Tag({
  icon: Icon,
  department = "eye",
  children,
  className,
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-full px-3.5 text-[13px] font-semibold",
        accents[department].pill,
        className,
      )}
    >
      {Icon && <Icon aria-hidden className="size-[15px]" />}
      {children}
    </span>
  );
}
