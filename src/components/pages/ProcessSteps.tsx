"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { PROCESS } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Vertical timeline whose accent line fills as you scroll through it.
 * Each step has an oversized outlined numeral.
 */
export function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const height = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <ol ref={ref} className="relative">
      {/* rail + animated fill */}
      <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-bone/10 sm:left-[27px]" />
      <motion.div aria-hidden style={{ scaleY: height }} className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-accent sm:left-[27px]" />

      {PROCESS.map((p, i) => (
        <li key={p.title} className="relative pl-14 sm:pl-24">
          <span className="absolute left-0 top-2 grid h-10 w-10 place-items-center rounded-full border border-bone/25 bg-ink font-display text-sm sm:h-14 sm:w-14 sm:text-lg">
            {i + 1}
          </span>
          <Reveal>
            <div className="pb-16 sm:pb-24">
              <span className="font-display text-[clamp(4rem,12vw,9rem)] font-semibold leading-none text-outline">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="-mt-3 font-display text-[clamp(2rem,5vw,3.8rem)] font-medium tracking-[-0.03em] sm:-mt-6">{p.title}</h3>
              <p className="mt-3 max-w-lg text-lg leading-relaxed text-bone/65">{p.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
