import { cn } from "@/lib/utils";

/**
 * Ambient background: slow-drifting blurred colour orbs + film grain.
 * Positioned absolutely – put inside a `relative overflow-hidden` section.
 */
export function Aura({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className="absolute -left-[10%] top-[-20%] h-[60vmax] w-[60vmax] animate-drift rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgb(var(--accent) / .55), transparent 65%)", opacity: 0.45 * intensity }}
      />
      <div
        className="absolute -right-[15%] top-[10%] h-[50vmax] w-[50vmax] animate-drift rounded-full blur-[120px] [animation-delay:-9s]"
        style={{ background: "radial-gradient(circle, rgb(var(--glow) / .5), transparent 65%)", opacity: 0.28 * intensity }}
      />
      {/* faint grid for a technical feel */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--bone) / .045) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--bone) / .045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
        }}
      />
    </div>
  );
}
