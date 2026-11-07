import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ForClinics() {
  return (
    <section
      aria-labelledby="for-clinics-heading"
      className="mx-auto w-full max-w-6xl px-4 py-24 md:py-32"
    >
      <div className="rounded-2xl border border-border bg-card p-8 shadow-[var(--card-shadow)] md:p-12">
        <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <div className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              For clinics
            </p>
            <h2
              id="for-clinics-heading"
              className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
            >
              Run a practice that takes bloodwork seriously?
            </h2>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">
              Give your patients a scored, evidence-backed read of every panel.
              Cross-lab results in one view. Open to a small pilot cohort now.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Link
              href="/clinics"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Laive Health for Clinics
            </Link>
            <p className="text-xs text-muted-foreground">
              Free during pilot. Hands-on onboarding.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
