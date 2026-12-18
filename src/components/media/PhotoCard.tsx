import { Card } from "@/components/ui/Card";
import type { PhotoItem } from "@/lib/photos";
import { HospitalPhoto } from "./HospitalPhoto";

export function PhotoCard({ photo, title, text }: PhotoItem) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-4/3 bg-blue-50">
        <HospitalPhoto photo={photo} sizes="(min-width: 1024px) 305px, 50vw" />
      </div>
      <div className="px-3 py-3 md:px-[18px] md:py-4">
        <h3 className="text-[14.5px] leading-snug md:text-base">{title}</h3>
        <p className="mt-0.5 text-[12.5px] leading-snug text-muted md:text-[13px]">
          {text}
        </p>
      </div>
    </Card>
  );
}
