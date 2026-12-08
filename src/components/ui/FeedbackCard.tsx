import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { IconTile } from "./IconTile";

type FeedbackCardProps = { href: string; className?: string };

export function FeedbackCard({ href, className }: FeedbackCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-start rounded-card bg-navy-900 p-5 text-white shadow-card md:p-7",
        className,
      )}
    >
      <IconTile icon={MessageCircle} tone="glass" />
      <h3 className="mt-5 text-card-title text-white">Share your experience</h3>
      <p className="mt-2 text-[15px] text-white/80">
        Visited us recently? Tell us how it went.
      </p>
      <div className="mt-auto w-full pt-6">
        <Button href={href} variant="white" className="w-full sm:w-auto">
          Give feedback
        </Button>
      </div>
    </div>
  );
}
