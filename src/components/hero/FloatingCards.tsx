import type { ReactNode } from "react";
import { Baby, BadgeCheck } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";

const tile = "size-11 rounded-button [&>svg]:size-[22px]";

/**
 * Place inside a relative container, over the hero photo. Below lg only the
 * NABH card shows, as a pill.
 */
export function FloatingCards() {
  return (
    <>
      <FloatingCard
        title="Dr. Karan Bhatia"
        text={
          <>
            <span
              aria-hidden
              className="mr-2 ml-1 inline-block size-2 rounded-full bg-green ring-4 ring-green/15"
            />
            Eye OPD · Mon–Sat
          </>
        }
        className="-top-6 -left-5 hidden lg:block xl:top-[46px] xl:-left-[50px]"
      >
        <Avatar
          name="Dr. Karan Bhatia"
          department="eye"
          className="size-11 text-sm"
        />
      </FloatingCard>

      <div
        data-hero="card"
        className="absolute top-3 right-3 flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 font-heading text-[13px] font-bold text-navy-900 shadow-float lg:hidden"
      >
        <BadgeCheck aria-hidden className="size-4 text-nabh" />
        NABH Accredited
      </div>
      <FloatingCard
        title="NABH Accredited"
        text="Quality & patient safety"
        className="top-[210px] -right-6 hidden lg:block"
        floatClassName="[animation-delay:-2s]"
      >
        <IconTile icon={BadgeCheck} tone="nabh" className={tile} />
      </FloatingCard>

      <FloatingCard
        title="Safe & gentle deliveries"
        text="Prenatal to postnatal care"
        className="-right-6 -bottom-10 hidden lg:block xl:bottom-24"
        floatClassName="[animation-delay:-4s]"
      >
        <IconTile icon={Baby} tone="maternity" className={tile} />
      </FloatingCard>
    </>
  );
}

type FloatingCardProps = {
  title: string;
  text: ReactNode;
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
          "flex items-center gap-3 rounded-card bg-white px-4 py-3.5 shadow-float motion-safe:animate-float",
          floatClassName,
        )}
      >
        {children}
        <div className="leading-snug whitespace-nowrap">
          <p className="font-heading text-[15px] font-bold text-navy-900">
            {title}
          </p>
          <p className="text-[12.5px] text-muted">{text}</p>
        </div>
      </div>
    </div>
  );
}
