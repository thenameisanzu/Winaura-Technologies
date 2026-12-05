import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

/**
 * "What we do" – six large editorial cells on a light background.
 * Each cell inverts to dark on hover/tap and links to its detail page.
 */
export function ServicesGrid() {
  return (
    <Section tone="light">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <Reveal><p className="eyebrow">What we do</p></Reveal>
            <Words text="Six capabilities. *One* partner." className="h-lg mt-6 max-w-3xl" />
          </div>
          <Reveal delay={0.15}>
            <p className="lead max-w-md">
              Engage our services individually or combine them to meet your requirements.
            </p>
          </Reveal>
        </div>

        <div className="grid border-l border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08} y={24} className="border-b border-r border-ink/15">
              <Link
                href={`/services/${s.slug}`}
                className="group relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden p-7 transition-colors duration-500 hover:bg-ink hover:text-bone sm:min-h-[340px] sm:p-9"
              >
                {/* accent wash that rises on hover */}
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-accent/25 to-transparent transition-all duration-700 group-hover:h-full" />
                <div className="relative flex items-start justify-between">
                  <span className="font-display text-sm tabular-nums opacity-50">{s.index}</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="relative">
                  <ServiceIcon name={s.icon} className="mb-6 h-9 w-9 text-accent" />
                  <h3 className="font-display text-2xl font-medium leading-tight tracking-tight sm:text-[1.7rem]">{s.short}</h3>
                  <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed opacity-65">{s.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
