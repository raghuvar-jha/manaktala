import { Quote, Star } from "lucide-react";
import { cn } from "@/lib/cn";
import { accents, type Department } from "@/lib/department";
import { Card } from "./Card";

type TestimonialCardProps = {
  department: Department;
  name: string;
  treatment?: string;
  rating: number;
  quote: string;
  className?: string;
};

export function TestimonialCard({
  department,
  name,
  treatment,
  rating,
  quote,
  className,
}: TestimonialCardProps) {
  return (
    <Card className={cn("p-5 md:p-7", className)}>
      <figure className="flex h-full flex-col">
        <div className="flex items-start justify-between">
          <div
            role="img"
            aria-label={`${rating} out of 5 stars`}
            className="flex gap-1 pt-1"
          >
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                aria-hidden
                className={cn(
                  "size-4",
                  i < rating ? "fill-award text-award" : "text-line",
                )}
              />
            ))}
          </div>
          <Quote aria-hidden className="size-8 text-blue-100" />
        </div>
        <blockquote className="mt-2 text-[15px]">{quote}</blockquote>
        <figcaption className="mt-auto pt-6">
          <div className="flex items-center gap-3 border-t border-line pt-5">
            <span
              aria-hidden
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-full font-semibold",
                accents[department].pill,
              )}
            >
              {name.charAt(0)}
            </span>
            <div>
              <p className="font-heading text-[15px] leading-snug font-bold text-navy-900">
                {name}
              </p>
              {treatment && (
                <p className="text-[13px] leading-snug text-muted">
                  {treatment}
                </p>
              )}
            </div>
          </div>
        </figcaption>
      </figure>
    </Card>
  );
}
