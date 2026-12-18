import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { accents } from "@/lib/department";

const tones = {
  eye: accents.eye.tile,
  maternity: accents.maternity.tile,
  "eye-solid": accents.eye.tileSolid,
  "maternity-solid": accents.maternity.tileSolid,
  glass: "bg-white/15 text-white",
  award: "bg-award-bg text-award",
  nabh: "bg-nabh-bg text-nabh",
};

const sizes = {
  sm: "size-[46px] rounded-tile [&>svg]:size-[21px]",
  md: "size-[52px] rounded-tile [&>svg]:size-6",
  lg: "size-16 rounded-card [&>svg]:size-[30px]",
};

type IconTileProps = {
  icon: LucideIcon;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
  className?: string;
};

export function IconTile({
  icon: Icon,
  tone = "eye",
  size = "md",
  className,
}: IconTileProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center",
        tones[tone],
        sizes[size],
        className,
      )}
    >
      <Icon />
    </span>
  );
}
