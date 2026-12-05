import { pageMeta } from "@/lib/seo";
import { ABOUT } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = pageMeta("/about");

export default function AboutPage() {
  const pillars = [
    { label: "Our vision", text: ABOUT.vision },
    { label: "Our mission", text: ABOUT.mission },
    { label: "Our purpose", text: ABOUT.purpose },
  ];

  return (
    <>
      <PageHero eyebrow="About us" title={ABOUT.title.replace("Creativity.", "*Creativity.*")} />

      {/* Intro copy */}
      <Section className="!pt-4">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-display text-2xl leading-snug tracking-tight sm:text-3xl">{ABOUT.intro[0]}</p>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
            <p className="lead">{ABOUT.intro[1]}</p>
          </Reveal>
        </div>
      </Section>

      {/* Practical approach – scroll-lit statement */}
      <Section className="border-y border-bone/10 bg-ink-2/50">
        <div className="container-x">
          <Reveal><p className="eyebrow">{ABOUT.practicalTitle}</p></Reveal>
          <ScrollWords
            text={ABOUT.practical}
            className="mt-10 max-w-5xl font-display text-[clamp(1.7rem,4vw,3.4rem)] font-medium leading-[1.15] tracking-[-0.025em]"
          />
        </div>
      </Section>

      {/* Vision / mission / purpose */}
      <Section>
        <div className="container-x grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.1}>
              <SpotlightCard className="card h-full">
                <div className="flex h-full min-h-[320px] flex-col justify-between p-8">
                  <p className="eyebrow">{p.label}</p>
                  <p className="font-display text-[1.6rem] font-medium leading-[1.2] tracking-tight">{p.text}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Philosophy – light statement */}
      <Section tone="light">
        <div className="container-x">
          <Reveal><p className="eyebrow">Our philosophy</p></Reveal>
          <Words text={ABOUT.philosophy} className="mt-8 max-w-5xl font-display text-[clamp(1.8rem,4.4vw,3.8rem)] font-medium leading-[1.12] tracking-[-0.03em]" />
        </div>
      </Section>

      {/* Values */}
      <Section>
        <div className="container-x">
          <Reveal><p className="eyebrow">Our values</p></Reveal>
          <Words text="What we *stand* for." className="h-lg mt-6" />
          <div className="mt-14 grid border-l border-t border-bone/10 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT.values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.08} className="border-b border-r border-bone/10">
                <div className="group h-full p-8 transition-colors duration-500 hover:bg-bone/[0.04] sm:p-10">
                  <span className="text-xs tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-10 font-display text-3xl font-medium tracking-tight">{v.title}</h3>
                  <p className="mt-3 text-bone/60">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Commitment */}
      <Section className="border-t border-bone/10">
        <div className="container-x">
          <Reveal><p className="eyebrow">Our commitment</p></Reveal>
          <div className="mt-8 space-y-1">
            {ABOUT.commitment.map((c, i) => (
              <Reveal key={c} delay={i * 0.12}>
                <p className={`h-xl ${i === 1 ? "accent-serif !font-normal" : ""}`}>{c}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
