import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { accents, type Department } from "@/lib/department";
import { IconTile } from "./IconTile";

type FacilityTileProps = {
  department: Department;
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  /** Lighter gradient, used until a photo exists. */
  light?: boolean;
  className?: string;
};

export function FacilityTile({
  department,
  icon,
  title,
  subtitle,
  imageUrl,
  light = false,
  className,
}: FacilityTileProps) {
  const accent = accents[department];
  return (
    <div
      className={cn(
        "relative isolate flex min-h-60 flex-col justify-between overflow-hidden rounded-booking bg-linear-165 p-5 text-white",
        light ? accent.facilityLight : accent.facility,
        className,
      )}
    >
      {imageUrl && (
        <>
          <Image
            src={imageUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 272px, 100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-900/85 to-navy-900/10" />
        </>
      )}
      <IconTile icon={icon} tone="glass" size="sm" />
      <div className="pt-6">
        <h3 className="text-[17.5px] leading-[1.45] text-white">{title}</h3>
        {subtitle && <p className="text-[13px]">{subtitle}</p>}
      </div>
    </div>
  );
}
