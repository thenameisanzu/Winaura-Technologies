import { Aura } from "./Aura";
import { Reveal } from "./Reveal";
import { Words } from "./Words";

/** Hero block shared by all inner pages. Use *asterisks* in title for the serif accent. */
export function PageHero({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44 lg:pt-52">
      <Aura />
      <div className="container-x relative">
        <Reveal y={12}><p className="eyebrow">{eyebrow}</p></Reveal>
        <Words as="h1" immediate text={title} className="h-xl mt-8 max-w-[18ch] sm:max-w-5xl" delay={0.1} />
        {text && (
          <Reveal delay={0.35}>
            <p className="lead mt-8 max-w-2xl">{text}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.5}><div className="mt-10">{children}</div></Reveal>}
      </div>
    </section>
  );
}
