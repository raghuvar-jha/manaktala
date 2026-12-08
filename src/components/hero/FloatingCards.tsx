import type { ReactNode } from "react";
import { Baby, Hospital } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";

const tile =
  "size-8 rounded-input lg:size-11 lg:rounded-button [&>svg]:size-[18px] lg:[&>svg]:size-[21px]";

/** Place inside a relative container, over the illustration. */
export function FloatingCards() {
  return (
    <>
      <FloatingCard
        title="Dr. Karan Bhatia"
        text="Eye OPD Mon–Sat"
        className="-top-4 -left-2 lg:top-[8%] lg:-left-5 xl:-left-12"
      >
        <Avatar
          name="Dr. Karan Bhatia"
          department="eye"
          className="size-8 text-xs lg:size-11 lg:text-sm"
        />
      </FloatingCard>
      <FloatingCard
        title="Since 2000"
        text="25+ years of care"
        className="top-[38%] -right-2 lg:-right-6"
        floatClassName="[animation-delay:-2s]"
      >
        <IconTile icon={Hospital} className={tile} />
      </FloatingCard>
      <FloatingCard
        title="Safe & gentle deliveries"
        text="Prenatal to postnatal care"
        className="-bottom-4 -left-2 lg:bottom-[21%] lg:-left-5 xl:-left-8"
        floatClassName="[animation-delay:-4s]"
      >
        <IconTile icon={Baby} tone="maternity" className={tile} />
      </FloatingCard>
    </>
  );
}

type FloatingCardProps = {
  title: string;
  text: string;
  className: string;
  floatClassName?: string;
  children: ReactNode;
};

function FloatingCard({
  title,
  text,
  className,
  floatClassName,
  children,
}: FloatingCardProps) {
  // GSAP moves the outer element and the CSS float the inner one.
  return (
    <div data-hero="card" className={cn("absolute", className)}>
      <div
        className={cn(
          "flex items-center gap-2 rounded-tile bg-white py-2 pr-3 pl-2 shadow-float motion-safe:animate-float lg:gap-3 lg:rounded-card lg:p-3.5 lg:pr-4",
          floatClassName,
        )}
      >
        {children}
        <div className="leading-snug whitespace-nowrap">
          <p className="font-heading text-[13px] font-bold text-navy-900 lg:text-[15.5px]">
            {title}
          </p>
          <p className="text-[11.5px] text-muted lg:text-[13px]">{text}</p>
        </div>
      </div>
    </div>
  );
}
