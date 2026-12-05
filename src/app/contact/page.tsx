import { Mail, MapPin, MessageCircle, Phone, Globe } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { CONTACT } from "@/data/content";
import { SITE } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export const metadata = pageMeta("/contact");

export default function ContactPage() {
  // Contact detail rows (all values come from data/site.ts)
  const details = [
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: SITE.phone, href: `https://wa.me/${SITE.phoneRaw}` },
    { icon: Globe, label: "Website", value: "winauraglobal.com", href: SITE.url },
    { icon: MapPin, label: "Address", value: SITE.address },
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about your *next* project." text={CONTACT.intro} />

      <Section className="!pt-4">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          {/* Details */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal><p className="eyebrow">Contact details</p></Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 font-display text-2xl tracking-tight">{SITE.legalName}</p>
                <p className="mt-2 text-sm text-bone/55">Working with clients in India and international markets</p>
              </Reveal>
              <ul className="mt-10 divide-y divide-bone/10 border-y border-bone/10">
                {details.map((d, i) => {
                  const body = (
                    <>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-bone/15 text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                        <d.icon className="h-[18px] w-[18px]" />
                      </span>
                      <span>
                        <span className="block text-[11px] uppercase tracking-[0.18em] text-bone/45">{d.label}</span>
                        <span className="mt-0.5 block break-words text-[0.95rem]">{d.value}</span>
                      </span>
                    </>
                  );
                  return (
                    <Reveal key={d.label} delay={i * 0.05} y={14}>
                      <li>
                        {d.href ? (
                          <a href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex items-center gap-4 py-4">{body}</a>
                        ) : (
                          <div className="group flex items-center gap-4 py-4">{body}</div>
                        )}
                      </li>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-8">
            <Reveal><p className="eyebrow mb-6">Project enquiry form</p></Reveal>
            <Reveal delay={0.1}><EnquiryForm /></Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
