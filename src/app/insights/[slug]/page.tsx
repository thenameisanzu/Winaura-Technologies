import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { INSIGHTS, getInsight, readTime } from "@/data/insights";
import { Aura } from "@/components/ui/Aura";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Section } from "@/components/ui/Section";
import { InsightCard } from "@/components/ui/InsightCard";
import { CTABand } from "@/components/ui/CTABand";

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) return {};
  return pageMeta(`/insights/${slug}`, { title: `${a.title} | Winaura Technologies`, description: a.body.slice(0, 155).trimEnd() + "…" });
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();

  const related = INSIGHTS.filter((i) => i.slug !== slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="relative isolate overflow-hidden pb-12 pt-36 sm:pt-44">
          <Aura intensity={0.7} />
          <div className="container-x relative max-w-4xl">
            <Reveal y={10}>
              <Link href="/insights" className="mb-10 inline-flex items-center gap-2 text-sm text-bone/60 transition-colors hover:text-accent">
                <ArrowLeft className="h-4 w-4" /> All insights
              </Link>
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-bone/60">
                <span className="rounded-full border border-accent/60 px-3 py-1 text-accent">{article.tag}</span>
                <span>{readTime(article.body)} min read</span>
              </div>
            </Reveal>
            <Words as="h1" immediate text={article.title} className="h-lg mt-8" delay={0.1} />
          </div>
        </header>

        <div className="container-x max-w-4xl pb-20 sm:pb-28">
          <Reveal>
            <p className="border-t border-bone/10 pt-10 font-display text-[clamp(1.35rem,2.6vw,2rem)] font-normal leading-[1.45] tracking-[-0.01em] text-bone/85">
              {article.body}
            </p>
          </Reveal>
        </div>
      </article>

      <Section tone="light" className="!py-20">
        <div className="container-x">
          <p className="eyebrow">Keep reading</p>
          <div className="mt-10 grid gap-5 text-bone md:grid-cols-3">
            {related.map((a, i) => <InsightCard key={a.slug} insight={a} index={i} />)}
          </div>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
