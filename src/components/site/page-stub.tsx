import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function PageStub({
  eyebrow,
  title,
  description,
  number,
}: {
  eyebrow: string;
  title: string;
  description: string;
  number: string;
}) {
  return (
    <section className="pt-40 pb-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ {number} — {eyebrow}</div>
        <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tighter leading-[0.95] mb-6 max-w-4xl">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          {description}
        </p>
        <div className="mt-12 inline-flex items-center gap-3 px-5 py-3 border border-border bg-surface">
          <span className="h-2 w-2 rounded-full bg-flint animate-pulse" />
          <span className="text-sm uppercase tracking-wider text-muted-foreground">
            This section is being engineered. Check back soon.
          </span>
        </div>
        <div className="mt-10">
          <Link to="/" className="inline-flex items-center gap-2 text-sm uppercase tracking-wider hover:text-flint">
            Back to homepage <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}