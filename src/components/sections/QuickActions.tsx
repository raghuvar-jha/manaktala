import { CalendarCheck, Clock3, PhoneCall, Stethoscope } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { QuickActionCard } from "@/components/ui/QuickActionCard";
import { formatHours, telHref } from "@/lib/contact";
import { getSettings } from "@/lib/queries";

export async function QuickActions() {
  const { phone, opdHours } = await getSettings();
  return (
    <section
      aria-label="Quick actions"
      className="container-page pt-10 lg:pt-[76px]"
    >
      <Reveal className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-[22px]">
        <QuickActionCard
          solid
          icon={CalendarCheck}
          title="Book Appointment"
          text="Request a visit online."
          href="/book-appointment"
        />
        <QuickActionCard
          icon={Stethoscope}
          title="Find a Doctor"
          text="Meet our eye and maternity specialists."
          href="/doctors"
        />
        <QuickActionCard
          department="maternity"
          icon={PhoneCall}
          title="Call Helpline"
          text={phone}
          href={telHref(phone)}
        />
        <QuickActionCard
          icon={Clock3}
          title="OPD Timings"
          text={opdHours.map(formatHours).join(" · ")}
          href="/contact"
        />
      </Reveal>
    </section>
  );
}
