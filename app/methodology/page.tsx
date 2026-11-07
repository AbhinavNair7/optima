import type { Metadata } from "next";

import { AuthAwareSiteHeader } from "@/components/auth-aware-site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { CLUSTER_CONFIG, CLUSTER_ORDER } from "@/lib/clusters";
import {
  DISCLAIMER_EVIDENCE_FLAGS,
  DISCLAIMER_INFO_TOOL,
} from "@/lib/disclaimers";
import {
  breadcrumbSchema,
  howToSchema,
  medicalWebPageSchema,
} from "@/lib/seo/structured-data";

const METHODOLOGY_DESCRIPTION =
  "How Laive Health scores bloodwork. Marker-level 0 to 100 scoring against evidence-based optimal ranges, three evidence tiers, cluster-weighted averages, and confidence labels.";

export const metadata: Metadata = {
  title: "Methodology — How Laive Health scores your bloodwork",
  description: METHODOLOGY_DESCRIPTION,
  alternates: { canonical: "/methodology" },
  openGraph: {
    url: "/methodology",
    title: "Methodology — How Laive Health scores your bloodwork",
    description: METHODOLOGY_DESCRIPTION,
  },
  twitter: {
    title: "Methodology — How Laive Health scores your bloodwork",
    description: METHODOLOGY_DESCRIPTION,
  },
};

const tiers = [
  {
    label: "Tier 1",
    weight: "x 4",
    body: "Strong, consistent evidence linking the marker to the cluster outcome. Counts most toward the score.",
  },
  {
    label: "Tier 2",
    weight: "x 2",
    body: "Supportive evidence with smaller effect sizes or narrower context. Counts moderately.",
  },
  {
    label: "Tier 3",
    weight: "x 1",
    body: "Suggestive or contested evidence. Counts least and is flagged where weak.",
  },
];

const confidence = [
  {
    label: "Provisional",
    body: "Fewer than one third of the cluster's Tier 1 markers are entered.",
  },
  {
    label: "Indicative",
    body: "Between one third and two thirds of the cluster's Tier 1 markers are entered.",
  },
  {
    label: "Solid",
    body: "More than two thirds of the cluster's Tier 1 markers are entered.",
  },
];

const clusterSpecificMarkers = [
  "Ferritin",
  "Transferrin Saturation",
  "Total Testosterone in men",
  "IGF-1",
  "Omega-3 Index",
  "Active B12",
];

const convertedMarkers = ["HbA1c", "glucose", "LDL", "creatinine", "bilirubin"];

