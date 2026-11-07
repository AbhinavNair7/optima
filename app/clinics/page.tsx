import type { Metadata } from "next";
import Link from "next/link";

import { AuthAwareSiteHeader } from "@/components/auth-aware-site-header";
import { InquiryFormEmbed } from "@/components/clinics/inquiry-form-embed";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { DISCLAIMER_INFO_TOOL } from "@/lib/disclaimers";
import { SUPPORT_EMAIL } from "@/lib/contact";
import {
  breadcrumbSchema,
  medicalWebPageSchema,
} from "@/lib/seo/structured-data";
import { cn } from "@/lib/utils";

const CLINICS_DESCRIPTION =
  "Hand patients an evidence-backed read of every panel they take. A partnership layer for longevity, functional, performance, and proactive GP practices. Cross-lab results in one view, scored against optimal ranges.";

export const metadata: Metadata = {
  title:
    "For Clinics — Bloodwork interpretation for longevity and functional medicine practices",
  description: CLINICS_DESCRIPTION,
  alternates: { canonical: "/clinics" },
  openGraph: {
    url: "/clinics",
    title:
      "For Clinics — Bloodwork interpretation for longevity and functional medicine practices",
    description: CLINICS_DESCRIPTION,
  },
  twitter: {
    title:
      "For Clinics — Bloodwork interpretation for longevity and functional medicine practices",
    description: CLINICS_DESCRIPTION,
  },
};

const CAPABILITIES = [
  {
    title: "Optimal range, not just lab normal",
    body: "Patient results scored against goal-specific optima from peer-reviewed evidence. 35 markers, tier-weighted by evidence.",
  },
  {
    title: "A view your patients keep",
    body: "Results live in a patient-facing account they return to between visits. Score, marker breakdown, and methodology stay accessible.",
  },
  {
    title: "Cross-lab consolidation",
    body: "Results from any lab panel, plus the work you order, all read into one view. Patients stop juggling PDFs.",
  },
  {
    title: "Four outcome clusters",
    body: "Live Longer, Move Freely, Think Sharper, Look Better. Each scored on the markers that actually drive it, not a single composite.",
  },
  {
    title: "Honest confidence on every score",
    body: "Provisional, Indicative, or Solid based on how much of the Tier 1 panel is entered. Patients see what to trust before they act.",
  },
  {
    title: "Open, auditable methodology",
    body: "Every optimum, weight, and rule is published. Your team can audit the score behind any number you discuss with a patient.",
  },
];

const STEPS = [
  {
    title: "You run the panel",
    body: "Use whichever lab and panel you already trust. Laive Health is the interpretation layer, not a testing service.",
  },
  {
    title: "Results go in",
    body: "Values are entered against the marker library. Unit conversions handled. Reference range shown alongside the optimum.",
  },
  {
    title: "The patient holds the read",
    body: "Patients see their score, the marker-level detail, and the methodology. Re-test, and the next read sits next to the last.",
  },
];

const FITS = [
  "Longevity and preventive practices",
  "Functional and integrative medicine",
  "Performance and sports medicine",
  "GP practices doing proactive health work",
];

const PILOT_POINTS = [
  "Free for the duration of the pilot",
  "Small cohort, hands-on onboarding",
  "Direct line to shape the clinic-facing roadmap",
];

