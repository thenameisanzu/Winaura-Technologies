import { SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { LogoMark } from "@/components/layout/Logo";

/**
 * Hero visual: a glowing core with six service nodes orbiting on a ring.
 * All motion is CSS (GPU transforms) so it stays smooth on phones.
 * Nodes counter-rotate so their icons always stay upright.
 */
export function AuraOrb({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square w-full ${className}`} aria-hidden>
      {/* soft glow behind everything */}
      <div className="absolute inset-[8%] animate-float rounded-full bg-[radial-gradient(circle_at_50%_45%,rgb(var(--glow)/.55),rgb(var(--accent)/.35)_40%,transparent_70%)] blur-2xl" />

      {/* static rings */}
      <div className="absolute inset-[4%] rounded-full border border-bone/10" />
      <div className="absolute inset-[22%] rounded-full border border-bone/10" />
      <div className="absolute inset-[38%] rounded-full border border-bone/[0.07]" />

      {/* slow dashed ring */}
      <div className="absolute inset-[13%] animate-orbit-slow rounded-full border border-dashed border-bone/20" />

      {/* conic accent sweep */}
      <div
        className="absolute inset-[4%] animate-orbit rounded-full"
        style={{
          background: "conic-gradient(from 0deg, transparent 0 70%, rgb(var(--accent) / .55) 100%)",
          WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
        }}
      />

      {/* orbiting service nodes */}
      <div className="absolute inset-[4%] animate-orbit">
        {SERVICES.map((s, i) => {
          const angle = (360 / SERVICES.length) * i;
          return (
            <div key={s.slug} className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
              {/* sits on the top of the ring, then un-rotates to stay upright */}
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                <div style={{ transform: `rotate(${-angle}deg)` }}>
                  <div className="animate-orbit-rev">
                    <div className="grid h-11 w-11 place-items-center rounded-full border border-bone/20 bg-ink/80 text-bone shadow-[0_0_30px_-4px_rgb(var(--accent)/.55)] backdrop-blur sm:h-14 sm:w-14">
                      <ServiceIcon name={s.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* core */}
      <div className="absolute inset-[34%] grid place-items-center rounded-full border border-bone/15 bg-ink/70 shadow-[0_0_80px_-10px_rgb(var(--accent)/.7)] backdrop-blur-md">
        <LogoMark className="h-auto w-[62%]" />
      </div>
    </div>
  );
}