export default function MethodologyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd
        id="ld-methodology"
        data={[
          medicalWebPageSchema({
            path: "/methodology",
            title: "Methodology — How Laive Health scores your bloodwork",
            description: METHODOLOGY_DESCRIPTION,
          }),
          howToSchema({
            name: "How Laive Health scores a blood test",
            description:
              "Each marker scored from 0 to 100 against an optimal range, then averaged across a cluster with tier-weighted evidence.",
            steps: [
              {
                name: "Score each marker",
                text: "A value inside the optimum scores 100. A value outside decays linearly to 0 at one range-width past the edge of the optimum.",
              },
              {
                name: "Weight by evidence tier",
                text: "Tier 1 markers count four times, Tier 2 twice, and Tier 3 once. Tiers reflect strength and consistency of evidence.",
              },
              {
                name: "Average within each cluster",
                text: "Cluster score is the tier-weighted average over the markers you entered. Blanks are excluded, not penalised.",
              },
              {
                name: "Apply a confidence label",
                text: "Confidence is Provisional, Indicative, or Solid based on how many Tier 1 markers in the cluster you have entered.",
              },
            ],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Methodology", path: "/methodology" },
          ]),
        ]}
      />
      <AuthAwareSiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-4 py-12 md:py-16">
        <header className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Methodology
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            Laive Health turns lab values into a score from 0 to 100. This page
            explains how the score is built, what the evidence tiers mean, and
            where the limits of blood testing apply. Read it before you read
            your results.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Intro
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Laive Health is an information tool for interpreting bloodwork. You
            enter lab values by hand. The app compares each value against a
            goal-specific optimum and returns a score.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            A score is a snapshot. It reflects the markers you entered, the
            date you entered, and the goals attached to each cluster.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            This page is written to be checked. Every rule below describes how
            the number on screen is produced.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            The Score
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Each marker is scored from 0 to 100. A value inside the optimum
            scores 100.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            A value outside the optimum decays in a straight line. The decay
            reaches 0 at a point one range-width past the edge of the optimum. A
            range-width is the distance between the lower and upper bounds of
            the optimum.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Some markers are one-sided. They have a single bound. A one-sided
            marker scores 100 anywhere inside the bound. Past the bound it
            decays in the same linear way.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Cluster Scores
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {CLUSTER_ORDER.map((cluster) => {
              const config = CLUSTER_CONFIG[cluster];
              return (
                <div
                  key={cluster}
                  className="rounded-lg border bg-card p-4 shadow-[var(--card-shadow)]"
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    {config.displayName}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    {config.scope}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            A cluster score is a tier-weighted average of the markers you
            entered. Tier 1 counts four times. Tier 2 counts twice. Tier 3
            counts once.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Blank markers are excluded from the average. A blank is not a
            penalty. If you enter no markers for a cluster, that cluster has no
            score.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Evidence Tiers
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Every marker sits in one of three evidence tiers. The tier reflects
            how strong and consistent the evidence is for that marker as a
            goal-relevant signal.
          </p>
          <ul className="space-y-3">
            {tiers.map((tier) => (
              <li
                key={tier.label}
                className="rounded-lg border bg-card p-4 shadow-[var(--card-shadow)]"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-semibold text-foreground">
                    {tier.label}
                  </span>
                  <span className="text-xs font-medium tabular-nums text-muted-foreground">
                    {tier.weight}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {tier.body}
                </p>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-6 text-muted-foreground">
            There are 35 markers in the current version, tier-weighted by
            evidence.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Confidence
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            A cluster score also carries a confidence label. Confidence depends
            on how many of the Tier 1 markers in that cluster you have entered.
          </p>
          <ul className="space-y-3">
            {confidence.map((level) => (
              <li
                key={level.label}
                className="rounded-lg border bg-card p-4 shadow-[var(--card-shadow)]"
              >
                <p className="text-sm font-semibold text-foreground">
                  {level.label}
                </p>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {level.body}
                </p>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-6 text-muted-foreground">
            A low-confidence score is still a score. It is built from fewer
            inputs, so treat it as a partial view.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Goal-Specific Optima
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Most optima are universal. The same target applies regardless of
            which cluster the marker appears in.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Six markers use cluster-specific optima:{" "}
            {clusterSpecificMarkers.join(", ")}.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            A cluster-specific optimum exists because the goal-relevant target
            for that marker differs by goal. The figure you see is the target
            for the cluster you are viewing.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Lab Reference Ranges Versus Laive Health
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Where a lab reference range is available, Laive Health shows it
            alongside the optimum. These two numbers answer different questions.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            A lab reference range describes the population. It shows where most
            people fall. It is the basis a clinician uses to decide whether a
            result is abnormal.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            An optimum is goal-oriented. It reflects evidence on where a marker
            sits for a specific outcome, such as longer healthspan or better
            cognition.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            A value can be inside the standard lab range and still sit outside an
            optimum. That is expected. It is the difference between normal and
            goal-aligned. Neither figure is a clinical instruction.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Some markers need a unit conversion before scoring. This applies to{" "}
            {convertedMarkers.join(", ")}. Laive Health handles the conversion. Enter
            values in the units shown on your lab report.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Blood Limits
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Blood is a strong substrate for some goals and a weak one for
            others.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Blood explains a great deal for Live Longer and Think Sharper.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Blood explains less for Move Freely and Look Better. For those
            goals, non-blood predictors often matter more. Grip strength, VO2
            max, body composition, and sleep are stronger signals for movement
            and appearance than most blood markers.
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Where blood is a weak substrate, Laive Health signposts the better
            predictors. Read a Move Freely or Look Better score as one input
            among several, not as the headline.
          </p>
        </section>

        <section className="space-y-3 border-t pt-8">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Disclaimers
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            {DISCLAIMER_INFO_TOOL}
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            {DISCLAIMER_EVIDENCE_FLAGS}
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
