import Link from "next/link";
import type { ComponentProps } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-blue-500 text-white shadow-blue-btn hover:bg-blue-600",
  maternity: "bg-rose-500 text-white shadow-rose-btn hover:bg-rose-600",
  outline:
    "border border-line bg-white text-navy-900 hover:border-blue-500 hover:text-blue-600",
  white:
    "bg-white text-blue-500 hover:bg-blue-50 hover:text-blue-600 [--focus-ring:var(--color-white)]",
  glass:
    "border border-white/30 bg-white/15 text-white hover:bg-white/25 [--focus-ring:var(--color-white)]",
};

// Always 48px on mobile; the sizes differ from md up.
const sizes = {
  md: "h-12 px-6 text-[15.5px] md:h-[50px]",
  // Stays 48px on tablets, which are touch screens too.
  sm: "h-12 px-4 text-[14.5px] lg:h-[42px]",
};

type StyleProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  icon?: LucideIcon;
  iconEnd?: LucideIcon;
};

type ButtonProps = StyleProps &
  (
    | ({ href: string } & Omit<ComponentProps<"a">, "href">)
    | ({ href?: undefined } & ComponentProps<"button">)
  );

/** A link when given `href`, otherwise a button. */
export function Button({
  variant = "primary",
  size = "md",
  icon: Icon,
  iconEnd: IconEnd,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-button font-semibold whitespace-nowrap transition-colors",
    "disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {Icon && <Icon aria-hidden className="size-[18px]" />}
      {children}
      {IconEnd && <IconEnd aria-hidden className="size-[18px]" />}
    </>
  );

  if (props.href === undefined) {
    return (
      <button type="button" {...props} className={classes}>
        {content}
      </button>
    );
  }
  const LinkTag = props.href.startsWith("/") ? Link : "a";
  return (
    <LinkTag {...props} className={classes}>
      {content}
    </LinkTag>
  );
}
