const CLAIMS = [
  {
    claim: "Optimal ranges, not normal ranges.",
    proof:
      "Optima are sourced from peer-reviewed evidence, not lab cutoffs designed to flag illness.",
  },
  {
    claim: "Four outcomes, not one composite.",
    proof:
      "Live Longer. Move Freely. Think Sharper. Look Better. Each scored on the markers that actually drive it.",
  },
  {
    claim: "Honest confidence on every score.",
    proof:
      "Provisional, Indicative, or Solid. The score tells you how much to trust it before you act.",
  },
  {
    claim: "Tier-weighted by evidence strength.",
    proof:
      "Markers with the strongest evidence carry more weight in the score. The methodology is open.",
  },
];

export function WhyDifferent() {
  return (
    <section
      aria-labelledby="why-heading"
      className="mx-auto w-full max-w-6xl px-4 py-24 md:py-32"
    >
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Why this is different
        </p>
        <h2
          id="why-heading"
          className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
        >
          Built for depth, not dashboards.
        </h2>
      </div>

      <dl className="mt-12 grid gap-x-12 gap-y-10 md:mt-16 md:grid-cols-2">
        {CLAIMS.map(({ claim, proof }) => (
          <div key={claim} className="space-y-2 border-t border-border pt-6">
            <dt className="text-lg font-semibold tracking-tight text-foreground">
              {claim}
            </dt>
            <dd className="text-sm leading-6 text-muted-foreground">
              {proof}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
