import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { fullAddress, telHref } from "@/lib/contact";
import { getSettings } from "@/lib/queries";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_NAME} handles the personal data you send through this website.`,
  alternates: { canonical: "/privacy-policy" },
};

// Describes what the site actually does (docs/SPEC.md §9, CLAUDE.md rule 11).
// Not legal advice: the hospital must approve it.
export default async function PrivacyPolicyPage() {
  const { phone, email, address } = await getSettings();
  const contact = (
    <>
      call{" "}
      <a
        href={telHref(phone)}
        className="font-semibold text-blue-600 underline"
      >
        {phone}
      </a>
      {email && (
        <>
          {" "}
          or email{" "}
          <a
            href={`mailto:${email}`}
            className="font-semibold text-blue-600 underline"
          >
            {email}
          </a>
        </>
      )}
    </>
  );

  return (
    <LegalPage title="Privacy Policy" href="/privacy-policy">
      <section>
        <h2>Who we are</h2>
        <p>
          {SITE_NAME}, {fullAddress(address)}. This policy covers the personal
          data you send us through this website.
        </p>
      </section>

      <section>
        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Appointment requests:</strong> your name and mobile number,
            the department, and, if you choose, a doctor, service, preferred
            date and time, email address and message.
          </li>
          <li>
            <strong>Feedback:</strong> your name and message, and, if you
            choose, your mobile number, email address, department and rating.
          </li>
          <li>
            <strong>Spam protection:</strong> a scrambled (hashed) form of your
            IP address, used briefly to limit repeated submissions. It is not
            stored with your request.
          </li>
          <li>
            <strong>Site usage:</strong> if analytics is switched on, which
            pages are visited and clicks on call, WhatsApp and directions links.
            Never the contents of a form.
          </li>
        </ul>
      </section>

      <section>
        <h2>Why we use it</h2>
        <ul>
          <li>To call you and arrange the appointment you asked for.</li>
          <li>To read and respond to your feedback.</li>
          <li>To keep the website safe from spam and misuse.</li>
          <li>To understand how the website is used and improve it.</li>
        </ul>
        <p>
          We collect it only with your consent, which you give with the checkbox
          on each form.
        </p>
      </section>

      <section>
        <h2>Health information</h2>
        <p>
          A message about pregnancy or gynaecological care is sensitive. We
          don&apos;t send the text of maternity messages, or any feedback, by
          email. Our staff read them only in the website&apos;s
          password-protected admin area. Please share only what you are
          comfortable with; you can tell the doctor the rest in person.
        </p>
      </section>

      <section>
        <h2>Who can see it</h2>
        <p>
          Our hospital staff, through the password-protected admin area. We also
          use service providers to host the website and its database, to send
          our staff notification emails and, if switched on, to measure site
          visits. They process the data only to provide these services. We
          don&apos;t sell your data.
        </p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep requests and feedback only as long as we need them for the
          purposes above. The hospital will confirm the exact period here.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023, you can
          ask to see, correct or delete your data, withdraw your consent, or
          raise a complaint. To do any of these, {contact}.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>If we change this policy, we will update this page.</p>
      </section>
    </LegalPage>
  );
}
