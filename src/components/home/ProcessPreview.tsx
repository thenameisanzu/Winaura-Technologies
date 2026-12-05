import Link from "next/link";
import { PROCESS } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Button } from "@/components/ui/Button";

/** Home version of the process: five compact steps linked by a line. */
export function ProcessPreview() {
  return (
    <Section className="bg-ink-2/60">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal><p className="eyebrow">Our approach</p></Reveal>
            <Words text="A clear, *collaborative* process." className="h-lg mt-6 max-w-3xl" />
          </div>
          <Reveal><Button href="/approach" variant="ghost">See how we work</Button></Reveal>
        </div>

        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {/* connecting line (desktop) */}
          <div aria-hidden className="absolute left-0 right-0 top-[27px] hidden h-px bg-gradient-to-r from-accent via-bone/20 to-transparent lg:block" />
          {PROCESS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.09}>
              <li className="group relative h-full">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-bone/20 bg-ink font-display text-lg transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-2xl font-medium tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-bone/60">{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
