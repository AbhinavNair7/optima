const FACTS = [
  "35 biomarkers tracked",
  "Optimal ranges, not lab references",
  "Evidence-tiered methodology",
  "Your data, encrypted and private",
];

export function TrustStrip() {
  return (
    <section
      aria-label="What you get"
      className="border-y border-border/60 bg-[var(--surface-sunken)]/40"
    >
      <ul className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-6 gap-y-3 px-4 py-5 text-xs font-medium text-muted-foreground sm:text-sm md:grid-cols-4 md:py-4">
        {FACTS.map((fact) => (
          <li
            key={fact}
            className="flex items-center gap-2 tracking-tight"
          >
            <span
              aria-hidden="true"
              className="inline-block size-1 rounded-full bg-foreground/40"
            />
            {fact}
          </li>
        ))}
      </ul>
    </section>
  );
}
