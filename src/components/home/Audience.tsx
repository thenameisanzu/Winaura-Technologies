import { AUDIENCES, HOME } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Marquee } from "@/components/ui/Marquee";

/** "Who we work with" – statement text + two counter-scrolling tickers. */
export function Audience() {
  return (
    <Section tone="light" className="overflow-hidden">
      <div className="container-x">
        <Reveal><p className="eyebrow">{HOME.audiencesTitle}</p></Reveal>
        <Words text="Built for ambitious teams, *wherever* they are." className="h-lg mt-6 max-w-4xl" />
        <Reveal delay={0.15}>
          <p className="lead mt-8 max-w-2xl">{HOME.audiencesText}</p>
        </Reveal>
      </div>
      <div className="mt-14 space-y-3 font-display text-4xl font-medium tracking-tight sm:text-6xl lg:mt-20 lg:text-7xl">
        <Marquee items={AUDIENCES} slow />
        <div className="[&_.marquee-track]:[animation-direction:reverse]">
          <Marquee items={[...AUDIENCES].reverse()} slow outline />
        </div>
      </div>
    </Section>
  );
}
