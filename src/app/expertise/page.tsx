import { pageMeta } from "@/lib/seo";
import { EXPERTISE } from "@/data/content";
import { SITE } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = pageMeta("/expertise");

// Grouped capabilities (not an undifferentiated logo wall – per content brief)
export default function ExpertisePage() {
  return (
    <>
      <PageHero eyebrow="Expertise & technology" title="The technologies behind our *digital* solutions." text={EXPERTISE.intro} />

      <Section className="!pt-4">
        <div className="container-x">
          {EXPERTISE.groups.map((g, i) => (
            <Reveal key={g.title} y={24}>
              <div className="grid gap-8 border-t border-bone/10 py-12 lg:grid-cols-12 lg:py-16">
                <div className="lg:col-span-5">
                  <span className="text-xs tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-4 font-display text-[clamp(1.7rem,3.2vw,2.6rem)] font-medium leading-[1.05] tracking-tight">{g.title}</h2>
                  <p className="mt-4 max-w-sm text-bone/60">{g.text}</p>
                </div>
                <ul className="flex flex-wrap content-start gap-3 lg:col-span-7">
                  {g.items.map((it) => (
                    <li key={it} className="rounded-full border border-bone/15 px-5 py-3 font-display text-lg tracking-tight transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-ink sm:text-xl">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="light">
        <div className="container-x text-center">
          <Reveal><p className="eyebrow justify-center">{EXPERTISE.purposeTitle}</p></Reveal>
          <Words text={EXPERTISE.purpose} className="mx-auto mt-8 max-w-4xl font-display text-[clamp(1.7rem,3.8vw,3.2rem)] font-medium leading-[1.15] tracking-[-0.025em]" />
          <Reveal delay={0.2}><p className="mt-10 font-serif text-xl italic text-ink/60 sm:text-2xl">{SITE.name} — {SITE.strapline}</p></Reveal>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
