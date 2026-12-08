import { Award } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Department } from "@/lib/department";
import { Avatar } from "./Avatar";
import { Card } from "./Card";
import { IconTile } from "./IconTile";

type AwardCardProps = {
  title: string;
  description?: string;
  recipient: { name: string; role?: string; department: Department };
  className?: string;
};

export function AwardCard({
  title,
  description,
  recipient,
  className,
}: AwardCardProps) {
  return (
    <Card className={cn("flex flex-col p-5 md:p-7", className)}>
      <IconTile icon={Award} tone="award" />
      <h3 className="mt-5 text-card-title">{title}</h3>
      {description && (
        <p className="mt-2 text-[15px] text-muted">{description}</p>
      )}
      <div className="mt-auto pt-6">
        <div className="flex items-center gap-3 border-t border-line pt-5">
          <Avatar name={recipient.name} department={recipient.department} />
          <div>
            <p className="font-heading text-[15px] leading-snug font-bold text-navy-900">
              {recipient.name}
            </p>
            {recipient.role && (
              <p className="text-[13px] leading-snug text-muted">
                {recipient.role}
              </p>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
