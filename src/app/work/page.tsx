import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { WORK } from "@/data/work";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { Button } from "@/components/ui/Button";

export const metadata = pageMeta("/work");

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Digital projects & *demonstrations.*"
        text="Selected client work, concept projects and demonstrations across websites, branding, digital marketing and technology. Concept and demonstration projects are clearly labelled, and client work is published only with permission."
      />

      <Section className="!pt-4">
        <div className="container-x">
          {WORK.length > 0 ? (
            // Populated from src/data/work.ts
            <div className="grid gap-5 md:grid-cols-2">
              {WORK.map((w, i) => (
                <Reveal key={w.title} delay={(i % 2) * 0.1}>
                  <a href={w.href} target={w.href ? "_blank" : undefined} rel="noopener noreferrer" className="card group block">
                    {w.image && (
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image src={w.image} alt={w.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                    )}
                    <div className="p-7">
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-bone/55">
                        <span>{w.category}</span><span className="rounded-full border border-bone/20 px-3 py-1">{w.kind}</span>
                      </div>
                      <h2 className="mt-5 flex items-center justify-between gap-4 font-display text-2xl tracking-tight">{w.title} <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></h2>
                      <p className="mt-3 text-bone/60">{w.description}</p>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          ) : (
            // Honest "in preparation" state
            <div className="grid gap-5 md:grid-cols-3">
              {["Website", "Branding", "Digital marketing"].map((c, i) => (
                <Reveal key={c} delay={i * 0.1}>
                  <div className="card flex min-h-[360px] flex-col justify-between border-dashed p-8">
                    <span className="eyebrow">{c}</span>
                    <div>
                      <p className="font-display text-2xl tracking-tight">Case study in preparation</p>
                      <p className="mt-3 text-sm text-bone/55">We&apos;re preparing selected projects for publication.</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          <Reveal>
            <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-bone/10 pt-10 sm:flex-row sm:items-center">
              <p className="max-w-xl text-lg text-bone/65">Want to see relevant examples for your industry? Get in touch and we&apos;ll share what&apos;s suitable.</p>
              <Button href="/contact">Discuss Your Project</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
