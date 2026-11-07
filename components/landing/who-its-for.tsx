const PERSONAS = [
  {
    title: "On a longevity protocol",
    body: "You order panels regularly and want them read against where bloodwork should be, not just where it usually sits.",
  },
  {
    title: "Training for performance",
    body: "You train hard. You want a reading tied to how you move, recover, and feel.",
  },
  {
    title: "Got a clean panel back",
    body: "Everything came back inside the reference range. You still suspect you can do better. This is the layer above normal.",
  },
];

export function WhoItsFor() {
  return (
    <section
      aria-labelledby="who-heading"
      className="mx-auto w-full max-w-6xl px-4 py-24 md:py-32"
    >
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          For whom
        </p>
        <h2
          id="who-heading"
          className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
        >
          Built for people who already pay attention.
        </h2>
      </div>

      <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3 md:gap-6">
        {PERSONAS.map(({ title, body }) => (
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
  );
}
