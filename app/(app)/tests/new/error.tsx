"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function Error() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-5xl items-center px-4 py-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Something went wrong.</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-6 text-muted-foreground">
            Return to the dashboard and try again.
          </p>
          <Link href="/dashboard" className={cn(buttonVariants(), "w-fit")}>
            Go to dashboard
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
