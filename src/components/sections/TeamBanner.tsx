import { ArrowRight, HeartHandshake } from "lucide-react";
import { HospitalPhoto } from "@/components/media/HospitalPhoto";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import { pickPhotos } from "@/lib/photos";
import { getPhotos } from "@/lib/queries";

/** Doesn't say who is who in the photo: the hospital hasn't confirmed it. */
export async function TeamBanner({
  heading: Heading = "h3",
  showLink = true,
  className,
}: {
  /** "h2" when no section heading comes before it */
  heading?: "h2" | "h3";
  /** The link to /doctors; off on that page itself */
  showLink?: boolean;
  className?: string;
}) {
  const [team] = pickPhotos(await getPhotos({ category: "team" }), [
    { file: "team-of-doctors.jpg" },
  ]);
  if (!team) return null;
  return (
    <div
      className={cn(
        "grid overflow-hidden rounded-panel bg-navy-900 shadow-float lg:grid-cols-[1.25fr_1fr]",
        className,
      )}
    >
      <div className="relative aspect-4/3">
        <HospitalPhoto
          photo={team.photo}
          sizes="(min-width: 1024px) 711px, 100vw"
        />
      </div>
      <div className="flex flex-col justify-center p-6 text-white/70 [--focus-ring:var(--color-white)] sm:p-8 lg:p-12">
        <Tag
          icon={HeartHandshake}
          className="self-start bg-white/10 text-blue-100"
        >
          One family, one team
        </Tag>
        <Heading className="mt-4 text-[26px] leading-[1.15] font-extrabold text-white lg:text-[32px]">
          Two generations of specialists
        </Heading>
        <p className="mt-3">
          Founded in 2000 by Dr. Anil Manaktala and Dr. Neelam Manaktala, and
          carried forward with Dr. Karan Bhatia and Dr. Ruchita Manaktala
          Bhatia.
        </p>
        {showLink && (
          <Button
            href="/doctors"
            iconEnd={ArrowRight}
            className="mt-6 sm:self-start"
          >
            Meet the team
          </Button>
        )}
      </div>
    </div>
  );
}
