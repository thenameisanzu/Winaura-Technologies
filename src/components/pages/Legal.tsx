import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import type { LegalSection } from "@/data/legal";

/** Shared layout for Privacy Policy and Terms of Service. */
export function Legal({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} />
      <Section className="!pt-0">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <p className="lead lg:col-span-4">{intro}</p>
          <div className="space-y-12 lg:col-span-7 lg:col-start-6">
            {sections.map((s, i) => (
              <div key={s.heading} className="border-t border-bone/10 pt-8">
                <h2 className="font-display text-2xl tracking-tight">
                  <span className="mr-3 text-sm tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                <p className="mt-4 leading-relaxed text-bone/70">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
