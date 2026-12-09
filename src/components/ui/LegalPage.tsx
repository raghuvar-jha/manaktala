import type { ReactNode } from "react";
import { FileClock } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { crumbsTo, PageHeader } from "./PageHeader";

type LegalPageProps = {
  title: string;
  href: string;
  children: ReactNode;
};

/** Privacy policy and disclaimer. Drafts until the hospital approves them. */
export function LegalPage({ title, href, children }: LegalPageProps) {
  const crumbs = crumbsTo(title, href);
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd(crumbs)]} />
      <PageHeader crumbs={crumbs} title={title} />
      <div className="container-page section-y">
        <div className="mx-auto max-w-[760px]">
          {/* TODO(content): remove once the hospital approves (CONTENT.md §12) */}
          <p
            role="note"
            className="flex items-start gap-3 rounded-card border border-award/40 bg-award-bg p-4 text-[15px] text-navy-900"
          >
            <FileClock
              aria-hidden
              className="mt-0.5 size-5 shrink-0 text-award"
            />
            <span>
              <strong>Pending hospital approval.</strong> This text is a draft
              and may change.
            </span>
          </p>
          <div className="mt-10 grid gap-8 text-[16px] [&_h2]:text-h3 [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
