import { Aura } from "./Aura";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { Words } from "./Words";

/** Big closing call-to-action used at the bottom of most pages. */
export function CTABand({
  title = "Let's build something *worth talking about.*",
  text = "Tell us what you want to achieve. We'll review your enquiry and come back with a clear, practical way forward.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-t border-bone/10 py-24 sm:py-32 lg:py-40">
      <Aura intensity={0.9} />
      <div className="container-x relative text-center">
        <Reveal><p className="eyebrow justify-center">Start a conversation</p></Reveal>
        <Words text={title} className="h-xl mx-auto mt-8 max-w-5xl" />
        <Reveal delay={0.2}>
          <p className="lead mx-auto mt-8 max-w-xl">{text}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact">Discuss Your Project</Button>
            <Button href="/packages" variant="ghost">Request a Quote</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
