import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LEGAL_NAV, NAV, SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { Logo } from "./Logo";

/** Site footer: brand block, link columns, giant outlined wordmark. */
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-ink pb-[calc(7rem+var(--safe-bottom))] pt-20 lg:pb-10">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-8 font-display text-2xl leading-tight tracking-tight">{SITE.tagline}</p>
            <p className="mt-4 max-w-sm text-bone/60">
              Technology, creative and digital solutions for businesses in India and around the world.
            </p>
          </div>

          <FooterCol title="Quick links" className="lg:col-span-2">
            {NAV.map((n) => (
              <FooterLink key={n.href} href={n.href}>{n.label}</FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Services" className="lg:col-span-3">
            {SERVICES.map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>{s.title}</FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Contact" className="lg:col-span-3">
            <a href={`mailto:${SITE.email}`} className="group flex items-center gap-1 text-bone/70 transition-colors hover:text-accent">
              {SITE.email} <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="text-bone/70 transition-colors hover:text-accent">{SITE.phone}</a>
            <p className="max-w-[16rem] text-sm leading-relaxed text-bone/50">{SITE.address}</p>
          </FooterCol>
        </div>

        {/* Giant wordmark */}
        <div aria-hidden className="mt-20 select-none text-center font-display font-semibold leading-none tracking-[-0.06em] text-outline text-[clamp(3.6rem,17.5vw,17rem)]">
          WINAURA
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-bone/10 pt-6 text-sm text-bone/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE.legalName}. All rights reserved.</p>
          <ul className="flex gap-6">
            {LEGAL_NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-bone">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="eyebrow mb-6">{title}</h3>
      <div className="flex flex-col gap-3 text-[0.95rem]">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-bone/70 transition-all duration-300 hover:translate-x-1 hover:text-accent">
      {children}
    </Link>
  );
}
