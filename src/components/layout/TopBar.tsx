import { Clock3, Mail, MapPin, PhoneCall } from "lucide-react";
import { formatHours, shortAddress, telHref } from "@/lib/contact";
import { getSettings } from "@/lib/queries";

const item = "flex items-center gap-2 whitespace-nowrap";
const icon = "size-[15px] shrink-0 text-blue-300";

export async function TopBar() {
  const settings = await getSettings();
  return (
    <div className="hidden bg-navy-900 text-[13px] text-white/80 [--focus-ring:var(--color-white)] lg:block">
      <div className="container-page flex h-[42px] items-center justify-between gap-6">
        <ul className="flex items-center gap-6">
          <li className={item}>
            <MapPin aria-hidden className={icon} />
            {shortAddress(settings.address)}
          </li>
          <li className={item}>
            <Clock3 aria-hidden className={icon} />
            {settings.opdHours.map(formatHours).join(" · ")}
          </li>

          {/* No room for it beside the helpline below xl */}
          {settings.email && (
            <li className="hidden xl:block">
              <a
                href={`mailto:${settings.email}`}
                className={`${item} hover:text-white`}
              >
                <Mail aria-hidden className={icon} />
                {settings.email}
              </a>
            </li>
          )}
        </ul>
        <a
          href={telHref(settings.phone)}
          className="flex h-[30px] items-center gap-2 rounded-full bg-rose-600 px-3 font-semibold whitespace-nowrap text-white"
        >
          <PhoneCall aria-hidden className="size-[15px]" />
          Helpline: {settings.phone}
        </a>
      </div>
    </div>
  );
}
