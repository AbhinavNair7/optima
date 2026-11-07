import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ResultsLoading() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-6 md:pt-10">
        <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-9 w-32" />
            <Skeleton className="h-5 w-28" />
          </div>
          <Skeleton className="h-10 w-28" />
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {["longevity", "physical", "mind", "aesthetics"].map((cluster) => (
            <Card key={cluster}>
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <Skeleton className="h-8 w-36" />
                  <Skeleton className="h-12 w-16" />
                </div>
                <Skeleton className="h-5 w-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-[280px] w-full rounded-lg" />
              </CardContent>
            </Card>
          ))}
        </section>
    </main>
  );
}
