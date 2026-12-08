import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const controlStyles =
  "h-12 w-full min-w-0 rounded-input border border-line bg-white px-4 text-base text-navy-900 placeholder:text-muted aria-invalid:border-rose-500 disabled:opacity-50";

type InputProps = ComponentProps<"input"> & { label: string };

export function Input({ label, className, ...props }: InputProps) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm font-medium text-navy-900">
        {label}
      </span>
      <input {...props} className={controlStyles} />
    </label>
  );
}
