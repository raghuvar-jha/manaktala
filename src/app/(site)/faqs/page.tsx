import type { Metadata } from "next";
import { CircleHelp } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { FaqBrowser } from "@/components/faqs/FaqBrowser";
import { FeedbackForm } from "@/components/forms/FeedbackForm";
import { Card } from "@/components/ui/Card";
import { DevNote } from "@/components/ui/DraftNotice";
import { crumbsTo, PageHeader } from "@/components/ui/PageHeader";
import { telHref } from "@/lib/contact";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/jsonld";
import { getFaqs, getSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "FAQs & Feedback",
  description:
    "Questions about visiting Manaktala Eye & Maternity Home, Meerut, and a form to share your feedback.",
  alternates: { canonical: "/faqs" },
};

const crumbs = crumbsTo("FAQs", "/faqs");

export default async function FaqsPage() {
  const [faqs, { phone }] = await Promise.all([getFaqs(), getSettings()]);
  const reviewed = faqs.filter((faq) => !faq.needsReview);

  return (
    <>
      <JsonLd
        graph={[
          breadcrumbJsonLd(crumbs),
          ...(reviewed.length ? [faqPageJsonLd(reviewed)] : []),
        ]}
      />
      <PageHeader
        crumbs={crumbs}
        tag="FAQs & Feedback"
        icon={CircleHelp}
        title={
          faqs.length ? "Frequently asked questions" : "Questions & feedback"
        }
      >
        <p className="max-w-[640px] text-ink/85">
          Have a question? Call us on{" "}
          <a
            href={telHref(phone)}
            className="font-semibold whitespace-nowrap text-blue-600 underline"
          >
            {phone}
          </a>{" "}
          during OPD hours.
        </p>
      </PageHeader>

      {faqs.length > 0 ? (
        <section
          aria-label="Questions"
          className="container-page max-w-[880px] pt-14 md:pt-20"
        >
          <FaqBrowser
            faqs={faqs.map(({ question, answer, department, needsReview }) => ({
              question,
              answer,
              department,
              needsReview,
            }))}
          />
        </section>
      ) : (
        <div className="container-page pt-10 empty:hidden">
          <DevNote>
            TODO(content): FAQs for doctor review (CONTENT.md §9)
          </DevNote>
        </div>
      )}

      <section
        id="feedback"
        aria-labelledby="feedback-title"
        className="container-page section-y"
      >
        <Card className="mx-auto max-w-[880px] p-5 md:p-8">
          <h2 id="feedback-title" className="text-h3">
            Share your experience
          </h2>
          <p className="mt-2 mb-6 text-muted">
            Visited us recently? Tell us how it went.
          </p>
          <FeedbackForm />
        </Card>
      </section>
    </>
  );
}
