import type { Metadata } from "next";
import { Award } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { AwardCard } from "@/components/ui/AwardCard";
import { DevNote } from "@/components/ui/DraftNotice";
import { FeedbackCard } from "@/components/ui/FeedbackCard";
import { crumbsTo, PageHeader } from "@/components/ui/PageHeader";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getAwards, getDoctors } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Awards",
  description:
    "Awards received by the doctors of Manaktala Eye & Maternity Home, Meerut.",
  alternates: { canonical: "/awards" },
};

const crumbs = crumbsTo("Awards", "/awards");

export default async function AwardsPage() {
  const [awards, doctors] = await Promise.all([getAwards(), getDoctors()]);
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd(crumbs)]} />
      <PageHeader
        crumbs={crumbs}
        tag="Awards"
        icon={Award}
        title="Awards and recognition"
        lead="Awards received by our doctors."
      />
      <div className="container-page section-y">
        <Reveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
          {awards.map((award) => {
            const doctor = doctors.find(({ slug }) => slug === award.recipient);
            return (
              doctor && (
                <AwardCard
                  key={award.slug}
                  title={award.title}
                  description={award.description}
                  recipient={doctor}
                />
              )
            );
          })}
          <FeedbackCard href="/faqs#feedback" />
        </Reveal>
        <div className="mt-6 empty:hidden">
          <DevNote>
            TODO(content): awards for other doctors or the hospital (CONTENT.md
            §7)
          </DevNote>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
