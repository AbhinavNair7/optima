import Link from "next/link";
import { format } from "date-fns";
import { ArrowRight, CalendarDays, FlaskConical, Plus } from "lucide-react";

import { ClusterTrendChart } from "@/components/results/cluster-trend-chart";
import { TestActions } from "@/components/results/test-actions";
import { buttonVariants } from "@/components/ui/button";
import { CLUSTER_CONFIG, CLUSTER_ORDER } from "@/lib/clusters";
import { clusterScoreSeries } from "@/lib/engine/trends";
import { getAllTestsWithEntries } from "@/lib/results/all-tests-data";
import { cn } from "@/lib/utils";
import type { Cluster } from "@/lib/types";

function formatTestDate(value: string) {
  return format(new Date(`${value}T00:00:00`), "d MMM yyyy");
}

function formatScore(score: number | null) {
  return score === null ? "—" : score.toString();
}

export default async function DashboardPage() {
  const { tests } = await getAllTestsWithEntries();
  const latestTest = tests[tests.length - 1];
  const latestDate = latestTest?.test.test_date;
  const hasTrend = tests.length >= 2;

  const trendsByCluster = Object.fromEntries(
    CLUSTER_ORDER.map((cluster) => [cluster, clusterScoreSeries(tests, cluster)]),
  ) as Record<Cluster, ReturnType<typeof clusterScoreSeries>>;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-6 md:pt-10">
        <section className="rounded-xl border border-border bg-card p-5 shadow-[var(--card-shadow)] md:p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="space-y-5">
              <div className="space-y-2">
                <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                  Dashboard
                </h1>
                <p className="max-w-xl text-sm leading-6 text-muted-foreground">
                  How your four clusters move across tests over time.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm text-foreground">
                  <FlaskConical
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  <span className="tabular-nums">{tests.length}</span>
                  {tests.length === 1 ? "test" : "tests"}
                </span>
                {latestDate ? (
                  <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm text-foreground">
                    <CalendarDays
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                    Latest {formatTestDate(latestDate)}
                  </span>
                ) : null}
              </div>
            </div>

            <Link
              href="/tests/new"
              className={cn(buttonVariants(), "w-full gap-2 md:w-fit")}
            >
              <Plus aria-hidden="true" className="size-4" />
              Add test
            </Link>
          </div>
        </section>

        {tests.length === 0 ? (
          <section className="rounded-xl border border-border bg-card p-6 shadow-[var(--card-shadow)] md:p-10">
            <div className="flex flex-col items-center gap-8 text-center">
              <div className="grid w-full max-w-md grid-cols-4 gap-3 opacity-60 md:gap-4">
                {CLUSTER_ORDER.map((cluster) => {
                  const c = CLUSTER_CONFIG[cluster];
                  return (
                    <div
                      key={cluster}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <svg
                        viewBox="0 0 100 100"
                        className="size-14 md:size-16"
                        aria-hidden="true"
                      >
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke="var(--border)"
                          strokeWidth="6"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke={c.accentColor}
                          strokeOpacity="0.35"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeDasharray="50 999"
                          transform="rotate(-90 50 50)"
                        />
                      </svg>
                      <span
                        className="text-[10px] font-medium md:text-xs"
                        style={{ color: c.accentText }}
                      >
                        {c.displayName}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="max-w-md space-y-2">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  Add your first test
                </h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  Enter your marker values. Optima scores each one against its
                  optimal range, not just the normal range, and rolls them into
                  these four outcomes. Past tests and trends appear here.
                </p>
              </div>
              <Link
                href="/tests/new"
                className={cn(buttonVariants(), "gap-2")}
              >
                <Plus aria-hidden="true" className="size-4" />
                Add test
              </Link>
            </div>
          </section>
        ) : (
          <>
            <section className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  Cluster trends
                </h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  {hasTrend
                    ? "Each cluster score plotted across your tests."
                    : "Add another test to see your trend."}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {CLUSTER_ORDER.map((cluster) => {
                  const clusterConfig = CLUSTER_CONFIG[cluster];
                  const series = trendsByCluster[cluster];
                  const latestScore =
                    [...series].reverse().find((p) => p.score !== null)?.score ??
                    null;

                  return (
                    <div
                      key={cluster}
                      className="rounded-xl border bg-card p-4 shadow-[var(--card-shadow)] transition-shadow duration-200 hover:shadow-[var(--card-shadow-hover)]"
                      style={{
                        borderColor: `color-mix(in srgb, ${clusterConfig.accentColor} 18%, var(--border))`,
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-0.5">
                          <p
                            className="text-sm font-semibold"
                            style={{ color: clusterConfig.accentText }}
                          >
                            {clusterConfig.displayName}
                          </p>
                          <p className="text-xs leading-4 text-muted-foreground">
                            {clusterConfig.outcome}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-semibold tabular-nums tracking-tight text-foreground">
                            {formatScore(latestScore)}
                          </p>
                          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                            Latest
                          </p>
                        </div>
                      </div>
                      <div className="mt-3">
                        {hasTrend ? (
                          <ClusterTrendChart
                            series={series}
                            cluster={cluster}
                          />
                        ) : (
                          <div className="relative flex h-32 w-full items-center justify-center rounded-md bg-[var(--surface-sunken)]">
                            <svg
                              viewBox="0 0 100 40"
                              preserveAspectRatio="none"
                              className="absolute inset-0 size-full"
                              aria-hidden="true"
                            >
                              <line
                                x1="20"
                                y1="22"
                                x2="92"
                                y2="22"
                                stroke={clusterConfig.accentColor}
                                strokeOpacity="0.35"
                                strokeWidth="1.5"
                                strokeDasharray="3 4"
                              />
                              <circle
                                cx="20"
                                cy="22"
                                r="2.5"
                                fill={clusterConfig.accentColor}
                              />
                            </svg>
                            <span className="relative z-10 px-3 text-center text-xs text-muted-foreground">
                              One data point. Add another test to draw a trend.
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  Past tests
                </h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  Open a test to view its cluster scores and marker detail.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--card-shadow)]">
                <div className="divide-y divide-border/70">
                  {[...tests].reverse().map(({ test, entries }) => {
                    const testDateLabel = formatTestDate(test.test_date);

                    return (
                      <div
                        key={test.id}
                        className="flex flex-col gap-4 p-4 transition-colors hover:bg-muted/30 md:flex-row md:items-center md:justify-between md:p-5"
                      >
                        <div className="space-y-1">
                          <p className="text-base font-semibold tracking-tight text-foreground">
                            {testDateLabel}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            <span className="tabular-nums">{entries.length}</span>{" "}
                            markers entered
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-2 md:justify-end">
                          <Link
                            href={`/tests/${test.id}`}
                            className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
                          >
                            See results
                            <ArrowRight
                              aria-hidden="true"
                              className="size-4 transition-transform group-hover:translate-x-0.5"
                            />
                          </Link>
                          <TestActions
                            testId={test.id}
                            testDateLabel={testDateLabel}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}
    </main>
  );
}
