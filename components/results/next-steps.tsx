"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, FlaskConical, Plus, Activity } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { TIER_CHIP_CLASS } from "@/lib/clusters";
import { cn } from "@/lib/utils";

export type PriorityRecommendation = {
  id: string;
  name: string;
  tier: 1 | 2 | 3;
  rationale: string;
};

export type SecondaryRecommendation = {
  id: string;
  name: string;
  tier: 1 | 2 | 3;
};

type NextStepsProps = {
  clusterDisplayName: string;
  priority: PriorityRecommendation[];
  otherBlood: SecondaryRecommendation[];
  nonBlood: SecondaryRecommendation[];
};

export function NextSteps({
  clusterDisplayName,
  priority,
  otherBlood,
  nonBlood,
}: NextStepsProps) {
  const [showAll, setShowAll] = useState(false);
  const otherTotal = otherBlood.length + nonBlood.length;
  const hasPriority = priority.length > 0;

  return (
    <section className="rounded-xl border border-border bg-card p-6 shadow-[var(--card-shadow)]">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Next steps
        </h2>
        <p className="text-sm text-muted-foreground">
          {hasPriority
            ? `The biggest gaps in your ${clusterDisplayName} score.`
            : `You've entered every Tier 1 blood marker for ${clusterDisplayName}. Additional tests below may sharpen the picture.`}
        </p>
      </div>

      {hasPriority && (
        <ul className="mt-5 space-y-3">
          {priority.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-3 rounded-lg border border-border bg-[var(--surface-sunken)]/60 p-3.5"
            >
              <span
                className={cn(
                  "mt-0.5 inline-flex h-5 shrink-0 items-center rounded px-1.5 text-[10px] font-semibold",
                  TIER_CHIP_CLASS[item.tier],
                )}
              >
                T{item.tier}
              </span>
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-sm font-medium text-foreground">{item.name}</p>
                {item.rationale && (
                  <p className="text-sm leading-6 text-muted-foreground">
                    {item.rationale}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {otherTotal > 0 && (
        <div className="mt-5">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline"
          >
            {showAll ? "Hide" : "Show"} {otherTotal} other test{otherTotal === 1 ? "" : "s"} to consider
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "size-4 transition-transform duration-200",
                showAll && "rotate-180",
              )}
            />
          </button>

          {showAll && (
            <div className="mt-4 space-y-5 animate-in fade-in-0 slide-in-from-top-1 duration-200">
              {otherBlood.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FlaskConical
                      aria-hidden="true"
                      className="size-3.5 text-muted-foreground"
                    />
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Blood tests
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {otherBlood.map((item) => (
                      <span
                        key={item.id}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-sunken)] px-3 py-1.5 text-sm"
                      >
                        <span
                          className={cn(
                            "rounded px-1 py-0.5 text-[10px] font-semibold",
                            TIER_CHIP_CLASS[item.tier],
                          )}
                        >
                          T{item.tier}
                        </span>
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {nonBlood.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Activity
                      aria-hidden="true"
                      className="size-3.5 text-muted-foreground"
                    />
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Non-blood tests
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {nonBlood.map((item) => (
                      <span
                        key={`${item.name}-${item.tier}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-sunken)] px-3 py-1.5 text-sm"
                      >
                        <span
                          className={cn(
                            "rounded px-1 py-0.5 text-[10px] font-semibold",
                            TIER_CHIP_CLASS[item.tier],
                          )}
                        >
                          T{item.tier}
                        </span>
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 border-t border-border/60 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Tier 1</span> strong evidence ·{" "}
          <span className="font-medium text-foreground">Tier 2</span> moderate ·{" "}
          <span className="font-medium text-foreground">Tier 3</span> supportive
        </p>
        <Link
          href="/tests/new"
          className={cn(buttonVariants({ size: "sm" }), "gap-1.5 self-start sm:self-auto")}
        >
          <Plus aria-hidden="true" className="size-4" />
          Add new test
        </Link>
      </div>

    </section>
  );
}
