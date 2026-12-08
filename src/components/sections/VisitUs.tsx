import { Reveal } from "@/components/motion/Reveal";
import { VisitUs as VisitUsPanel } from "@/components/ui/VisitUs";
import {
  directionsHref,
  formatTime,
  fullAddress,
  mapEmbedSrc,
} from "@/lib/contact";
import { getSettings } from "@/lib/queries";
import { SITE_NAME } from "@/lib/site";

export async function VisitUs() {
  const { address, phone, email, whatsapp, opdHours, mapUrl } =
    await getSettings();
  return (
    <section className="container-page pb-14 md:pb-24">
      <Reveal>
        <VisitUsPanel
          title="Hospital location & timings"
          address={fullAddress(address)}
          hours={[
            ...opdHours.map(({ days, open, close }) => ({
              days,
              time: `${formatTime(open)} – ${formatTime(close)}`,
            })),
            { days: "Sun", time: "Closed" },
          ]}
          phone={phone}
          email={email}
          whatsapp={whatsapp}
          directionsHref={mapUrl ?? directionsHref(address)}
          map={
            <iframe
              src={mapEmbedSrc(address)}
              title={`Map showing ${SITE_NAME}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full"
            />
          }
        />
      </Reveal>
    </section>
  );
}
