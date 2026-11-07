import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";

import { LANDING_FAQ } from "@/lib/seo/faq";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-3xl px-4 py-24 md:py-32"
    >
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          FAQ
        </p>
        <h2
          id="faq-heading"
          className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
        >
          Common questions.
        </h2>
      </div>

      <div className="mt-12 divide-y divide-border border-y border-border md:mt-16">
        {LANDING_FAQ.map((faq) => (
          <details key={faq.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-5 outline-none focus-visible:ring-2 focus-visible:ring-ring/30 md:py-6 [&::-webkit-details-marker]:hidden">
              <span className="text-lg font-semibold tracking-tight text-foreground">
                {faq.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-[transform,color] duration-200 group-hover:text-foreground group-open:rotate-180"
              />
            </summary>
            <div className="pb-6 pr-10 text-sm leading-7 text-muted-foreground md:pb-7 md:text-base md:leading-7">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>

      <div className="mt-10 md:mt-12">
        <Link
          href="/faq"
          className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
        >
          See all questions
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
