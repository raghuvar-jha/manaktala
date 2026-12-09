import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { accents, type Department } from "@/lib/department";

type FaqListProps = {
  department: Department;
  faqs: { question: string; answer: string }[];
  className?: string;
};

/** Native disclosure widgets: keyboard and screen reader support for free. */
export function FaqList({ department, faqs, className }: FaqListProps) {
  return (
    <div
      className={cn(
        "divide-y divide-line rounded-card border border-line bg-white",
        className,
      )}
    >
      {faqs.map(({ question, answer }) => (
        <details key={question} className="group px-5">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-heading font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
            {question}
            <ChevronDown
              aria-hidden
              className={cn(
                "size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none",
                accents[department].icon,
              )}
            />
          </summary>
          <p className="pb-5 text-[15px]">{answer}</p>
        </details>
      ))}
    </div>
  );
}
