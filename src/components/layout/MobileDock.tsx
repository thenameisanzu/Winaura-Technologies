"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Home, Layers, LayoutGrid, Mail, Newspaper, Phone, MessageCircle, X, ArrowUpRight } from "lucide-react";
import { MORE_NAV, SITE } from "@/data/site";
import { cn, EASE } from "@/lib/utils";

// Bottom navigation tabs (phones + tablets, hidden ≥ lg)
const TABS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Layers },
  { label: "Insights", href: "/insights", icon: Newspaper },
  { label: "Contact", href: "/contact", icon: Mail },
];

/**
 * Floating glass tab bar fixed to the bottom of the screen on phones/tablets.
 * 4 primary tabs + a "More" button that opens a bottom sheet with every other page.
 * Respects the iOS home-indicator safe area.
 */
export function MobileDock() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  // Close the sheet on navigation
  useEffect(() => setMoreOpen(false), [pathname]);

  // Lock page scroll while the sheet is open
  useEffect(() => {
    document.body.style.overflow = moreOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [moreOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const moreActive = MORE_NAV.some((m) => isActive(m.href)) && !TABS.some((t) => isActive(t.href));

  return (
    <>
      {/* ---------- More sheet ---------- */}
      <AnimatePresence>
        {moreOpen && (
          <>
            <motion.button
              aria-label="Close menu"
              className="fixed inset-0 z-[80] bg-ink/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMoreOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="More navigation"
              className="fixed inset-x-0 bottom-0 z-[90] max-h-[88dvh] overflow-y-auto rounded-t-[2rem] border-t border-bone/15 bg-ink-2 px-6 pb-[calc(1.5rem+var(--safe-bottom))] pt-3 lg:hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: EASE }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.4 }}
              onDragEnd={(_, info) => info.offset.y > 120 && setMoreOpen(false)}
            >
              <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-bone/25" />
              <div className="mb-5 flex items-center justify-between">
                <p className="eyebrow">Explore</p>
                <button onClick={() => setMoreOpen(false)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full border border-bone/20">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-6">
                {MORE_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between border-b border-bone/10 py-4 font-display text-xl tracking-tight",
                        isActive(item.href) && "text-accent"
                      )}
                    >
                      {item.label}
                      <ArrowUpRight className="h-4 w-4 opacity-50" />
                    </Link>
                  </li>
                ))}
              </ul>

              {/* quick contact actions */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <a href={`https://wa.me/${SITE.phoneRaw}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 rounded-2xl border border-bone/10 py-4 text-xs text-bone/80">
                  <MessageCircle className="h-5 w-5 text-accent" /> WhatsApp
                </a>
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="flex flex-col items-center gap-2 rounded-2xl border border-bone/10 py-4 text-xs text-bone/80">
                  <Phone className="h-5 w-5 text-accent" /> Call
                </a>
                <a href={`mailto:${SITE.email}`} className="flex flex-col items-center gap-2 rounded-2xl border border-bone/10 py-4 text-xs text-bone/80">
                  <Mail className="h-5 w-5 text-accent" /> Email
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ---------- The dock ---------- */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-[60] flex justify-center px-4 pb-[calc(0.75rem+var(--safe-bottom))] lg:hidden pointer-events-none"
      >
        <ul className="pointer-events-auto flex w-full max-w-[460px] items-center justify-between rounded-full border border-bone/15 bg-ink/75 p-1.5 shadow-[0_18px_50px_-12px_rgba(0,0,0,.8)] backdrop-blur-2xl">
          {TABS.map((tab) => (
            <DockItem key={tab.href} active={isActive(tab.href)} label={tab.label} icon={tab.icon} href={tab.href} />
          ))}
          <DockItem active={moreActive || moreOpen} label="More" icon={LayoutGrid} onClick={() => setMoreOpen((o) => !o)} />
        </ul>
      </nav>
    </>
  );
}

/** One tab. The active pill slides between tabs via a shared layoutId. */
function DockItem({
  label,
  icon: Icon,
  href,
  onClick,
  active,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  href?: string;
  onClick?: () => void;
  active: boolean;
}) {
  const content = (
    <>
      {active && (
        <motion.span
          layoutId="dock-pill"
          className="absolute inset-0 rounded-full bg-accent"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        />
      )}
      <span className={cn("relative z-10 flex flex-col items-center gap-1", active ? "text-ink" : "text-bone/70")}>
        <Icon className="h-[19px] w-[19px]" strokeWidth={1.8} />
        <span className="text-[10px] font-medium leading-none tracking-wide">{label}</span>
      </span>
    </>
  );
  const cls = "relative flex h-[54px] flex-1 items-center justify-center rounded-full";
  return (
    <li className="flex-1">
      {href ? (
        <Link href={href} className={cls} aria-current={active ? "page" : undefined}>
          {content}
        </Link>
      ) : (
        <button onClick={onClick} className={cn(cls, "w-full")} aria-haspopup="dialog">
          {content}
        </button>
      )}
    </li>
  );
}
