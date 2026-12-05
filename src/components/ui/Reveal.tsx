"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { EASE } from "@/lib/utils";

type Props = HTMLMotionProps<"div"> & {
  delay?: number; // seconds
  y?: number; // starting offset in px
};

/**
 * Fades + lifts content into view the first time it scrolls on screen.
 * Wrap any block in <Reveal> for consistent scroll animation.
 */
export function Reveal({ delay = 0, y = 32, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
