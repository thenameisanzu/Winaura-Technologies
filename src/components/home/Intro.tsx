import { HOME } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { Marquee } from "@/components/ui/Marquee";
import { SERVICES } from "@/data/services";

/** Ticker of service names + the scroll-lit statement paragraph. */
export function Intro() {
  return (
    <>
      <div className="border-y border-bone/10 py-5 font-display text-2xl tracking-tight text-bone/80 sm:py-7 sm:text-4xl">
        <Marquee items={SERVICES.map((s) => s.short)} />
      </div>

      <Section className="!pb-10">
        <div className="container-x">
          <Reveal><p className="eyebrow">{HOME.shapedTitle}</p></Reveal>
          <ScrollWords
            text={HOME.shaped}
            className="mt-10 max-w-5xl font-display text-[clamp(1.7rem,4.2vw,3.6rem)] font-medium leading-[1.14] tracking-[-0.025em]"
          />
        </div>
      </Section>
    </>
  );
}
