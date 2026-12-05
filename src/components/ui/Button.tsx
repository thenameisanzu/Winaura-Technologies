"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Created once at module level (creating it inside render would remount on every update)
const MotionLink = motion.create(Link);

type Props = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "dark";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  external?: boolean;
};

/**
 * Pill button with a magnetic pull toward the cursor (desktop only),
 * a sliding fill on hover and an arrow that kicks diagonally.
 */
export function Button({ href, children, variant = "primary", className, onClick, type = "button", disabled, external }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  // Pull the button slightly toward the pointer
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-[0.95rem] font-medium transition-colors duration-300 disabled:opacity-60 disabled:pointer-events-none";
  const styles = {
    primary: "bg-accent text-ink",
    ghost: "border border-bone/25 text-bone hover:border-bone/60",
    dark: "bg-ink text-bone",
  }[variant];
  // Sliding fill that sweeps up on hover
  const fill = variant === "primary" ? "bg-bone" : variant === "dark" ? "bg-accent" : "bg-bone";
  const fillText = variant === "ghost" ? "group-hover:text-ink" : variant === "dark" ? "group-hover:text-ink" : "";

  const inner = (
    <>
      <span
        aria-hidden
        className={cn("absolute inset-0 translate-y-full rounded-[inherit] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0", fill)}
      />
      <span className={cn("relative z-10 flex items-center gap-3 transition-colors duration-300", fillText, variant === "primary" && "group-hover:text-ink")}>
        {children}
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </>
  );

  const cls = cn(base, styles, className);
  const motionProps = { style: { x: sx, y: sy }, onPointerMove: onMove, onPointerLeave: reset };

  if (href) {
    return (
      <MotionLink
        href={href}
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...motionProps}
      >
        {inner}
      </MotionLink>
    );
  }
  return (
    <motion.button ref={ref as React.Ref<HTMLButtonElement>} type={type} disabled={disabled} onClick={onClick} className={cls} {...motionProps}>
      {inner}
    </motion.button>
  );
}
