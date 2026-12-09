import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { telHref } from "@/lib/contact";
import { getSettings } from "@/lib/queries";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Medical and website disclaimer for ${SITE_NAME}.`,
  alternates: { canonical: "/disclaimer" },
};

export default async function DisclaimerPage() {
  const { phone } = await getSettings();
  return (
    <LegalPage title="Disclaimer" href="/disclaimer">
      <section>
        <h2>General information only</h2>
        <p>
          The information on this website is for general information. It is not
          medical advice and does not replace a consultation with a doctor.
          Treatment depends on each patient&apos;s condition, and results vary
          from person to person.
        </p>
      </section>

      <section>
        <h2>Emergencies</h2>
        <p>
          Don&apos;t use this website&apos;s forms in an emergency. Call 112 or
          go to the nearest emergency department.
        </p>
      </section>

      <section>
        <h2>Appointment requests</h2>
        <p>
          Sending a request through this website does not book an appointment.
          Our team will call you to confirm a time. If you don&apos;t hear from
          us, please call{" "}
          <a
            href={telHref(phone)}
            className="font-semibold text-blue-600 underline"
          >
            {phone}
          </a>
          .
        </p>
      </section>

      <section>
        <h2>Doctors&apos; figures</h2>
        <p>
          Figures shown on a doctor&apos;s card or profile, such as numbers of
          surgeries, are that doctor&apos;s own figures, not totals for the
          hospital.
        </p>
      </section>

      <section>
        <h2>Other websites</h2>
        <p>
          Links to other websites, such as a doctor&apos;s personal website, are
          for convenience. We are not responsible for their content.
        </p>
      </section>
    </LegalPage>
  );
}
