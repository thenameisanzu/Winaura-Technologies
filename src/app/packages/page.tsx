import { Check } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { PACKAGES } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = pageMeta("/packages");

export default function PackagesPage() {
  return (
    <>
      <PageHero eyebrow="Website development packages" title="Starting points for *every* stage." text={PACKAGES.intro} />

      <Section className="!pt-4">
        <div className="container-x">
          <div className="grid gap-5 lg:grid-cols-3">
            {PACKAGES.tiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <SpotlightCard className={`card h-full ${t.featured ? "!border-accent/60 !bg-accent/[0.07]" : ""}`}>
                  <div className="flex h-full flex-col p-8 sm:p-10">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-3xl font-medium tracking-tight">{t.name}</h2>
                      {t.featured && <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">Popular</span>}
                    </div>
                    <p className="mt-2 text-sm text-bone/55">{t.for}</p>

                    <div className="mt-8 flex items-baseline gap-2 border-y border-bone/10 py-7">
                      <span className="font-display text-5xl font-medium tracking-tight">{t.price}</span>
                      <span className="text-sm text-bone/55">{t.priceNote}</span>
                    </div>

                    <ul className="mt-8 flex-1 space-y-3.5">
                      {t.includes.map((inc) => (
                        <li key={inc} className="flex gap-3 text-[0.95rem] text-bone/75">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {inc}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-10">
                      <Button href="/contact" variant={t.featured ? "primary" : "ghost"}>Request a Quote</Button>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          {/* Notes */}
          <Reveal delay={0.1}>
            <div className="mt-12 grid gap-6 border-t border-bone/10 pt-10 text-sm leading-relaxed text-bone/55 md:grid-cols-2">
              {PACKAGES.notes.map((n) => <p key={n}>{n}</p>)}
            </div>
          </Reveal>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
