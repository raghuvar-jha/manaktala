import type { ReactNode } from "react";
import {
  Clock3,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { telHref, whatsappHref } from "@/lib/contact";
import { Button } from "./Button";
import { IconTile } from "./IconTile";
import { Tag } from "./Tag";

type VisitUsProps = {
  title: string;
  address: string;
  hours: { days: string; time: string }[];
  phone: string;
  email?: string | null;
  /** Hidden until the hospital confirms a number. */
  whatsapp?: string | null;
  directionsHref: string;
  map: ReactNode;
  /** Shown above the map */
  photo?: ReactNode;
  className?: string;
};

const textLink =
  "inline-flex min-h-12 items-center break-all hover:text-blue-600 lg:min-h-0";

export function VisitUs({
  title,
  address,
  hours,
  phone,
  email,
  whatsapp,
  directionsHref,
  map,
  photo,
  className,
}: VisitUsProps) {
  return (
    <div
      className={cn(
        "grid overflow-hidden rounded-band border border-line bg-white shadow-card lg:grid-cols-[594fr_686fr]",
        className,
      )}
    >
      <div className="p-5 sm:p-8 lg:p-12">
        <Tag icon={MapPin}>Visit Us</Tag>
        <h2 className="mt-5 lg:text-[34px]">{title}</h2>
        <div className="mt-6 divide-y divide-line lg:mt-8">
          <Row icon={MapPin} title="Address">
            <address className="not-italic">{address}</address>
          </Row>
          <Row icon={Clock3} title="OPD Timings">
            <table className="text-left">
              <tbody>
                {hours.map(({ days, time }) => (
                  <tr key={days}>
                    <th scope="row" className="pr-6 font-normal sm:pr-10">
                      {days}
                    </th>
                    <td>{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Row>
          <Row icon={Phone} title={email ? "Phone & Email" : "Phone"}>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
              <a href={telHref(phone)} className={textLink}>
                {phone}
              </a>
              {email && (
                <a href={`mailto:${email}`} className={textLink}>
                  {email}
                </a>
              )}
            </div>
          </Row>
        </div>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <Button href={directionsHref} icon={Navigation}>
            Get Directions
          </Button>
          {whatsapp && (
            <Button
              href={whatsappHref(whatsapp)}
              variant="outline"
              icon={MessageCircle}
            >
              WhatsApp
            </Button>
          )}
        </div>
      </div>
      <div className="flex flex-col">
        {photo}
        <div className="relative aspect-4/3 bg-blue-50 lg:aspect-auto lg:min-h-80 lg:flex-1">
          {map}
        </div>
      </div>
    </div>
  );
}

type RowProps = { icon: LucideIcon; title: string; children: ReactNode };

function Row({ icon, title, children }: RowProps) {
  return (
    <div className="flex gap-4 py-5 first:pt-0">
      <IconTile icon={icon} size="sm" className="text-ink" />
      <div className="min-w-0 text-[15px]">
        <h3 className="text-base">{title}</h3>
        {children}
      </div>
    </div>
  );
}
