"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { EASE } from "@/lib/utils";

/** Accessible one-open-at-a-time accordion used on the FAQ page. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-bone/10 border-y border-bone/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <h3>
              <button
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left sm:py-7"
              >
                <span className="flex gap-4 sm:gap-6">
                  <span className="mt-1.5 text-xs tabular-nums text-bone/40">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-lg font-medium leading-snug tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                    {item.q}
                  </span>
                </span>
                <span
                  className={`mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-bone/20 transition-all duration-300 ${
                    isOpen ? "rotate-45 border-accent bg-accent text-ink" : ""
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${i}`}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-7 pl-9 pr-12 leading-relaxed text-bone/70 sm:pl-14 sm:text-lg">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
