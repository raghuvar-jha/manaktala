"use client";

import { useState } from "react";
import { Draft } from "@/components/ui/DraftNotice";
import { FaqList } from "@/components/ui/FaqList";
import { cn } from "@/lib/cn";
import type { Faq } from "@/lib/validators";

const labels: Record<Faq["department"], string> = {
  eye: "Eye Care",
  maternity: "Maternity",
  general: "General",
};

type Item = Pick<Faq, "question" | "answer" | "department" | "needsReview">;

/** FAQs with a department filter. Drafts show only in development. */
export function FaqBrowser({ faqs }: { faqs: Item[] }) {
  const [filter, setFilter] = useState<Faq["department"] | "all">("all");
  const present = (["eye", "maternity", "general"] as const).filter((key) =>
    faqs.some((faq) => faq.department === key),
  );
  const shown =
    filter === "all" ? faqs : faqs.filter((faq) => faq.department === filter);
  const accent = filter === "maternity" ? "maternity" : "eye";
  const reviewed = shown.filter((faq) => !faq.needsReview);
  const drafts = shown.filter((faq) => faq.needsReview);

  return (
    <>
      {present.length > 1 && (
        <div
          role="group"
          aria-label="Filter questions by department"
          className="flex flex-wrap gap-2"
        >
          {(["all", ...present] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={cn(
                "min-h-12 cursor-pointer rounded-full border border-line bg-white px-4 text-[14.5px] font-semibold text-navy-900 md:min-h-10",
                key === "maternity"
                  ? "aria-pressed:border-rose-500 aria-pressed:bg-rose-50 aria-pressed:text-rose-600"
                  : "aria-pressed:border-blue-500 aria-pressed:bg-blue-50 aria-pressed:text-blue-600",
              )}
            >
              {key === "all" ? "All" : labels[key]}
            </button>
          ))}
        </div>
      )}
      <div className="mt-6 grid gap-6">
        {reviewed.length > 0 && <FaqList department={accent} faqs={reviewed} />}
        {drafts.length > 0 && (
          <Draft draft>
            <FaqList department={accent} faqs={drafts} />
          </Draft>
        )}
      </div>
    </>
  );
}
