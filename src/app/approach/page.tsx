import { Check } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { APPROACH, EXPECT } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { CTABand } from "@/components/ui/CTABand";
import { ProcessSteps } from "@/components/pages/ProcessSteps";

export const metadata = pageMeta("/approach");

export default function ApproachPage() {
  return (
    <>
      <PageHero eyebrow="Our approach" title={APPROACH.title.replace("collaborative", "*collaborative*")} text={APPROACH.intro} />

      <Section className="!pt-4">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal><p className="eyebrow">Five stages</p></Reveal>
              <Words text="From first discussion to *follow-up* support." className="h-md mt-5" />
            </div>
          </div>
          <div className="lg:col-span-8"><ProcessSteps /></div>
        </div>
      </Section>

      {/* What you can expect */}
      <Section tone="light">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><p className="eyebrow">What you can expect</p></Reveal>
            <Words text="Clarity at *every* step." className="h-lg mt-6" />
          </div>
          <ul className="lg:col-span-7">
            {EXPECT.map((e, i) => (
              <Reveal key={e} delay={i * 0.05} y={18}>
                <li className="flex items-center gap-5 border-t border-ink/15 py-6 font-display text-xl tracking-tight last:border-b sm:text-2xl">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-ink"><Check className="h-4 w-4" strokeWidth={2.4} /></span>
                  {e}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="container-x mt-10"><p className="max-w-2xl text-sm text-ink/55">{APPROACH.note}</p></div>
      </Section>

      <CTABand />
    </>
  );
}
