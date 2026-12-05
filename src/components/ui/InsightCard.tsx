import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readTime, type Insight } from "@/data/insights";
import { SpotlightCard } from "./SpotlightCard";

/** Article teaser card used on Home and /insights. */
export function InsightCard({ insight, index = 0 }: { insight: Insight; index?: number }) {
  return (
    <SpotlightCard className="card h-full">
      <Link href={`/insights/${insight.slug}`} className="group flex h-full min-h-[300px] flex-col justify-between p-7 sm:p-8">
        <div className="flex items-center justify-between text-xs">
          <span className="rounded-full border border-bone/20 px-3 py-1 uppercase tracking-[0.16em] text-bone/70">{insight.tag}</span>
          <span className="tabular-nums text-bone/40">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div>
          <h3 className="font-display text-2xl font-medium leading-[1.12] tracking-tight transition-colors group-hover:text-accent sm:text-[1.65rem]">
            {insight.title}
          </h3>
          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-bone/55">{insight.body}</p>
          <div className="mt-6 flex items-center justify-between text-sm text-bone/50">
            <span>{readTime(insight.body)} min read</span>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-bone/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </SpotlightCard>
  );
}
