"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/utils";

type Props = {
  /** Text to animate. Wrap words in *asterisks* to render them as the serif accent. */
  text: string;
  className?: string;
  delay?: number;
  /** Animate on load (hero) instead of on scroll */
  immediate?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "div";
};

/**
 * Headline reveal: each word slides up out of a mask, staggered.
 * `*accent words*` are rendered in the italic serif accent style.
 */
export function Words({ text, className, delay = 0, immediate = false, as = "h2" }: Props) {
  const Tag = motion[as] as typeof motion.h2;

  // Split into tokens, remembering which ones sit inside *...*
  const tokens: { word: string; accent: boolean }[] = [];
  let accent = false;
  text.split(/(\*)/).forEach((chunk) => {
    if (chunk === "*") {
      accent = !accent;
      return;
    }
    chunk
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => tokens.push({ word, accent }));
  });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: delay } },
  };
  const word = {
    hidden: { y: "110%", rotate: 4 },
    show: { y: "0%", rotate: 0, transition: { duration: 0.95, ease: EASE } },
  };

  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      {...(immediate
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -60px 0px" } })}
      aria-label={text.replace(/\*/g, "")}
    >
      {tokens.map((t, i) => (
        // pb/-mb gives descenders room inside the overflow mask
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top" aria-hidden>
          <motion.span variants={word} className={"inline-block origin-bottom-left " + (t.accent ? "accent-serif" : "")}>
            {t.word}
            {i < tokens.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
