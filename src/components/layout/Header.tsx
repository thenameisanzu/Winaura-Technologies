"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { HEADER_NAV } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

/**
 * Top bar.
 *  - ≥ lg: full navigation. Hides when scrolling down, returns on scroll up.
 *  - < lg (phones / iPads): just logo + "Let's talk"; navigation lives in the bottom dock.
 */
export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 500 && y > prev); // hide only after the fold, when moving down
  });

  // Always reveal the header when route changes
  useEffect(() => setHidden(false), [pathname]);

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-500",
        scrolled ? "border-b border-bone/10 bg-ink/70 backdrop-blur-xl" : "border-b border-transparent"
      )}
    >
      <div className="container-x flex h-[72px] items-center justify-between lg:h-[84px]">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {HEADER_NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative rounded-full px-4 py-2 text-[0.92rem] transition-colors",
                  active ? "text-bone" : "text-bone/65 hover:text-bone"
                )}
              >
                {item.label}
                {/* animated underline dot */}
                <span
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500",
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-bone/25 px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent"
        >
          <span aria-hidden className="absolute inset-0 translate-y-full bg-accent transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
          <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
            <span className="hidden sm:inline">Discuss Your Project</span>
            <span className="sm:hidden">Let&apos;s talk</span>
          </span>
        </Link>
      </div>
    </motion.header>
  );
}
