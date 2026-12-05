import { cn } from "@/lib/utils";

/** Standard vertical rhythm + optional light tone for editorial contrast. */
export function Section({
  children,
  tone = "dark",
  className,
  id,
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("relative py-20 sm:py-28 lg:py-36", tone === "light" && "tone-light", className)}>
      {children}
    </section>
  );
}
