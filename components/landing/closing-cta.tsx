import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ClosingCta() {
  return (
    <section
      aria-labelledby="closing-heading"
      className="mx-auto w-full max-w-3xl px-4 pt-16 pb-28 text-center md:pt-20 md:pb-32"
    >
      <h2
        id="closing-heading"
        className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-foreground md:text-5xl"
      >
        Read your bloodwork properly.
      </h2>
      <div className="mt-8 flex flex-col items-center gap-3">
        <Link
          href="/login"
          className={cn(buttonVariants({ size: "lg" }))}
        >
          Read your bloodwork
        </Link>
        <p className="text-sm text-muted-foreground">
          Free during beta. No card. No commitment.
        </p>
      </div>
    </section>
  );
}
