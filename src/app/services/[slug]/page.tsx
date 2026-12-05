import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { AI_LEARNING, SERVICES, getService } from "@/data/services";
import { SITE } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CTABand } from "@/components/ui/CTABand";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

// Pre-render all six service pages at build time
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return pageMeta(`/services/${slug}`);
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const i = SERVICES.findIndex((s) => s.slug === slug);
  const next = SERVICES[(i + 1) % SERVICES.length];
  const isAI = slug === "ai-solutions";

  return (
    <>
      <PageHero eyebrow={`${service.index} — ${service.short}`} title={service.headline} text={service.description}>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Discuss Your Project</Button>
          <Button href="/services" variant="ghost">All services</Button>
        </div>
      </PageHero>

      {/* What's included */}
      <Section className="!pt-6">
        <div className="container-x">
          <div className="mb-12 flex items-center gap-4">
            <ServiceIcon name={service.icon} className="h-9 w-9 text-accent" />
            <h2 className="font-display text-2xl tracking-tight sm:text-3xl">{isAI ? "What we offer" : "What's included"}</h2>
          </div>

          <div className={`grid gap-4 ${isAI ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {service.items.map((it, n) => (
              <Reveal key={it.title} delay={(n % 3) * 0.08} y={24}>
                <SpotlightCard className="card h-full">
                  <div className="flex h-full min-h-[190px] flex-col justify-between p-7">
                    <span className="text-xs tabular-nums text-accent">{String(n + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-xl font-medium leading-snug tracking-tight sm:text-2xl">{it.title}</h3>
                      {it.text && <p className="mt-3 text-[0.95rem] leading-relaxed text-bone/60">{it.text}</p>}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* AI-only: knowledge & learning + book */}
      {isAI && (
        <Section tone="light">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal><p className="eyebrow">Learning</p></Reveal>
              <Words text="AI *knowledge* and learning" className="h-lg mt-6" />
              <Reveal delay={0.15}><p className="lead mt-8 max-w-xl">{AI_LEARNING.text}</p></Reveal>
            </div>
            <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-3xl bg-ink p-8 text-bone sm:p-10">
                <BookOpen className="h-8 w-8 text-accent" strokeWidth={1.4} />
                <p className="mt-8 font-serif text-3xl italic leading-tight">{AI_LEARNING.book.title}</p>
                <p className="mt-4 text-sm text-bone/60">
                  by {AI_LEARNING.book.author} · Published by {AI_LEARNING.book.publisher}
                </p>
                <p className="mt-6 leading-relaxed text-bone/70">{AI_LEARNING.book.text}</p>
                {/* Button only renders once an approved URL is set in data/site.ts */}
                {SITE.bookUrl && (
                  <div className="mt-8"><Button href={SITE.bookUrl} external>Get the book</Button></div>
                )}
              </div>
            </Reveal>
          </div>
        </Section>
      )}

      {/* Package teaser for websites */}
      {slug === "website-development" && (
        <Section className="border-t border-bone/10">
          <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <Words text="Standard, Premium and Enterprise *packages.*" className="h-lg max-w-3xl" />
            <Button href="/packages">View packages</Button>
          </div>
        </Section>
      )}

      {/* Next service */}
      <Link href={`/services/${next.slug}`} className="group block border-t border-bone/10 py-16 sm:py-24">
        <div className="container-x flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Next service</p>
            <p className="mt-6 font-display text-[clamp(2rem,5.4vw,4.6rem)] font-medium leading-none tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3">
              {next.short}
            </p>
          </div>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-bone/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink sm:h-20 sm:w-20">
            <ArrowUpRight className="h-6 w-6" />
          </span>
        </div>
      </Link>

      <CTABand />
    </>
  );
}
