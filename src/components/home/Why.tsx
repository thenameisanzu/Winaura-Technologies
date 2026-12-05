import { WHY } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";

/** "Why Winaura" – sticky heading on the left, five hover-reactive rows on the right. */
export function Why() {
  return (
    <Section>
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal><p className="eyebrow">Why Winaura</p></Reveal>
            <Words text="Thinking that starts with *your* business." className="h-lg mt-6" />
            <Reveal delay={0.2}>
              <p className="lead mt-6 max-w-md">
                Every business has different goals, audiences and challenges. We begin by understanding what you want to achieve.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={0.05}>
              <li className="group relative grid grid-cols-[4rem_1fr] gap-x-4 border-t border-bone/10 py-8 transition-colors duration-500 last:border-b hover:border-accent sm:grid-cols-[8.5rem_1fr] sm:gap-x-6 sm:py-10">
                <span className="font-display text-5xl font-medium text-outline transition-all duration-500 group-hover:text-accent group-hover:[-webkit-text-stroke:0] sm:text-7xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="self-center">
                  <h3 className="font-display text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">{w.title}</h3>
                  <p className="mt-2 max-w-md text-bone/60">{w.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
