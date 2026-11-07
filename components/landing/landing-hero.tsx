import Link from "next/link";

import { LandingClusterRings } from "@/components/landing/landing-cluster-rings";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LandingHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-6xl px-4 pt-16 pb-20 sm:pt-20 sm:pb-24 md:pt-28 md:pb-28"
    >
      <div className="grid items-center gap-12 md:grid-cols-[1.05fr_1fr] md:gap-16 lg:gap-20">
        <div className="space-y-7">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Bloodwork interpretation
          </p>
          <h1
            id="hero-heading"
            className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.02] lg:tracking-[-0.03em]"
          >
            See where your bloodwork should be, not just where it is.
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
            Every marker scored against an optimal range, grouped into four
            outcomes that matter.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <Link
              href="/login"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Read your bloodwork
            </Link>
            <Link
              href="#product-tour"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            >
              See how it works
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md md:max-w-none">
          <LandingClusterRings />
        </div>
      </div>
    </section>
  );
}