export default function ClinicsPage() {
  const tallyFormId = process.env.NEXT_PUBLIC_TALLY_CLINIC_FORM_ID;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd
        id="ld-clinics"
        data={[
          medicalWebPageSchema({
            path: "/clinics",
            title:
              "For Clinics — Bloodwork interpretation for longevity and functional medicine practices",
            description: CLINICS_DESCRIPTION,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "For Clinics", path: "/clinics" },
          ]),
        ]}
      />
      <AuthAwareSiteHeader />
      <main className="flex-1">
        <section
          aria-labelledby="clinics-hero-heading"
          className="mx-auto w-full max-w-6xl px-4 pt-16 pb-20 sm:pt-20 sm:pb-24 md:pt-28 md:pb-28"
        >
          <div className="max-w-3xl space-y-7">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Laive Health for Clinics
            </p>
            <h1
              id="clinics-hero-heading"
              className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl md:text-6xl"
            >
              Hand patients an evidence-backed read of every panel.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              A partnership layer for practices that already invest in
              bloodwork. Score against optimal range, give patients a view they
              keep, and bring multi-lab results into one place.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <a
                href="#clinics-inquiry"
                className={cn(buttonVariants({ size: "lg" }))}
              >
                Talk to us
              </a>
              <Link
                href="/methodology"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
              >
                How scoring works
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="clinics-offer-heading"
          className="mx-auto w-full max-w-6xl px-4 py-20 md:py-28"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              The offer
            </p>
            <h2
              id="clinics-offer-heading"
              className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
            >
              What patients get from a Laive-enabled practice.
            </h2>
          </div>

          <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
            {CAPABILITIES.map(({ title, body }) => (
              <li
                key={title}
                className="rounded-2xl border border-border bg-card p-6 shadow-[var(--card-shadow)]"
              >
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="clinics-how-heading"
          className="mx-auto w-full max-w-6xl px-4 py-20 md:py-28"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              How it fits
            </p>
            <h2
              id="clinics-how-heading"
              className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
            >
              Sits behind the panel work you already do.
            </h2>
          </div>

          <ol className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3 md:gap-6">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--card-shadow)]"
              >
                <span
                  aria-hidden="true"
                  className="text-xs font-semibold tabular-nums uppercase tracking-[0.18em] text-muted-foreground"
                >
                  Step {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="clinics-fit-heading"
          className="mx-auto w-full max-w-6xl px-4 py-20 md:py-28"
        >
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Fit
              </p>
              <h2
                id="clinics-fit-heading"
                className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
              >
                Built for practices that take bloodwork seriously.
              </h2>
            </div>
            <ul className="space-y-4">
              {FITS.map((fit) => (
                <li
                  key={fit}
                  className="flex items-baseline gap-3 border-t border-border pt-4 text-base text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block size-1.5 shrink-0 translate-y-[3px] rounded-full bg-primary"
                  />
                  {fit}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="clinics-pilot-heading"
          className="mx-auto w-full max-w-3xl px-4 py-20 md:py-28"
        >
          <div className="rounded-2xl border border-border bg-card p-8 shadow-[var(--card-shadow)] md:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Pilot cohort
            </p>
            <h2
              id="clinics-pilot-heading"
              className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-3xl"
            >
              Open to a small group of partner clinics.
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Laive Health is in beta. Clinic features are being shaped with the
              first practices to come on board.
            </p>
            <ul className="mt-6 space-y-3">
              {PILOT_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-baseline gap-3 text-sm text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block size-1.5 shrink-0 translate-y-[3px] rounded-full bg-primary"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="clinics-inquiry"
          aria-labelledby="clinics-inquiry-heading"
          className="mx-auto w-full max-w-3xl scroll-mt-24 px-4 py-20 md:py-28"
        >
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Inquire
            </p>
            <h2
              id="clinics-inquiry-heading"
              className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
            >
              Tell us about your practice.
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              A short form. Expect a reply within two working days.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-card p-4 shadow-[var(--card-shadow)] md:p-6">
            {tallyFormId ? (
              <InquiryFormEmbed formId={tallyFormId} />
            ) : (
              <p className="text-sm leading-6 text-muted-foreground">
                The inquiry form is being set up. In the meantime, email{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                with your practice name and a sentence on what you are looking
                for.
              </p>
            )}
          </div>
        </section>

        <section className="mx-auto w-full max-w-3xl px-4 pb-20 md:pb-28">
          <p className="border-t border-border pt-8 text-xs leading-5 text-muted-foreground">
            {DISCLAIMER_INFO_TOOL}
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
