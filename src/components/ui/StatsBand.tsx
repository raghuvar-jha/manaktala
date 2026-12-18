import { CountUp } from "@/components/motion/CountUp";
import { cn } from "@/lib/cn";

type StatsBandProps = {
  title: string;
  text?: string;
  stats: {
    value: number | string;
    from?: number;
    suffix?: string;
    label: string;
  }[];
  className?: string;
};

export function StatsBand({ title, text, stats, className }: StatsBandProps) {
  return (
    <div
      className={cn(
        "rounded-band bg-navy-900 p-6 text-white sm:p-8 lg:flex lg:items-center lg:px-12 lg:py-11",
        className,
      )}
    >
      <div className="lg:w-[290px] lg:shrink-0 lg:pr-6">
        <h2 className="text-h3 font-extrabold text-white">{title}</h2>
        {text && <p className="mt-2 text-sm text-white/70">{text}</p>}
      </div>
      <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 lg:mt-0 lg:flex-1 lg:grid-cols-4 lg:gap-0">
        {stats.map(({ value, from, suffix, label }) => (
          <div
            key={label}
            className="flex flex-col-reverse justify-end border-l border-white/10 pl-4 lg:pl-[30px]"
          >
            <dt className="mt-1 text-sm text-white/70">{label}</dt>
            <dd className="font-heading text-stat">
              {typeof value === "number" ? (
                <CountUp value={value} from={from} />
              ) : (
                value
              )}
              {suffix && <span className="text-blue-300">{suffix}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
