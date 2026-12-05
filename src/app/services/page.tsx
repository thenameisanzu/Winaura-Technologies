import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export const metadata = pageMeta("/services");

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Digital capabilities for *modern* business."
        text="Whether you need a new website, stronger marketing, a clearer brand identity or more efficient workflows, we help you identify the right services and shape a practical way forward. You can engage our services individually or combine them to meet your requirements."
      />

      <Section className="!pt-6">
        <div className="container-x">
          <ul className="border-t border-bone/10">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} y={20}>
                <li className="border-b border-bone/10">
                  <Link href={`/services/${s.slug}`} className="group relative grid gap-6 py-10 transition-colors duration-500 hover:bg-bone/[0.03] sm:px-4 lg:grid-cols-12 lg:gap-10 lg:py-14">
                    <span className="font-display text-sm tabular-nums text-bone/40 lg:col-span-1 lg:pt-3">{s.index}</span>

                    <div className="lg:col-span-6">
                      <ServiceIcon name={s.icon} className="mb-5 h-8 w-8 text-accent" />
                      <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-2">
                        {s.title}
                      </h2>
                      <p className="mt-4 max-w-lg text-bone/60">{s.headline}</p>
                    </div>

                    <div className="lg:col-span-4">
                      <ul className="flex flex-wrap gap-2">
                        {s.items.slice(0, 4).map((it) => (
                          <li key={it.title} className="rounded-full border border-bone/15 px-3 py-1.5 text-xs text-bone/65">{it.title}</li>
                        ))}
                        {s.items.length > 4 && <li className="rounded-full px-3 py-1.5 text-xs text-accent">+{s.items.length - 4} more</li>}
                      </ul>
                    </div>

                    <span className="absolute right-0 top-10 grid h-12 w-12 place-items-center rounded-full border border-bone/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink sm:right-4 lg:static lg:col-span-1 lg:justify-self-end">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
