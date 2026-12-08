import { Award, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { AwardCard } from "@/components/ui/AwardCard";
import { FeedbackCard } from "@/components/ui/FeedbackCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { getAwards, getDoctors, getTestimonials } from "@/lib/queries";

const MIN_TESTIMONIALS = 3;

const grid =
  "mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-[22px]";

/**
 * Awards plus a feedback card, until three consented testimonials are
 * published. getTestimonials() only returns consented, published ones.
 */
export async function AwardsAndFeedback() {
  const testimonials = await getTestimonials();
  return (
    <section className="container-page section-y">
      {testimonials.length >= MIN_TESTIMONIALS ? (
        <>
          <Reveal>
            <SectionHeading
              tag="Patient Stories"
              icon={MessageCircle}
              title="What our patients say"
            />
          </Reveal>
          <Reveal className={grid}>
            {testimonials.slice(0, 3).map((testimonial, i) => (
              <TestimonialCard
                key={i}
                department={testimonial.department}
                name={testimonial.name}
                treatment={testimonial.treatment}
                rating={testimonial.rating}
                quote={testimonial.quote}
              />
            ))}
          </Reveal>
        </>
      ) : (
        <Awards />
      )}
    </section>
  );
}

async function Awards() {
  const [awards, doctors] = await Promise.all([getAwards(), getDoctors()]);
  return (
    <>
      <Reveal>
        <SectionHeading
          tag="Awards & Feedback"
          icon={Award}
          title="Recognition and your feedback"
        />
      </Reveal>
      <Reveal className={grid}>
        {awards.slice(0, 2).map((award) => {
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
        <FeedbackCard
          href="/faqs#feedback"
          className="md:col-span-2 lg:col-span-1"
        />
      </Reveal>
    </>
  );
}
