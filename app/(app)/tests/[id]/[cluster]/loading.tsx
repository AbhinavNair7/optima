import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ClusterLoading() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 pb-16 pt-6 md:pt-10">
        <section className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <Skeleton className="h-9 w-44" />
              <Skeleton className="h-5 w-full max-w-xl" />
            </div>
            <Skeleton className="h-14 w-20" />
          </div>
          <Skeleton className="h-16 w-full rounded-lg" />
        </section>

        <section className="space-y-3">
          {["one", "two", "three", "four"].map((row) => (
            <Card key={row}>
              <CardContent className="grid gap-3 p-4 md:grid-cols-[1.3fr_1fr_1fr_auto_auto] md:items-center">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-16" />
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {["blood", "predictors"].map((item) => (
            <Card key={item}>
              <CardHeader>
                <Skeleton className="h-7 w-48" />
              </CardHeader>
              <CardContent className="space-y-3">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-3/4" />
              </CardContent>
            </Card>
          ))}
        </section>
    </main>
  );
}
