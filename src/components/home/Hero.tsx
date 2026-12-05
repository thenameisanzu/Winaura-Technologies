"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { HOME } from "@/data/content";
import { Aura } from "@/components/ui/Aura";
import { Words } from "@/components/ui/Words";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Home hero: oversized headline and CTAs. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // gentle parallax: text drifts up + fades
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="grain relative isolate flex min-h-screen-dvh items-center overflow-hidden pb-28 pt-32 sm:pt-36 lg:pb-16">
      <Aura />
      <div className="container-x relative">
        <motion.div style={{ y: textY, opacity: fade }} className="max-w-4xl">
          <Reveal y={14}><p className="eyebrow">{HOME.eyebrow}</p></Reveal>

          <Words as="h1" immediate delay={0.15} text="Your Partner in *Digital Progress.*" className="h-xl mt-7" />

          <Reveal delay={0.55}>
            <p className="mt-7 font-display text-xl tracking-tight text-bone/90 sm:text-2xl">{HOME.subtitle}</p>
            <p className="lead mt-5 max-w-xl">{HOME.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
              <Button href="/services">Explore Our Services</Button>
              <Button href="/contact" variant="ghost">Discuss Your Project</Button>
            </div>
          </Reveal>
        </motion.div>
      </div>

      {/* scroll cue (desktop) */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-bone/50 lg:flex">
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" /> Scroll
      </div>
    </section>
  );
}
