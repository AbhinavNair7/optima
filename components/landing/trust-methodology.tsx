import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BLOCKS = [
  {
    title: "Methodology",
    body: "Every optimum cited from peer-reviewed evidence and tagged by strength of evidence. Full sourcing is open.",
    cta: { href: "/methodology", label: "Read the methodology" },
  },
  {
    title: "Your data",
    body: "Readings stay on your account. No third-party sharing. No advertising surfaces.",
    cta: { href: "/privacy", label: "How data is handled" },
  },
  {
    title: "Scope",
    body: "An information tool, not a medical service. It does not diagnose, treat, or replace clinical care.",
    cta: null,
  },
];

export function TrustMethodology() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="mx-auto w-full max-w-6xl px-4 py-24 md:py-32"
    >
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Trust
        </p>
        <h2
          id="trust-heading"
          className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
        >
          How this is built.
        </h2>
      </div>

      <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3 md:gap-6">
        {BLOCKS.map((block) => (
          <div
            key={block.title}
            className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--card-shadow)]"
          >
            <h3 className="text-base font-semibold tracking-tight text-foreground">
              {block.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
              {block.body}
            </p>
            {block.cta ? (
              <Link
                href={block.cta.href}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
              >
                {block.cta.label}
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
