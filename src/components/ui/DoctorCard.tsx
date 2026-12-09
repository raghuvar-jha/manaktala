import Image from "next/image";
import { cn } from "@/lib/cn";
import { accents, type Department } from "@/lib/department";
import { Button } from "./Button";
import { Card } from "./Card";

type DoctorCardProps = {
  department: Department;
  name: string;
  /** e.g. "Ophthalmology" */
  departmentLabel: string;
  role: string;
  /** Short pill over the photo, e.g. "Eye Care OPD" */
  status?: string;
  /** Personal figures. Only Dr. Karan has any. */
  stats?: { label: string; value: string }[];
  photoUrl?: string;
  profileHref: string;
  bookHref: string;
  id?: string;
  className?: string;
};

export function DoctorCard({
  department,
  name,
  departmentLabel,
  role,
  status,
  stats = [],
  photoUrl,
  profileHref,
  bookHref,
  id,
  className,
}: DoctorCardProps) {
  const accent = accents[department];
  return (
    <Card id={id} className={cn("flex flex-col overflow-hidden", className)}>
      <div
        className={cn(
          "relative flex h-[260px] items-end justify-center",
          // Portraits are cut out on white; the tint stays until one exists.
          photoUrl ? "bg-white" : cn("bg-linear-to-b", accent.photo),
        )}
      >
        {photoUrl ? (
          <Image
            src={photoUrl}
            alt={name}
            fill
            sizes="(min-width: 1024px) 304px, (min-width: 640px) 50vw, 85vw"
            className="object-cover object-top"
          />
        ) : (
          <svg
            aria-hidden
            viewBox="0 0 182 184"
            className="w-[182px] fill-white/80"
          >
            <circle cx="91" cy="42" r="42" />
            <path d="M0 184C0 130 40 87 91 87s91 43 91 97Z" />
          </svg>
        )}
        {status && (
          <span className="absolute top-3.5 left-3.5 inline-flex h-[29px] items-center gap-2 rounded-full border border-line bg-white px-3 text-xs font-semibold text-navy-900">
            {status}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-[22px]">
        <p className={cn("text-label uppercase", accent.label)}>
          {departmentLabel}
        </p>
        <h3 className="mt-1.5 text-[19px]">{name}</h3>
        <p className="mt-1 text-[13.5px] text-muted">{role}</p>
        {stats.length > 0 && (
          <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-line pt-4">
            {stats.map(({ label, value }) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="text-xs leading-snug text-muted">{label}</dt>
                <dd
                  className={cn(
                    "font-heading text-[17px] leading-snug font-bold",
                    accent.label,
                  )}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
          <Button
            href={profileHref}
            variant="outline"
            size="sm"
            aria-label={`Profile of ${name}`}
          >
            Profile
          </Button>
          <Button
            href={bookHref}
            variant={accent.button}
            size="sm"
            aria-label={`Book with ${name}`}
          >
            Book
          </Button>
        </div>
      </div>
    </Card>
  );
}
