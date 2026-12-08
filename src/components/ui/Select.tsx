import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { controlStyles } from "./Input";

type SelectProps = ComponentProps<"select"> & { label: string };

export function Select({ label, className, ...props }: SelectProps) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm font-medium text-navy-900">
        {label}
      </span>
      <span className="relative block">
        <select
          {...props}
          className={cn(controlStyles, "appearance-none pr-10")}
        />
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3.5 size-[18px] -translate-y-1/2 text-muted"
        />
      </span>
    </label>
  );
}
