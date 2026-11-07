export function ProblemStatement() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="mx-auto w-full max-w-3xl px-4 py-24 md:py-32"
    >
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
        The gap
      </p>
      <h2
        id="problem-heading"
        className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
      >
        Normal is not optimal.
      </h2>
      <div className="mt-6 space-y-5 text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
        <p>
          Standard lab ranges are built to flag illness. They tell you when a
          marker has crossed into clinical concern. They do not tell you where
          it sits relative to where it should be.
        </p>
        <p>
          The interesting space is between normal and optimal. That is where
          the leverage is. That is what this product scores.
        </p>
      </div>
    </section>
  );
}
