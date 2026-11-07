import Link from "next/link";
import { format } from "date-fns";
import { CalendarDays, FlaskConical, Pencil, Plus } from "lucide-react";

import { AppBreadcrumb } from "@/components/app-breadcrumb";
import { TestViewEvent } from "@/components/analytics/test-view-event";
import { ClusterRingsCard } from "@/components/results/cluster-rings-card";
import { ResultsIntro } from "@/components/results/results-intro";
import { TestActions } from "@/components/results/test-actions";
import { buttonVariants } from "@/components/ui/button";
import { CLUSTER_ORDER } from "@/lib/clusters";
import { coverageForCluster, scoreCluster } from "@/lib/engine/score";
import { getTestWithEntries } from "@/lib/results/test-data";
import { cn } from "@/lib/utils";

type ResultsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ResultsPage({ params }: ResultsPageProps) {
  const { id } = await params;
  const { test, entries, previousTest } = await getTestWithEntries(id);
  const testDate = format(new Date(`${test.test_date}T00:00:00`), "d MMM yyyy");
  const markerIds = entries.map((entry) => entry.markerId);
  const clusterResults = CLUSTER_ORDER.map((cluster) => {
    const result = scoreCluster(entries, cluster);
    const coverage = coverageForCluster(markerIds, cluster);
    const previousResult = previousTest
      ? scoreCluster(previousTest.entries, cluster)
      : null;
    const previousScore = previousResult?.score ?? null;
    const delta =
      result.score !== null && previousScore !== null
        ? result.score - previousScore
        : null;

    return {
      cluster,
      result,
      coverage,
      ...(previousTest
        ? {
            trend: {
              previousScore,
              delta,
            },
          }
        : {}),
    };
  });

  return (
    <main
      data-ph-mask
      className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-6 md:pt-10"
    >
        <TestViewEvent testId={test.id} />
        <AppBreadcrumb
          items={[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Results" },
          ]}
        />
        <section className="rounded-xl border border-border bg-card p-5 shadow-[var(--card-shadow)] md:p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="space-y-5">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Test overview
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                  Results
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm text-foreground">
                  <CalendarDays
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  <span className="tabular-nums">{testDate}</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm text-foreground">
                  <FlaskConical
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  <span className="tabular-nums">{entries.length}</span>
                  markers entered
                </span>
              </div>
            </div>

            <div className="flex w-full flex-col gap-2 sm:flex-row md:w-fit">
              <Link
                href={`/tests/${test.id}/edit`}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full gap-2 md:w-fit",
                )}
              >
                <Pencil aria-hidden="true" className="size-4" />
                Edit test
              </Link>
              <Link
                href="/tests/new"
                className={cn(buttonVariants(), "w-full gap-2 md:w-fit")}
              >
                <Plus aria-hidden="true" className="size-4" />
                Add test
              </Link>
              <div className="flex justify-end">
                <TestActions testId={test.id} testDateLabel={testDate} />
              </div>
            </div>
          </div>
        </section>

        <ResultsIntro />

        <ClusterRingsCard testId={test.id} results={clusterResults} />
    </main>
  );
}
