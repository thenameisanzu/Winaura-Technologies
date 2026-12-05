import { Button } from "@/components/ui/Button";
import { Aura } from "@/components/ui/Aura";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-screen-dvh place-items-center overflow-hidden px-5 text-center">
      <Aura />
      <div className="relative">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="h-xl mt-6">Page not <span className="accent-serif">found.</span></h1>
        <p className="lead mx-auto mt-6 max-w-md">The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
        <div className="mt-10 flex justify-center"><Button href="/">Back to home</Button></div>
      </div>
    </section>
  );
}
