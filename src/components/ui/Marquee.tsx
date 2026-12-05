import { cn } from "@/lib/utils";

/**
 * Infinite horizontal ticker. Items are rendered twice so the CSS
 * keyframe (-50%) loops seamlessly. Pure CSS = no JS cost.
 */
export function Marquee({
  items,
  className,
  slow,
  outline,
}: {
  items: string[];
  className?: string;
  slow?: boolean;
  outline?: boolean;
}) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className={cn("whitespace-nowrap px-6 sm:px-10", outline && "text-outline")}>{t}</span>
          <span className="text-accent">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("marquee overflow-hidden", className)}>
      <div className={cn("marquee-track flex w-max", slow ? "animate-marquee-slow" : "animate-marquee")}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
